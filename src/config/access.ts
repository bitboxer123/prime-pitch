import type { Role } from '@/types';
import { routes } from './routes';

/** Страницы, доступные без входа */
export const publicRoutes: string[] = [
  routes.login,
  routes.register,
  routes.forgotPassword,
  routes.resetPassword,
  routes.verifyEmail,
  routes.invite,
  routes.terms,
  routes.privacy,
];

/** Страницы только для гостей: вошедшего пользователя отправляем на главную */
export const guestOnlyRoutes: string[] = [routes.login, routes.register, routes.forgotPassword];

/** Страницы только для определённых ролей. Остальные защищённые страницы — для любого вошедшего */
export const roleRoutes: { path: string; roles: Role[] }[] = [
  { path: routes.import, roles: ['admin'] },
  { path: routes.settings, roles: ['admin'] },
  { path: routes.uiKit, roles: ['admin'] },
];

export const matchesRoute = (pathname: string, route: string) =>
  route === '/' ? pathname === '/' : pathname === route || pathname.startsWith(`${route}/`);

/** Параметр адреса: сессия на сервере закончилась, cookie нужно забыть */
export const SESSION_EXPIRED_PARAM = 'expired';
