import { authConfig } from '@/config/auth';
import type { SessionUser } from '@/types';
import { encodeSession } from './sessionCodec';

/** Только для тестового API. Настоящую cookie ставит сервер с флагами httpOnly и Secure */
export function setMockSessionCookie(user: SessionUser, remember: boolean) {
  const maxAge = remember ? `; max-age=${authConfig.rememberDays * 24 * 60 * 60}` : '';
  document.cookie = `${authConfig.sessionCookie}=${encodeSession(user)}; path=/; SameSite=Lax${maxAge}`;
}

export function clearMockSessionCookie() {
  document.cookie = `${authConfig.sessionCookie}=; path=/; max-age=0; SameSite=Lax`;
}
