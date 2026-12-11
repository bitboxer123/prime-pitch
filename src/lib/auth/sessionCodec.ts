import type { Role, SessionUser } from '@/types';

const ROLES: Role[] = ['admin', 'user'];

/** Тестовая cookie хранит данные пользователя. Настоящая cookie NestJS — только непрозрачный токен */
export function encodeSession(user: SessionUser): string {
  return encodeURIComponent(JSON.stringify(user));
}

export function decodeSession(value: string | undefined): SessionUser | null {
  if (!value) return null;
  try {
    const data = JSON.parse(decodeURIComponent(value)) as Partial<SessionUser>;
    if (data.id && data.name && data.email && data.role && ROLES.includes(data.role)) {
      return { id: data.id, name: data.name, email: data.email, role: data.role };
    }
  } catch {
    return null;
  }
  return null;
}
