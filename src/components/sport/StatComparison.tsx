'use client';

import { Skeleton, Stack, Text } from '@mantine/core';
import type { ComparisonStat, Team } from '@/data/mock';
import { TeamLogo } from './TeamLogo';
import classes from './sport.module.css';

export type StatComparisonProps = {
  home: Team;
  away: Team;
  stats: ComparisonStat[];
  loading?: boolean;
};

function formatValue(value: number, format: ComparisonStat['format'] = 'number') {
  if (format === 'percent') return `${value}%`;
  if (format === 'decimal') return value.toFixed(2);
  return String(value);
}

/** Сравнение статистики двух команд: значения по краям и полоса соотношения. */
export function StatComparison({ home, away, stats, loading }: StatComparisonProps) {
  return (
    <div>
      <div className={classes.compareHeader}>
        <div className={classes.compareTeam}>
          <span className={classes.compareSwatch} data-side="home" />
          <TeamLogo team={home} size={24} />
          <Text component="span" size="sm" fw={600} truncate>
            {home.name}
          </Text>
        </div>
        <div className={classes.compareTeam}>
          <Text component="span" size="sm" fw={600} truncate>
            {away.name}
          </Text>
          <TeamLogo team={away} size={24} />
          <span className={classes.compareSwatch} data-side="away" />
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
            <div key={stat.label} className={classes.compareRow}>
              <div className={classes.compareValues}>
                <span className={classes.compareValue} data-leading={stat.home >= stat.away || undefined}>
                  {formatValue(stat.home, stat.format)}
                </span>
                <span className={classes.compareLabel}>{stat.label}</span>
                <span
                  className={classes.compareValue}
                  data-leading={stat.away >= stat.home || undefined}
                  style={{ textAlign: 'right' }}
                >
                  {formatValue(stat.away, stat.format)}
                </span>
              </div>
              <div className={classes.compareBar} aria-hidden="true">
                <span className={classes.compareHome} style={{ flexGrow: stat.home / total }} />
                <span className={classes.compareAway} style={{ flexGrow: stat.away / total }} />
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
