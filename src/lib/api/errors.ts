import type { ApiErrorBody, AuthErrorCode } from '@/types';

export class ApiError extends Error {
  code: AuthErrorCode;
  fieldErrors?: Record<string, string>;

  constructor(body: ApiErrorBody) {
    super(body.message ?? body.code);
    this.name = 'ApiError';
    this.code = body.code;
    this.fieldErrors = body.fieldErrors;
  }
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  return new ApiError({ code: 'SERVER_UNAVAILABLE' });
}
