'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { GloveSignal } from '@/types';
import { formatSignalForDisplay } from '@/lib/mockGlove';
import { Terminal, X } from 'lucide-react';

interface ConsolePanelProps {
  signal: GloveSignal | null;
  onClose: () => void;
}

export default function ConsolePanel({ signal, onClose }: ConsolePanelProps) {
  return (
    <AnimatePresence>
      {signal && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="fixed bottom-4 right-4 w-96 bg-card border border-accent rounded-lg shadow-2xl overflow-hidden z-50"
        >
          <div className="bg-accent bg-opacity-10 px-4 py-2 flex items-center justify-between border-b border-accent">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-accent" />
              <span className="text-sm font-semibold text-accent">Signal Console</span>
            </div>
            <button
              onClick={onClose}
              className="text-muted hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4">
            <pre className="text-xs bg-background rounded p-3 overflow-x-auto font-mono text-green-400">
              {formatSignalForDisplay(signal)}
            </pre>
            <p className="text-xs text-muted mt-2">
              ✓ Signal sent at {new Date(signal.timestamp).toLocaleTimeString()}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}









