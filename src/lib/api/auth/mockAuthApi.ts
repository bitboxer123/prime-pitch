import { authConfig } from '@/config/auth';
import { mockInvites, mockTokens, mockUsers, type MockUser } from '@/data/mock/users';
import { clearMockSessionCookie, setMockSessionCookie } from '@/lib/auth/sessionCookie';
import { readDemoSettings } from '@/lib/auth/demoSettings';
import type { AuthErrorCode, Invite, SessionUser } from '@/types';
import { ApiError } from '../errors';
import type { AuthApi } from './types';

const RESPONSE_DELAY_MS = 700;

const users: MockUser[] = [...mockUsers];

const wait = () => new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY_MS));

const fail = (code: AuthErrorCode, fieldErrors?: Record<string, string>): never => {
  throw new ApiError({ code, fieldErrors });
};

async function respond() {
  await wait();
  if (readDemoSettings().serverDown) fail('SERVER_UNAVAILABLE');
}

const findUser = (email: string) => users.find((user) => user.email.toLowerCase() === email.trim().toLowerCase());

const toSessionUser = ({ id, name, email, role }: MockUser): SessionUser => ({ id, name, email, role });

function findInvite(token: string): Invite {
  const invite = mockInvites.find((item) => item.token === token);
  if (!invite) return fail('INVITE_INVALID');
  if (new Date(invite.expiresAt).getTime() < Date.now()) return fail('INVITE_EXPIRED');
  return invite;
}

/** Тестовый API: работает в браузере, пока нет сервера NestJS */
export const mockAuthApi: AuthApi = {
  async login({ email, password, remember }) {
    await respond();
    const user = findUser(email);
    if (!user || user.password !== password) return fail('INVALID_CREDENTIALS');
    if (!user.emailVerified) return fail('EMAIL_NOT_VERIFIED');
    if (user.twoFactorEnabled) return { status: 'two_factor_required', challengeId: user.id };
    setMockSessionCookie(toSessionUser(user), remember);
    return { status: 'ok', user: toSessionUser(user) };
  },

  async verifyTwoFactor({ challengeId, code, remember }) {
    await respond();
    const user = users.find((item) => item.id === challengeId);
    if (!user) return fail('UNAUTHORIZED');
    if (code !== mockTokens.twoFactorCode) return fail('TWO_FACTOR_INVALID');
    setMockSessionCookie(toSessionUser(user), remember);
    return { user: toSessionUser(user) };
  },

  async register({ name, email, password }) {
    await respond();
    if (!authConfig.publicRegistration && !readDemoSettings().openRegistration) return fail('REGISTRATION_CLOSED');
    if (findUser(email)) return fail('EMAIL_TAKEN', { email: 'EMAIL_TAKEN' });
    users.push({
      id: `u${users.length + 1}`,
      name: name.trim(),
      email: email.trim(),
      password,
      role: 'user',
      emailVerified: false,
      twoFactorEnabled: false,
    });
    return { email: email.trim() };
  },

  async forgotPassword() {
    await respond();
  },

  async resetPassword({ token }) {
    await respond();
    if (token === mockTokens.resetExpired) fail('TOKEN_EXPIRED');
    if (token !== mockTokens.resetValid) fail('TOKEN_INVALID');
  },

  async verifyEmail({ token }) {
    await respond();
    if (token !== mockTokens.verifyValid) fail('TOKEN_INVALID');
  },

  async resendVerification() {
    await respond();
  },

  async getInvite(token) {
    await respond();
    return findInvite(token);
  },

  async acceptInvite({ token, name, password }) {
    await respond();
    const invite = findInvite(token);
    if (findUser(invite.email)) return fail('EMAIL_TAKEN');
    const user: MockUser = {
      id: `u${users.length + 1}`,
      name: name.trim(),
      email: invite.email,
      password,
      role: invite.role,
      emailVerified: true,
      twoFactorEnabled: false,
    };
    users.push(user);
    setMockSessionCookie(toSessionUser(user), false);
    return { user: toSessionUser(user) };
  },

  async logout() {
    await wait();
    clearMockSessionCookie();
  },
};
