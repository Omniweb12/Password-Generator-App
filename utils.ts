import { PasswordOptions, PasswordStrength } from './types';

export const generateSecurePassword = (options: PasswordOptions): string => {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

  let charset = "";
  let requiredChars = "";

  if (options.uppercase) {
    charset += upper;
    requiredChars += upper[Math.floor(Math.random() * upper.length)];
  }
  if (options.lowercase) {
    charset += lower;
    requiredChars += lower[Math.floor(Math.random() * lower.length)];
  }
  if (options.numbers) {
    charset += numbers;
    requiredChars += numbers[Math.floor(Math.random() * numbers.length)];
  }
  if (options.symbols) {
    charset += symbols;
    requiredChars += symbols[Math.floor(Math.random() * symbols.length)];
  }

  // Fallback if nothing selected
  if (charset === "") {
    charset = lower + numbers;
    requiredChars = lower[0];
  }

  const length = Math.max(options.length, requiredChars.length);
  const remainingLength = length - requiredChars.length;
  
  const randomValues = new Uint32Array(remainingLength);
  window.crypto.getRandomValues(randomValues);
  
  let password = requiredChars;
  for (let i = 0; i < remainingLength; i++) {
    password += charset[randomValues[i] % charset.length];
  }

  // Shuffle the password
  return password.split('').sort(() => 0.5 - Math.random()).join('');
};

export const calculateStrength = (password: string): PasswordStrength => {
  let score = 0;
  if (!password) return { score: 0, label: 'Empty', color: 'bg-slate-700' };

  if (password.length > 8) score += 1;
  if (password.length > 12) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score < 3) return { score, label: 'Weak', color: 'bg-red-500' };
  if (score < 5) return { score, label: 'Medium', color: 'bg-yellow-500' };
  if (score < 6) return { score, label: 'Strong', color: 'bg-brand-500' };
  return { score, label: 'Very Strong', color: 'bg-emerald-500' };
};