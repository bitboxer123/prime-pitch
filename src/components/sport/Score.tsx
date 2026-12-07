'use client';

import type { MatchStatus } from '@/data/mock';
import classes from './sport.module.css';

export type ScoreProps = {
  home: number | null;
  away: number | null;
  status: MatchStatus;
  /** Минута матча (для live) */
  minute?: number;
  /** Время начала (для будущих матчей) */
  kickoff?: string;
  size?: 'sm' | 'md' | 'lg';
};

/**
 * Счёт матча.
 * live — неоновые розовые цифры и минута, завершён — проигравшая сторона приглушена,
 * будущий матч — вместо счёта время начала.
 */
export function Score({ home, away, status, minute, kickoff, size = 'md' }: ScoreProps) {
  const isLive = status === 'live';
  const hasScore = home !== null && away !== null;

  // Будущий или перенесённый матч: счёта ещё нет
  if (!hasScore) {
    return (
      <div className={classes.score} data-size={size}>
        <span className={classes.scoreTime}>{kickoff ?? '—'}</span>
        <span className={classes.scoreMeta}>{status === 'postponed' ? 'перенесён' : 'начало'}</span>
      </div>
    );
  }

  const isFinished = status === 'finished';
  const homeLost = isFinished && home < away;
  const awayLost = isFinished && away < home;

  return (
    <div className={classes.score} data-size={size} data-live={isLive || undefined}>
      <div className={classes.scoreDigits} aria-label={`Счёт ${home}:${away}`}>
        <span className={homeLost ? classes.scoreLoser : undefined}>{home}</span>
        <span className={classes.scoreSeparator}>:</span>
        <span className={awayLost ? classes.scoreLoser : undefined}>{away}</span>
      </div>
      {isLive && (
        <span className={classes.scoreMeta}>
          <span className={classes.liveDot} />
          {minute}′
        </span>
      )}
      {isFinished && <span className={classes.scoreMeta}>финал</span>}
    </div>
  );
}
