export const routes = {
  home: '/',
  matches: '/matches',
  competitions: '/competitions',
  teams: '/teams',
  statistics: '/statistics',
  import: '/import',
  settings: '/settings',
  uiKit: '/ui-kit',
  forbidden: '/forbidden',

  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  verifyEmail: '/verify-email',
  invite: '/invite',
  terms: '/terms',
  privacy: '/privacy',
} as const;

export type RouteKey = keyof typeof routes;
