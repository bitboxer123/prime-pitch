import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_EXPIRED_PARAM, authConfig, routes } from '@/config';
import type { Role, SessionUser } from '@/types';
import { decodeSession } from './sessionCodec';

/** Текущий пользователь на сервере. С тестовым API читаем cookie, с настоящим — спрашиваем NestJS */
export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const value = cookieStore.get(authConfig.sessionCookie)?.value;
  if (!value) return null;

  if (authConfig.useMockApi) return decodeSession(value);

  try {
    const response = await fetch(`${authConfig.apiUrl}/auth/me`, {
      headers: { Cookie: `${authConfig.sessionCookie}=${value}` },
      cache: 'no-store',
    });
    if (!response.ok) return null;
    return (await response.json()) as SessionUser;
  } catch {
    return null;
  }
}

/** Пускает на страницу только вошедших пользователей с нужной ролью */
export async function requireRole(roles: Role[]): Promise<SessionUser> {
  const user = await getSession();
  if (!user) redirect(`${routes.login}?${SESSION_EXPIRED_PARAM}=1`);
  if (!roles.includes(user.role)) redirect(routes.forbidden);
  return user;
}
