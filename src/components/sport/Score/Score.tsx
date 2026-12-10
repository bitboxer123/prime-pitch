'use client';

import type { MatchStatus } from '@/types';
import classes from './Score.module.css';

export type ScoreProps = {
  home: number | null;
  away: number | null;
  status: MatchStatus;
  minute?: number | null;
  kickoff?: string;
  /** Подпись под счётом: «финал», «начало», «перенесён» */
  caption?: string;
  size?: 'sm' | 'md' | 'lg';
};

export function Score({ home, away, status, minute, kickoff, caption, size = 'md' }: ScoreProps) {
  if (home === null || away === null) {
    return (
      <div className={classes.score} data-size={size}>
        <span className={classes.time}>{kickoff ?? '—'}</span>
        {caption && <span className={classes.meta}>{caption}</span>}
      </div>
    );
  }

  const isLive = status === 'live';
  const isFinished = status === 'finished';

  return (
    <div className={classes.score} data-size={size} data-live={isLive || undefined}>
      <div className={classes.digits} aria-label={`${home}:${away}`}>
        <span className={isFinished && home < away ? classes.loser : undefined}>{home}</span>
        <span className={classes.separator}>:</span>
        <span className={isFinished && away < home ? classes.loser : undefined}>{away}</span>
      </div>
      {isLive && minute !== null && minute !== undefined && (
        <span className={classes.meta}>
          <span className={classes.liveDot} />
          {minute}′
        </span>
      )}
      {!isLive && caption && <span className={classes.meta}>{caption}</span>}
    </div>
  );
}
