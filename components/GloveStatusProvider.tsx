'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { GloveStatus, GloveSignal } from '@/types';

interface GloveStatusContextType {
  status: GloveStatus;
  connect: (signal: GloveSignal) => void;
  disconnect: () => void;
}

const GloveStatusContext = createContext<GloveStatusContextType | undefined>(undefined);

export function GloveStatusProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<GloveStatus>({
    connected: false,
  });

  const connect = (signal: GloveSignal) => {
    setStatus({
      connected: true,
      lastSignal: signal,
    });
    
    // Auto-disconnect after 5 seconds for demo purposes
    setTimeout(() => {
      setStatus(prev => ({ ...prev, connected: false }));
    }, 5000);
  };

  const disconnect = () => {
    setStatus({
      connected: false,
      lastSignal: status.lastSignal,
    });
  };

  return (
    <GloveStatusContext.Provider value={{ status, connect, disconnect }}>
      {children}
    </GloveStatusContext.Provider>
  );
}

export function useGloveStatus() {
  const context = useContext(GloveStatusContext);
  if (!context) {
    throw new Error('useGloveStatus must be used within GloveStatusProvider');
  }
  return context;
}









