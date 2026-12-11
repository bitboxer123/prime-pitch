import { NextResponse, type NextRequest } from 'next/server';
import {
  SESSION_EXPIRED_PARAM,
  authConfig,
  guestOnlyRoutes,
  matchesRoute,
  publicRoutes,
  roleRoutes,
  routes,
} from '@/config';
import { decodeSession } from '@/lib/auth/sessionCodec';

/** Защита страниц: выполняется до того, как страница откроется */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const cookie = request.cookies.get(authConfig.sessionCookie)?.value;
  const user = authConfig.useMockApi ? decodeSession(cookie) : null;
  const isLoggedIn = authConfig.useMockApi ? Boolean(user) : Boolean(cookie);
  const sessionExpired = request.nextUrl.searchParams.has(SESSION_EXPIRED_PARAM);

  const isPublic = publicRoutes.some((route) => matchesRoute(pathname, route));
  const isGuestOnly = guestOnlyRoutes.some((route) => matchesRoute(pathname, route));

  if (!isLoggedIn && !isPublic) {
    const loginUrl = new URL(routes.login, request.url);
    loginUrl.searchParams.set('next', `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (isLoggedIn && isGuestOnly && !sessionExpired) {
    return NextResponse.redirect(new URL(routes.home, request.url));
  }

  const restricted = roleRoutes.find((rule) => matchesRoute(pathname, rule.path));
  if (restricted && user && !restricted.roles.includes(user.role)) {
    return NextResponse.redirect(new URL(routes.forbidden, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.svg|brand/|.*\\..*).*)'],
};
