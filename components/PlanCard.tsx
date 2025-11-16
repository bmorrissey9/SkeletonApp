'use client';

import { motion } from 'framer-motion';
import { TrainingPlan } from '@/types';
import { ArrowRight } from 'lucide-react';

interface PlanCardProps {
  plan: TrainingPlan;
  onClick: () => void;
}

export default function PlanCard({ plan, onClick }: PlanCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.99 }}
      className="bg-card hover:bg-card-hover border-2 border-border rounded p-6 cursor-pointer transition-all shadow-2xl hover:shadow-2xl hover:border-accent group"
      onClick={onClick}
    >
      <div className="flex flex-col h-full">
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors uppercase tracking-tight">
            {plan.name}
          </h3>
          <p className="text-xs text-accent font-bold mb-3 uppercase tracking-wider">{plan.tagline}</p>
          <p className="text-muted text-sm line-clamp-3 leading-relaxed">{plan.purpose}</p>
        </div>
        
        <div className="flex items-center justify-between mt-6 pt-4 border-t-2 border-border">
          <span className="text-xs text-muted uppercase tracking-wider font-semibold">View Details</span>
          <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}





