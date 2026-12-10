'use client';

import { useId } from 'react';
import { colors } from '@/theme';
import type { Team } from '@/types';
import classes from './TeamLogo.module.css';

const SHIELD_PATH = 'M20 1.5 L37.5 7 V21 C37.5 33 30 40.5 20 44.5 C10 40.5 2.5 33 2.5 21 V7 Z';

export type TeamLogoProps = {
  team: Team;
  size?: number;
};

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
      aria-label={team.name}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={SHIELD_PATH} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect width="40" height="46" fill={main} />
        {team.logoPattern === 'half' && <rect x="20" width="20" height="46" fill={second} />}
        {team.logoPattern === 'stripe' && <rect x="14.5" width="11" height="46" fill={second} />}
        {team.logoPattern === 'band' && <rect y="16" width="40" height="13" fill={second} />}
      </g>

      <path d={SHIELD_PATH} fill="none" stroke={colors.borderStrong} strokeWidth="1.5" />

      <text
        className={classes.text}
        x="20"
        y="26.5"
        textAnchor="middle"
        fontSize="10"
        fill={colors.text}
        stroke={colors.bg}
        strokeWidth="2.4"
      >
        {team.shortName}
      </text>
    </svg>
  );
}
