import { colors } from './colors';

export const glow = {
  primary: `0 0 0 3px ${colors.primarySoft}`,
  accent: `0 0 0 3px ${colors.accentSoft}`,
} as const;

export const motion = {
  fast: '120ms ease',
  normal: '180ms ease',
} as const;
