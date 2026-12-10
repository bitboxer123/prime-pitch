'use client';

import { Card, Group, Skeleton, Text } from '@mantine/core';
import { AppAlert, AppButton, StatusBadge } from '@/components/ui';
import type { MatchCardTexts, MatchView, Team } from '@/types';
import { Score } from '../Score';
import { TeamLogo } from '../TeamLogo';
import classes from './MatchCard.module.css';

export type MatchCardProps = {
  match?: MatchView;
  texts: MatchCardTexts;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  selected?: boolean;
  /** Только для UI Kit: зафиксировать состояние наведения */
  forceHover?: boolean;
  /** Невидимая карточка-заполнитель: держит место в сетке */
  placeholder?: boolean;
};

function TeamSide({ team }: { team: Team }) {
  return (
    <div className={classes.teamSide}>
      <TeamLogo team={team} size={44} />
      <Text component="span" className={classes.teamName}>
        {team.name}
      </Text>
    </div>
  );
}

function SkeletonContent() {
  return (
    <>
      <Group justify="space-between" mb="md" wrap="nowrap">
        <Skeleton height={17} width="45%" radius="sm" />
        <Skeleton height={18} width={56} radius="sm" />
      </Group>

      <div className={classes.body}>
        {[0, 1].map((side) => (
          <div key={side} className={classes.teamSide} style={{ order: side === 0 ? 0 : 2 }}>
            <Skeleton height={51} width={44} radius="md" />
            <Skeleton className={classes.teamName} width="80%" radius="sm" />
          </div>
        ))}
        <div className={classes.scoreSkeleton}>
          <Skeleton height={28} width={72} radius="sm" />
          <Skeleton height={18} width={36} radius="sm" />
        </div>
      </div>

      <div className={classes.footer}>
        <Skeleton height={17} width="55%" radius="sm" />
      </div>
    </>
  );
}

export function MatchCard({
  match,
  texts,
  loading,
  error,
  onRetry,
  selected,
  forceHover,
  placeholder,
}: MatchCardProps) {
  if (placeholder) {
    return (
      <Card className={classes.card} data-placeholder aria-hidden>
        <SkeletonContent />
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={classes.card}>
        <div className={classes.ghost} aria-hidden>
          <SkeletonContent />
        </div>
        <div className={classes.overlay}>
          <AppAlert tone="error" title={texts.errorTitle} w="100%">
            {error}
          </AppAlert>
          {onRetry && (
            <AppButton variant="secondary" size="xs" onClick={onRetry}>
              {texts.retry}
            </AppButton>
          )}
        </div>
      </Card>
    );
  }

  if (loading || !match) {
    return (
      <Card className={classes.card} aria-busy="true">
        <SkeletonContent />
      </Card>
    );
  }

  const caption = match.status === 'live' ? undefined : texts.caption[match.status];

  return (
    <Card
      className={classes.card}
      data-live={match.status === 'live' || undefined}
      data-selected={selected || undefined}
      data-force-hover={forceHover || undefined}
    >
      <Group justify="space-between" mb="md" wrap="nowrap">
        <Text size="xs" c="dimmed" fw={600} truncate>
          {match.competitionName} · {match.roundLabel}
        </Text>
        <StatusBadge status={match.status} label={texts.status[match.status]} size="sm" />
      </Group>

      <div className={classes.body}>
        <TeamSide team={match.homeTeam} />
        <Score
          home={match.homeScore}
          away={match.awayScore}
          status={match.status}
          minute={match.minute}
          kickoff={match.timeLabel}
          caption={caption}
        />
        <TeamSide team={match.awayTeam} />
      </div>

      <div className={classes.footer}>
        <Text size="xs" c="dimmed">
          {match.venue} · {match.dateLabel}, {match.timeLabel}
        </Text>
        {match.xg && (
          <Text size="xs" c="dimmed" className="tabular">
            xG {match.xg[0].toFixed(2)} – {match.xg[1].toFixed(2)}
          </Text>
        )}
      </div>
    </Card>
  );
}
