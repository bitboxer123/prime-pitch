'use client';

import { Text } from '@mantine/core';
import type { MatchView } from '@/types';
import { Score } from '../Score';
import { TeamLogo } from '../TeamLogo';
import classes from './MatchRow.module.css';

export type MatchRowProps = {
  match: MatchView;
  caption?: string;
};

export function MatchRow({ match, caption }: MatchRowProps) {
  return (
    <div className={classes.row}>
      <div className={classes.meta}>
        <Text size="xs" fw={700} className="tabular">
          {match.dateLabel}
        </Text>
        <Text size="xs" c="dimmed" truncate title={`${match.competitionName} · ${match.roundLabel}`}>
          {match.roundLabel}
        </Text>
      </div>

      <div className={classes.team} data-side="home">
        <Text size="sm" fw={600} truncate>
          {match.homeTeam.name}
        </Text>
        <TeamLogo team={match.homeTeam} size={24} />
      </div>

      <Score
        home={match.homeScore}
        away={match.awayScore}
        status={match.status}
        minute={match.minute}
        kickoff={match.timeLabel}
        caption={caption}
        size="sm"
      />

      <div className={classes.team} data-side="away">
        <TeamLogo team={match.awayTeam} size={24} />
        <Text size="sm" fw={600} truncate>
          {match.awayTeam.name}
        </Text>
      </div>
    </div>
  );
}
