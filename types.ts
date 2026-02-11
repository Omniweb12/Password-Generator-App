
export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

export interface PasswordStrength {
  score: number;
  label: string;
  color: string;
}

export interface PasswordHistoryItem {
  password: string;
  timestamp: number;
  strength: PasswordStrength;
  source: 'Algo' | 'AI';
}

export type GenerationMode = 'standard' | 'ai';

export type Language = 'en' | 'ro';
