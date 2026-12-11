import { authConfig } from '@/config/auth';
import type { ValidationMessageKey } from '@/data/texts/auth';

export type ValidationResult = ValidationMessageKey | null;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(value: string): ValidationResult {
  if (!value.trim()) return 'required';
  if (!EMAIL_PATTERN.test(value.trim())) return 'emailInvalid';
  return null;
}

export function validateName(value: string): ValidationResult {
  if (!value.trim()) return 'required';
  if (value.trim().length < 2) return 'nameTooShort';
  return null;
}

export function validateNewPassword(value: string): ValidationResult {
  if (!value) return 'required';
  if (value.length < authConfig.passwordMinLength) return 'passwordTooShort';
  if (!/[a-zA-Zа-яА-ЯёЁ]/.test(value) || !/\d/.test(value)) return 'passwordWeak';
  return null;
}

export function validateRequired(value: string): ValidationResult {
  return value.trim() ? null : 'required';
}

export function validatePasswordConfirm(password: string, confirm: string): ValidationResult {
  if (!confirm) return 'required';
  return password === confirm ? null : 'passwordsMismatch';
}

export function validateTerms(accepted: boolean): ValidationResult {
  return accepted ? null : 'termsRequired';
}

export function validateCode(value: string): ValidationResult {
  return /^\d{6}$/.test(value) ? null : 'codeInvalid';
}

export type PasswordChecks = {
  length: boolean;
  letter: boolean;
  digit: boolean;
  mixed: boolean;
};

export function getPasswordChecks(value: string): PasswordChecks {
  return {
    length: value.length >= authConfig.passwordMinLength,
    letter: /[a-zA-Zа-яА-ЯёЁ]/.test(value),
    digit: /\d/.test(value),
    mixed: /[a-zа-яё]/.test(value) && /[A-ZА-ЯЁ]/.test(value),
  };
}

/** Надёжность пароля от 0 до 4 */
export function getPasswordScore(value: string): number {
  if (!value) return 0;
  return Object.values(getPasswordChecks(value)).filter(Boolean).length;
}

export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}
