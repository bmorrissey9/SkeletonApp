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
  const { connect } = useGloveStatus();

  if (!plan) return null;

  const handleConnect = () => {
    setIsConnecting(true);
    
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

            {signal && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-900 bg-opacity-20 border border-green-500 rounded-lg p-4 text-center"
              >
                <p className="text-green-400 font-medium">✓ Successfully connected to glove!</p>
                <p className="text-xs text-green-300 mt-1">Check the status indicator for signal details</p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
          </>
        )}
      </AnimatePresence>

      <ConsolePanel signal={signal} onClose={() => setSignal(null)} />
    </>
  );
}

