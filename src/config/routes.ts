export const routes = {
  home: '/',
  matches: '/matches',
  competitions: '/competitions',
  teams: '/teams',
  statistics: '/statistics',
  import: '/import',
  settings: '/settings',
  uiKit: '/ui-kit',
} as const;

export type RouteKey = keyof typeof routes;
