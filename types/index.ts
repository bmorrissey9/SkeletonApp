export interface TrainingPlan {
  id: string;
  name: string;
  tagline: string;
  purpose: string;
  primaryMuscles: string;
  useCases: string;
  trainingPlan: string;
  featuresNeeded: string;
  evidence?: string;
  signal: {
    mode: string;
    intensity: number;
    pattern: string;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestedPlan?: string;
}

export interface GloveSignal {
  mode: string;
  intensity: number;
  pattern: string;
  timestamp: Date;
}

export interface GloveStatus {
  connected: boolean;
  lastSignal?: GloveSignal;
}









