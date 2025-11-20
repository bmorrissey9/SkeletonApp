import { GloveSignal } from '@/types';

export const sendMockSignal = (mode: string, intensity: number, pattern: string): GloveSignal => {
  const signal: GloveSignal = {
    mode,
    intensity,
    pattern,
    timestamp: new Date()
  };

  // Log to console for debugging
  console.log('🤖 Mock Glove Signal Sent:', JSON.stringify(signal, null, 2));

  return signal;
};

export const formatSignalForDisplay = (signal: GloveSignal): string => {
  return JSON.stringify({
    mode: signal.mode,
    intensity: signal.intensity,
    pattern: signal.pattern
  }, null, 2);
};









