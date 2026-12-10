'use client';

import { Skeleton, Stack, Text } from '@mantine/core';
import { formatStatValue } from '@/lib/format';
import type { ComparisonStat, Team } from '@/types';
import { TeamLogo } from '../TeamLogo';
import classes from './StatComparison.module.css';

export type StatComparisonProps = {
  home: Team;
  away: Team;
  stats: ComparisonStat[];
  loading?: boolean;
};

export function StatComparison({ home, away, stats, loading }: StatComparisonProps) {
  return (
    <div>
      <div className={classes.header}>
        <div className={classes.team}>
          <span className={classes.swatch} data-side="home" />
          <TeamLogo team={home} size={24} />
          <Text component="span" size="sm" fw={600} truncate>
            {home.name}
          </Text>
        </div>
        <div className={classes.team}>
          <Text component="span" size="sm" fw={600} truncate>
            {away.name}
          </Text>
          <TeamLogo team={away} size={24} />
          <span className={classes.swatch} data-side="away" />
        </div>
      </div>

      {loading ? (
        <Stack gap="md">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} height={28} radius="sm" />
          ))}
        </Stack>
      ) : (
        stats.map((stat) => {
          const total = stat.home + stat.away || 1;
          return (
            <div key={stat.label} className={classes.row}>
              <div className={classes.values}>
                <span className={classes.value} data-leading={stat.home >= stat.away || undefined}>
                  {formatStatValue(stat.home, stat.format)}
                </span>
                <span className={classes.label}>{stat.label}</span>
                <span className={classes.value} data-leading={stat.away >= stat.home || undefined} data-side="away">
                  {formatStatValue(stat.away, stat.format)}
                </span>
              </div>
              <div className={classes.bar} aria-hidden="true">
                <span className={classes.home} style={{ flexGrow: stat.home / total }} />
                <span className={classes.away} style={{ flexGrow: stat.away / total }} />
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
