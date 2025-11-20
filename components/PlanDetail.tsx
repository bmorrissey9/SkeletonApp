'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { TrainingPlan, GloveSignal } from '@/types';
import { X, Zap } from 'lucide-react';
import { useState } from 'react';
import { sendMockSignal } from '@/lib/mockGlove';
import { useGloveStatus } from './GloveStatusProvider';
import ConsolePanel from './ConsolePanel';
import MarkdownRenderer from './MarkdownRenderer';

interface PlanDetailProps {
  plan: TrainingPlan | null;
  onClose: () => void;
}

export default function PlanDetail({ plan, onClose }: PlanDetailProps) {
  const [signal, setSignal] = useState<GloveSignal | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [serialError, setSerialError] = useState<string | null>(null);
  const [debugLog, setDebugLog] = useState<string[]>([]);
  const [showDebug, setShowDebug] = useState(false);
  const { connect } = useGloveStatus();
  
  const addDebugLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setDebugLog(prev => [...prev, `[${timestamp}] ${message}`]);
    console.log(`[Serial Debug] ${message}`);
  };

  if (!plan) return null;

  const sendSerialCommand = async (command: string) => {
    let port: any = null;
    let writer: any = null;
    
    setShowDebug(true);
    setDebugLog([]);
    addDebugLog('Starting serial communication...');
    
    try {
      // Check if Web Serial API is available
      if (!('serial' in navigator)) {
        addDebugLog('❌ ERROR: Web Serial API not supported');
        throw new Error('Web Serial API is not supported in this browser. Please use Chrome or Edge.');
      }
      addDebugLog('✓ Web Serial API available');

      // Request port access
      addDebugLog('Requesting port access...');
      port = await (navigator as any).serial.requestPort();
      addDebugLog(`✓ Port selected: ${port.getInfo?.()?.usbVendorId || 'Unknown'}`);
      
      // Check if port is already open, close it first if needed
      if (port.readable || port.writable) {
        addDebugLog('Port already open, closing first...');
        try {
          await port.close();
          addDebugLog('✓ Port closed');
        } catch (e) {
          addDebugLog('⚠ Port close warning (ignored)');
        }
      }
      
      // Open the port with 115200 baud rate (common for Pico)
      addDebugLog('Opening port at 115200 baud...');
      await port.open({ baudRate: 115200 });
      addDebugLog('✓ Port opened successfully');
      
      // Create a text encoder to send the command
      const encoder = new TextEncoder();
      writer = port.writable.getWriter();
      addDebugLog('✓ Writer obtained');
      
      // Send command with newline
      const commandToSend = command + '\n';
      addDebugLog(`📤 Sending command: "${commandToSend.trim()}"`);
      await writer.write(encoder.encode(commandToSend));
      addDebugLog('✓ Command written to buffer');
      
      // Flush the data to ensure it's sent
      await writer.ready;
      addDebugLog('✓ Data flushed to port');
      
      // Close the writer (this releases it)
      await writer.close();
      writer = null;
      addDebugLog('✓ Writer closed');
      
      // Keep port open and read responses from Pico
      addDebugLog('Keeping port open to monitor Pico responses...');
      const reader = port.readable.getReader();
      const decoder = new TextDecoder();
      let allResponses = '';
      let commandComplete = false;
      
      // Read responses for up to 2 minutes (enough time for 10 pumps)
      const startTime = Date.now();
      const maxWaitTime = 120000; // 2 minutes
      
      try {
        while (!commandComplete && (Date.now() - startTime) < maxWaitTime) {
          try {
            const { value, done } = await reader.read();
            
            if (done) {
              addDebugLog('⚠ Port stream ended');
              break;
            }
            
            if (value) {
              const chunk = decoder.decode(value, { stream: true });
              allResponses += chunk;
              
              // Check for completion signal
              if (chunk.includes('COMPLETE')) {
                addDebugLog('✅ Pico signaled completion!');
                commandComplete = true;
                break;
              }
              
              // Log any other responses
              const lines = chunk.split('\n').filter(l => l.trim());
              lines.forEach(line => {
                if (line.trim()) {
                  addDebugLog(`📥 Pico: ${line.trim()}`);
                }
              });
            }
          } catch (readError: any) {
            if (readError.name !== 'TimeoutError') {
              addDebugLog(`⚠ Read error: ${readError.message}`);
            }
            break;
          }
        }
        
        if (!commandComplete) {
          addDebugLog('⚠ Timeout waiting for completion, but command may still be processing');
        }
        
        reader.releaseLock();
      } catch (readError) {
        addDebugLog('⚠ Could not read from Pico');
        try {
          reader.releaseLock();
        } catch (e) {
          // Ignore
        }
      }
      
      // DON'T close the port - keep it open so Pico can continue executing
      // The port will be closed when user disconnects or browser closes
      addDebugLog('✅ Keeping port open - Pico will continue executing');
      addDebugLog('⚠ Note: Port will stay open. Close browser tab to disconnect.');
      
      // Don't close the port - let it stay open for the Pico to use
      // port = null;  // Don't set to null so it stays open
      
      return true;
    } catch (error: any) {
      addDebugLog(`❌ ERROR: ${error.message || 'Unknown error'}`);
      console.error('Serial communication error:', error);
      
      // Clean up in case of error
      try {
        if (writer) {
          addDebugLog('Cleaning up writer...');
          await writer.close();
        }
        if (port) {
          addDebugLog('Cleaning up port...');
          await port.close();
        }
      } catch (cleanupError) {
        addDebugLog(`⚠ Cleanup error: ${cleanupError}`);
        console.error('Error during cleanup:', cleanupError);
      }
      
      // Provide more helpful error messages
      let errorMessage = error.message || 'Unknown serial error';
      if (errorMessage.includes('Failed to open')) {
        errorMessage = 'Serial port is already in use. Please close Thonny, serial monitors, or other programs using the port, then try again.';
      } else if (errorMessage.includes('No port selected')) {
        errorMessage = 'No device selected. Please select your Pico when prompted.';
      } else if (errorMessage.includes('Access denied')) {
        errorMessage = 'Access denied. Make sure no other program is using the serial port.';
      }
      
      addDebugLog(`❌ Final error: ${errorMessage}`);
      throw new Error(errorMessage);
    }
  };

  const handleConnect = async () => {
    setIsConnecting(true);
    setSerialError(null);
    
    // Check if this is resistive or assistive mode
    if (plan.id === 'resistive' || plan.id === 'assistive') {
      try {
        const command = plan.id === 'resistive' ? 'RESISTIVE' : 'ASSISTIVE';
        await sendSerialCommand(command);
        
        // Create signal for UI feedback
        const newSignal = sendMockSignal(
          plan.signal.mode,
          plan.signal.intensity,
          plan.signal.pattern
        );
        
        setSignal(newSignal);
        connect(newSignal);
      } catch (error: any) {
        setSerialError(error.message || 'Failed to connect to device. Make sure the Pico is connected via USB.');
        console.error('Serial connection failed:', error);
      } finally {
        setIsConnecting(false);
      }
    } else {
      // For performance mode or other modes, use mock signal
      const newSignal = sendMockSignal(
        plan.signal.mode,
        plan.signal.intensity,
        plan.signal.pattern
      );
      
      setSignal(newSignal);
      connect(newSignal);
      
      setTimeout(() => {
        setIsConnecting(false);
      }, 1000);
    }
  };

  const details = [
    { label: 'Purpose', value: plan.purpose, isMarkdown: false },
    { label: 'Primary Muscles/Tendons', value: plan.primaryMuscles, isMarkdown: false },
    { label: 'Use Cases', value: plan.useCases, isMarkdown: false },
    { label: 'Features Needed', value: plan.featuresNeeded, isMarkdown: false },
  ];

  if (plan.evidence) {
    details.push({ label: 'Evidence', value: plan.evidence, isMarkdown: false });
  }

  return (
    <>
      <AnimatePresence>
        {plan && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm z-40"
              onClick={onClose}
            />
            
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl shadow-2xl pointer-events-auto"
              >
          <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between backdrop-blur-sm bg-opacity-95">
            <div>
              <h2 className="text-2xl font-bold">{plan.name}</h2>
              <p className="text-sm text-accent">{plan.tagline}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-card-hover rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {details.map((detail, index) => (
              <motion.div
                key={detail.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-background rounded-lg p-4 border border-border"
              >
                <h3 className="text-sm font-semibold text-accent mb-2">{detail.label}</h3>
                <p className="text-muted text-sm leading-relaxed">{detail.value}</p>
              </motion.div>
            ))}

            {/* Training Plan as separate detailed section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: details.length * 0.05 }}
              className="bg-background rounded-lg p-6 border border-accent"
            >
              <h3 className="text-xl font-bold text-accent mb-4">📋 Detailed Training Protocol</h3>
              <MarkdownRenderer content={plan.trainingPlan} />
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleConnect}
              disabled={isConnecting}
              className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2 transition-all ${
                isConnecting
                  ? 'bg-green-600 text-white pulse-glow'
                  : 'bg-gradient-to-r from-accent to-accent-blue text-white hover:shadow-lg hover:shadow-accent/50'
              }`}
            >
              <Zap className={`w-5 h-5 ${isConnecting ? 'animate-pulse' : ''}`} />
              <span>{isConnecting ? 'Connecting...' : 'Connect to Glove'}</span>
            </motion.button>

            {serialError && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-900 bg-opacity-20 border border-red-500 rounded-lg p-4 text-center"
              >
                <p className="text-red-400 font-medium">⚠ Connection Error</p>
                <p className="text-xs text-red-300 mt-1">{serialError}</p>
              </motion.div>
            )}

            {signal && !serialError && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-900 bg-opacity-20 border border-green-500 rounded-lg p-4 text-center"
              >
                <p className="text-green-400 font-medium">✓ Successfully connected to glove!</p>
                <p className="text-xs text-green-300 mt-1">
                  {plan.id === 'resistive' || plan.id === 'assistive' 
                    ? 'Command sent to Pico. Movement will start in 5 seconds...'
                    : 'Check the status indicator for signal details'}
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
          </>
        )}
      </AnimatePresence>

      <ConsolePanel signal={signal} onClose={() => setSignal(null)} />

      {/* Debug Panel for Serial Communication */}
      <AnimatePresence>
        {showDebug && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 right-4 w-96 max-h-96 bg-card border-2 border-accent rounded-lg shadow-2xl z-[60] pointer-events-auto"
          >
            <div className="sticky top-0 bg-card border-b border-border px-4 py-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-accent">🔍 Serial Debug Log</h3>
              <button
                onClick={() => setShowDebug(false)}
                className="p-1 hover:bg-card-hover rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto max-h-80 font-mono text-xs">
              {debugLog.length === 0 ? (
                <p className="text-muted">Waiting for debug information...</p>
              ) : (
                <div className="space-y-1">
                  {debugLog.map((log, index) => (
                    <div
                      key={index}
                      className={`${
                        log.includes('❌') || log.includes('ERROR')
                          ? 'text-red-400'
                          : log.includes('✓') || log.includes('✅')
                          ? 'text-green-400'
                          : log.includes('⚠')
                          ? 'text-yellow-400'
                          : log.includes('📤') || log.includes('📥')
                          ? 'text-blue-400'
                          : 'text-muted'
                      }`}
                    >
                      {log}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="px-4 py-2 border-t border-border bg-background">
              <button
                onClick={() => setDebugLog([])}
                className="text-xs text-muted hover:text-foreground transition-colors"
              >
                Clear Log
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

