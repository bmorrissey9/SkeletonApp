'use client';

import { motion } from 'framer-motion';
import ChatInterface from '@/components/ChatInterface';
import { Bot, Sparkles } from 'lucide-react';

export default function SkellyPage() {
  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <div className="border-b border-border px-6 py-4 bg-card">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-blue rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Dr. Skelly</h1>
              <p className="text-sm text-muted flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Expert Hand Therapist • Powered by Gemini AI
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      
      <ChatInterface />
    </div>
  );
}

