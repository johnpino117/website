import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Utility function to safely check if a constant is a non-empty string
export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

// Utility function to safely trim a string, returning empty string if not a string
export function safeTrim(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}
