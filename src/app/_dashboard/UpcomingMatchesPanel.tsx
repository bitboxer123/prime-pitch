'use client';

import { SimpleGrid } from '@mantine/core';
import { MatchCard } from '@/components/sport';
import { AppLinkButton, Icon, Panel, StateOverlay } from '@/components/ui';
import type { DashboardTexts } from '@/data/texts';
import type { MatchCardTexts, MatchView } from '@/types';
import { PanelEmpty, type PanelEmptyProps } from './PanelEmpty';

type UpcomingMatchesPanelProps = {
  texts: DashboardTexts['upcoming'];
  cardTexts: MatchCardTexts;
  matches: MatchView[];
  loading: boolean;
  /** Сколько карточек всегда помещается в блок */
  limit: number;
  allHref: string;
  /** Сообщение поверх блока: ошибка или «пусто» */
  state?: PanelEmptyProps;
};

export function UpcomingMatchesPanel({
  texts,
  cardTexts,
  matches,
  loading,
  limit,
  allHref,
  state,
}: UpcomingMatchesPanelProps) {
  return (
    <Panel
      title={texts.title}
      subtitle={texts.subtitle}
      actions={
        <AppLinkButton href={allHref} variant="ghost" size="xs" rightSection={<Icon name="chevronRight" size={14} />}>
          {texts.all}
        </AppLinkButton>
      }
    >
      <StateOverlay overlay={!loading && state ? <PanelEmpty {...state} /> : undefined}>
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
          {Array.from({ length: limit }).map((_, index) => {
            const match = matches[index];
            if (loading) return <MatchCard key={`loading-${index}`} loading texts={cardTexts} />;
            if (match) return <MatchCard key={match.id} match={match} texts={cardTexts} />;
            return <MatchCard key={`placeholder-${index}`} placeholder texts={cardTexts} />;
          })}
        </SimpleGrid>
      </StateOverlay>
    </Panel>
  );
}
