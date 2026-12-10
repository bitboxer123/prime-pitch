export const brand = {
  first: 'Prime',
  second: 'Pitch',
  name: 'Prime Pitch',
  tagline: 'футбольная аналитика',
  logoSrc: '/brand/ball.svg',
} as const;

export type Brand = typeof brand;
