'use client';

import { MatchRow, MatchRowSkeleton } from '@/components/sport';
import { AppLinkButton, Icon, Panel, StateOverlay } from '@/components/ui';
import type { DashboardTexts } from '@/data/texts';
import type { MatchView } from '@/types';
import { PanelEmpty, type PanelEmptyProps } from './PanelEmpty';

type RecentResultsPanelProps = {
  texts: DashboardTexts['results'];
  finishedCaption: string;
  matches: MatchView[];
  loading: boolean;
  /** Сколько строк всегда помещается в блок */
  limit: number;
  allHref: string;
  /** Сообщение поверх блока: ошибка или «пусто» */
  state?: PanelEmptyProps;
};

export function RecentResultsPanel({
  texts,
  finishedCaption,
  matches,
  loading,
  limit,
  allHref,
  state,
}: RecentResultsPanelProps) {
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
        {Array.from({ length: limit }).map((_, index) => {
          const match = matches[index];
          if (loading) return <MatchRowSkeleton key={`loading-${index}`} />;
          if (match) return <MatchRow key={match.id} match={match} caption={finishedCaption} />;
          return <MatchRowSkeleton key={`placeholder-${index}`} placeholder />;
        })}
      </StateOverlay>
    </Panel>
  );
}
