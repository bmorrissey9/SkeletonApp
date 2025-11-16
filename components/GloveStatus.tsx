'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useGloveStatus } from './GloveStatusProvider';
import { formatSignalForDisplay } from '@/lib/mockGlove';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function GloveStatus() {
  const { status } = useGloveStatus();
  const [showConsole, setShowConsole] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setShowConsole(!showConsole)}
        className="flex items-center space-x-2 px-3 py-1.5 rounded bg-card-hover hover:bg-opacity-80 transition-colors border border-border"
      >
        <div className="flex items-center space-x-2">
          <motion.div
            animate={status.connected ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 1, repeat: status.connected ? Infinity : 0 }}
            className={`w-2 h-2 ${
              status.connected ? 'bg-green-600' : 'bg-red-600'
            }`}
          />
          <span className="text-xs font-bold hidden sm:block uppercase tracking-wider">
            {status.connected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
        {showConsole ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      <AnimatePresence>
        {showConsole && status.lastSignal && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 top-12 w-80 bg-card border-2 border-border rounded p-4 shadow-2xl"
          >
            <h3 className="text-xs font-bold mb-2 text-accent uppercase tracking-wider">Last Signal</h3>
            <pre className="text-xs bg-background rounded p-3 overflow-x-auto font-mono text-muted border border-border">
              {formatSignalForDisplay(status.lastSignal)}
            </pre>
            <p className="text-xs text-muted mt-2 uppercase tracking-wide">
              {new Date(status.lastSignal.timestamp).toLocaleTimeString()}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}





