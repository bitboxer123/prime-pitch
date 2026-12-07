'use client';

import { useId } from 'react';
import type { Team } from '@/data/mock';
import { colors } from '@/theme/tokens';
import classes from './sport.module.css';

// Контур щита эмблемы (рисуется в системе координат 40 x 46)
const SHIELD_PATH = 'M20 1.5 L37.5 7 V21 C37.5 33 30 40.5 20 44.5 C10 40.5 2.5 33 2.5 21 V7 Z';

export type TeamLogoProps = {
  team: Team;
  /** Ширина эмблемы в пикселях */
  size?: number;
};

/**
 * Эмблема команды — щит в цветах клуба с тремя буквами.
 * Рисуется кодом (SVG), поэтому не нужны картинки и она чёткая на любом экране.
 */
export function TeamLogo({ team, size = 40 }: TeamLogoProps) {
  const clipId = `shield-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [main, second] = team.colors;

  return (
    <svg
      className={classes.logo}
      width={size}
      height={size * 1.15}
      viewBox="0 0 40 46"
      role="img"
      aria-label={`Эмблема: ${team.name}`}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={SHIELD_PATH} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect width="40" height="46" fill={main} />
        {team.pattern === 'half' && <rect x="20" width="20" height="46" fill={second} />}
        {team.pattern === 'stripe' && <rect x="14.5" width="11" height="46" fill={second} />}
        {team.pattern === 'band' && <rect y="16" width="40" height="13" fill={second} />}
      </g>

      <path d={SHIELD_PATH} fill="none" stroke={colors.borderStrong} strokeWidth="1.5" />

      <text
        className={classes.logoText}
        x="20"
        y="26.5"
        textAnchor="middle"
        fontSize="10"
        fill={colors.text}
        stroke={colors.bg}
        strokeWidth="2.4"
      >
        {team.short}
      </text>
    </svg>
  );
}
