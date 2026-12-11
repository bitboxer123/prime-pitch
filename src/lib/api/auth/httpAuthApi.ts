import { request } from '../http';
import type { AuthApi } from './types';

/** Настоящий API на NestJS. Контракт описан в docs/auth-api.md */
export const httpAuthApi: AuthApi = {
  login: (data) => request('/auth/login', { method: 'POST', body: data }),
  verifyTwoFactor: (data) => request('/auth/2fa/verify', { method: 'POST', body: data }),
  register: (data) => request('/auth/register', { method: 'POST', body: data }),
  forgotPassword: (data) => request('/auth/password/forgot', { method: 'POST', body: data }),
  resetPassword: (data) => request('/auth/password/reset', { method: 'POST', body: data }),
  verifyEmail: (data) => request('/auth/email/verify', { method: 'POST', body: data }),
  resendVerification: (data) => request('/auth/email/resend', { method: 'POST', body: data }),
  getInvite: (token) => request(`/auth/invites/${encodeURIComponent(token)}`),
  acceptInvite: (data) => request('/auth/invites/accept', { method: 'POST', body: data }),
  logout: () => request('/auth/logout', { method: 'POST' }),
};
