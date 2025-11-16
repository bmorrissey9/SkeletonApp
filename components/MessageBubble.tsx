'use client';

import { motion } from 'framer-motion';
import { ChatMessage } from '@/types';
import { User, Bot } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface MessageBubbleProps {
  message: ChatMessage;
}

function renderMarkdown(text: string) {
  // Split into lines for processing
  const lines = text.split('\n');
  const elements: JSX.Element[] = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Skip empty lines
    if (!line.trim()) {
      elements.push(<br key={key++} />);
      continue;
    }

    // Handle bold headers (**text**)
    if (line.includes('**')) {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      elements.push(
        <div key={key++} className="mb-2">
          {parts.map((part, idx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={idx} className="text-accent font-bold">{part.slice(2, -2)}</strong>;
            }
            return <span key={idx}>{part}</span>;
          })}
        </div>
      );
    }
    // Handle bullet points
    else if (line.trim().startsWith('•') || line.trim().startsWith('-')) {
      elements.push(
        <div key={key++} className="ml-2 mb-1 flex gap-2">
          <span className="text-accent">•</span>
          <span>{line.trim().replace(/^[•\-]\s*/, '')}</span>
        </div>
      );
    }
    // Regular text
    else {
      elements.push(<div key={key++} className="mb-2">{line}</div>);
    }
  }

  return <div>{elements}</div>;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const router = useRouter();
  const isUser = message.role === 'user';

  const handleViewPlan = (planId: string) => {
    router.push(`/plans?plan=${planId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? 'bg-accent' : 'bg-accent-blue'
      }`}>
        {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
      </div>

      <div className={`flex-1 max-w-2xl ${isUser ? 'text-right' : 'text-left'}`}>
        <div className={`inline-block rounded-2xl px-4 py-3 ${
          isUser 
            ? 'bg-accent text-white' 
            : 'bg-card border border-border'
        }`}>
          <div className="text-sm leading-relaxed">
            {isUser ? <p className="whitespace-pre-wrap">{message.content}</p> : renderMarkdown(message.content)}
          </div>
        </div>


        <p className="text-xs text-muted mt-1 px-1">
          {new Date(message.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>
    </motion.div>
  );
}

