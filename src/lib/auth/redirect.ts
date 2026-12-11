import { routes } from '@/config/routes';

/** Разрешаем возвращаться только на страницы своего сайта */
export function getSafeRedirect(next: string | undefined): string {
  if (!next || !next.startsWith('/') || next.startsWith('//')) return routes.home;
  return next;
}
