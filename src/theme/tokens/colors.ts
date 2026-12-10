import { palettes } from './palettes';

const { brand, hot, success, warning, danger, info, gold, dark } = palettes;

export const colors = {
  bg: dark[8],
  surface: dark[7],
  surfaceRaised: dark[6],
  surfaceHover: dark[5],

  text: dark[0],
  textMuted: dark[2],
  textSubtle: dark[3],

  border: dark[4],
  borderStrong: '#3D2F33',

  primary: brand[6],
  primaryHover: brand[4],
  primarySoft: 'rgba(187, 239, 31, 0.14)',

  accent: hot[6],
  accentSoft: 'rgba(255, 0, 85, 0.16)',

  gold: gold[6],
  goldSoft: 'rgba(233, 196, 106, 0.16)',

  success: success[6],
  warning: warning[6],
  error: danger[6],
  errorSoft: 'rgba(255, 69, 56, 0.18)',
  info: info[6],
  infoSoft: 'rgba(77, 195, 255, 0.16)',
  live: hot[6],
} as const;

export type ColorName = keyof typeof colors;
