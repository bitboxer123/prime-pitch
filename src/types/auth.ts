export type Role = 'admin' | 'user';

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type LoginRequest = {
  email: string;
  password: string;
  remember: boolean;
};

export type LoginResponse =
  | { status: 'ok'; user: SessionUser }
  | { status: 'two_factor_required'; challengeId: string };

export type TwoFactorRequest = {
  challengeId: string;
  code: string;
  remember: boolean;
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
  acceptTerms: boolean;
};

export type RegisterResponse = {
  email: string;
};

export type ForgotPasswordRequest = { email: string };

export type ResetPasswordRequest = {
  token: string;
  password: string;
};

export type VerifyEmailRequest = { token: string };

export type ResendVerificationRequest = { email: string };

export type Invite = {
  token: string;
  email: string;
  role: Role;
  invitedBy: string;
  expiresAt: string;
};

export type AcceptInviteRequest = {
  token: string;
  name: string;
  password: string;
  acceptTerms: boolean;
};

export type AuthErrorCode =
  | 'VALIDATION_ERROR'
  | 'INVALID_CREDENTIALS'
  | 'EMAIL_NOT_VERIFIED'
  | 'EMAIL_TAKEN'
  | 'REGISTRATION_CLOSED'
  | 'TOKEN_INVALID'
  | 'TOKEN_EXPIRED'
  | 'INVITE_INVALID'
  | 'INVITE_EXPIRED'
  | 'TWO_FACTOR_INVALID'
  | 'RATE_LIMITED'
  | 'UNAUTHORIZED'
  | 'SERVER_UNAVAILABLE';

/** Ответ API с ошибкой */
export type ApiErrorBody = {
  code: AuthErrorCode;
  message?: string;
  fieldErrors?: Record<string, string>;
};

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';
