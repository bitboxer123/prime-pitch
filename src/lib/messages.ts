import { authErrorMessages, validationMessages } from '@/data/texts/auth';
import type { AuthErrorCode } from '@/types';
import type { ValidationResult } from './validation';

export const validationMessage = (result: ValidationResult) => (result ? validationMessages[result] : null);

export const authErrorMessage = (code: AuthErrorCode) => authErrorMessages[code];
