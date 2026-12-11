import type { Invite, Role } from '@/types';

/** Тестовые пользователи. Пароли здесь только для мок-API: настоящие пароли хранит сервер в виде хешей */
export type MockUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  emailVerified: boolean;
  twoFactorEnabled: boolean;
};

export const mockUsers: MockUser[] = [
  {
    id: 'u1',
    name: 'Администратор',
    email: 'admin@primepitch.dev',
    password: 'Admin1234',
    role: 'admin',
    emailVerified: true,
    twoFactorEnabled: false,
  },
  {
    id: 'u2',
    name: 'Аналитик',
    email: 'user@primepitch.dev',
    password: 'User1234',
    role: 'user',
    emailVerified: true,
    twoFactorEnabled: false,
  },
  {
    id: 'u3',
    name: 'Новый пользователь',
    email: 'new@primepitch.dev',
    password: 'New12345',
    role: 'user',
    emailVerified: false,
    twoFactorEnabled: false,
  },
  {
    id: 'u4',
    name: 'Защищённый админ',
    email: '2fa@primepitch.dev',
    password: 'Secure1234',
    role: 'admin',
    emailVerified: true,
    twoFactorEnabled: true,
  },
];

export const mockInvites: Invite[] = [
  {
    token: 'invite-admin',
    email: 'owner@primepitch.dev',
    role: 'admin',
    invitedBy: 'Начальная настройка',
    expiresAt: '2027-01-31T23:59:00+02:00',
  },
  {
    token: 'invite-user',
    email: 'analyst@primepitch.dev',
    role: 'user',
    invitedBy: 'Администратор',
    expiresAt: '2027-01-31T23:59:00+02:00',
  },
  {
    token: 'invite-expired',
    email: 'late@primepitch.dev',
    role: 'user',
    invitedBy: 'Администратор',
    expiresAt: '2026-11-01T23:59:00+02:00',
  },
];

export const mockTokens = {
  resetValid: 'reset-ok',
  resetExpired: 'reset-expired',
  verifyValid: 'verify-ok',
  twoFactorCode: '123456',
};
