import type {
  AcceptInviteRequest,
  ForgotPasswordRequest,
  Invite,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  ResendVerificationRequest,
  ResetPasswordRequest,
  SessionUser,
  TwoFactorRequest,
  VerifyEmailRequest,
} from '@/types';

/** Все операции авторизации. Одинаковы для тестового и настоящего API */
export type AuthApi = {
  login: (data: LoginRequest) => Promise<LoginResponse>;
  verifyTwoFactor: (data: TwoFactorRequest) => Promise<{ user: SessionUser }>;
  register: (data: RegisterRequest) => Promise<RegisterResponse>;
  forgotPassword: (data: ForgotPasswordRequest) => Promise<void>;
  resetPassword: (data: ResetPasswordRequest) => Promise<void>;
  verifyEmail: (data: VerifyEmailRequest) => Promise<void>;
  resendVerification: (data: ResendVerificationRequest) => Promise<void>;
  getInvite: (token: string) => Promise<Invite>;
  acceptInvite: (data: AcceptInviteRequest) => Promise<{ user: SessionUser }>;
  logout: () => Promise<void>;
};
