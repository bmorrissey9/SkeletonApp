'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { trainingPlans, getPlanById } from '@/lib/planData';
import { TrainingPlan } from '@/types';
import PlanCard from '@/components/PlanCard';
import PlanDetail from '@/components/PlanDetail';

export default function PlansPage() {
  const [selectedPlan, setSelectedPlan] = useState<TrainingPlan | null>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const planId = searchParams.get('plan');
    if (planId) {
      const plan = getPlanById(planId);
      if (plan) {
        setSelectedPlan(plan);
      }
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 px-6 sm:px-8"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-foreground leading-tight uppercase tracking-tight">
            Training Plans
          </h1>
          <p className="text-muted text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Choose the right training mode for your hand rehabilitation journey. 
            Each plan is designed for specific recovery stages and goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trainingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <PlanCard plan={plan} onClick={() => setSelectedPlan(plan)} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-muted text-xs uppercase tracking-wider">
            Not sure which plan is right for you?{' '}
            <a href="/skelly" className="text-accent hover:text-foreground font-bold border-b border-accent hover:border-foreground transition-colors">
              Ask Skelly
            </a>
          </p>
        </motion.div>
      </div>

      <PlanDetail plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
    </div>
  );
}

