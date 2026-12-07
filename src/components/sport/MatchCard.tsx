'use client';

import { Card, Group, Skeleton, Stack, Text } from '@mantine/core';
import { getTeam, type Match, type Team } from '@/data/mock';
import { AppAlert, AppButton, StatusBadge } from '@/components/ui';
import { Score } from './Score';
import { TeamLogo } from './TeamLogo';
import classes from './sport.module.css';

export type MatchCardProps = {
  match?: Match;
  /** Данные ещё грузятся — показываем "скелет" карточки */
  loading?: boolean;
  /** Текст ошибки — показываем уведомление и кнопку "Повторить" */
  error?: string;
  onRetry?: () => void;
  /** Карточка выбрана */
  selected?: boolean;
  /** Только для UI Kit: показать состояние наведения без мышки */
  forceHover?: boolean;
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

/** Карточка матча: турнир, статус, команды с эмблемами, счёт, стадион и xG. */
export function MatchCard({ match, loading, error, onRetry, selected, forceHover }: MatchCardProps) {
  // Состояние "ошибка"
  if (error) {
    return (
      <Card>
        <AppAlert tone="error" title="Не удалось загрузить матч">
          {error}
        </AppAlert>
        {onRetry && (
          <AppButton variant="secondary" size="xs" mt="md" onClick={onRetry}>
            Повторить
          </AppButton>
        )}
      </Card>
    );
  }

  // Состояние "загрузка"
  if (loading || !match) {
    return (
      <Card aria-busy="true">
        <Group justify="space-between" mb="md">
          <Skeleton height={12} width="40%" radius="sm" />
          <Skeleton height={20} width={64} radius="sm" />
        </Group>
        <Group justify="space-between" align="center" wrap="nowrap">
          <Stack align="center" gap="xs" w="30%">
            <Skeleton height={48} circle />
            <Skeleton height={10} width="80%" radius="sm" />
          </Stack>
          <Skeleton height={32} width={72} radius="sm" />
          <Stack align="center" gap="xs" w="30%">
            <Skeleton height={48} circle />
            <Skeleton height={10} width="80%" radius="sm" />
          </Stack>
        </Group>
        <Skeleton height={10} width="60%" radius="sm" mt="lg" />
      </Card>
    );
  }

  const home = getTeam(match.homeId);
  const away = getTeam(match.awayId);

  return (
    <Card
      className={classes.matchCard}
      data-live={match.status === 'live' || undefined}
      data-selected={selected || undefined}
      data-force-hover={forceHover || undefined}
    >
      <Group justify="space-between" mb="md" wrap="nowrap">
        <Text size="xs" c="dimmed" fw={600} truncate>
          {match.tournament} · {match.round}
        </Text>
        <StatusBadge status={match.status} size="sm" />
      </Group>

      <div className={classes.matchBody}>
        <TeamSide team={home} />
        <Score
          home={match.homeScore}
          away={match.awayScore}
          status={match.status}
          minute={match.minute}
          kickoff={match.kickoff}
        />
        <TeamSide team={away} />
      </div>

      <div className={classes.matchFooter}>
        <Text size="xs" c="dimmed">
          {match.stadium} · {match.date}, {match.kickoff}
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
