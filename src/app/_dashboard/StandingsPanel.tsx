'use client';

import { StandingsTable } from '@/components/sport';
import { AppLinkButton, AppSelect, Icon, Panel, StateOverlay } from '@/components/ui';
import type { DashboardTexts } from '@/data/texts';
import type { StandingView, StandingsTexts } from '@/types';
import { PanelEmpty, type PanelEmptyProps } from './PanelEmpty';
import classes from './dashboard.module.css';

type StandingsPanelProps = {
  texts: DashboardTexts['standings'];
  tableTexts: StandingsTexts;
  subtitle?: string;
  rows: StandingView[];
  loading: boolean;
  /** Сколько строк всегда помещается в таблицу */
  rowsCount: number;
  seasonOptions: { value: string; label: string }[];
  seasonId: string | null;
  onSeasonChange: (value: string | null) => void;
  moreHref: string;
  /** Сообщение поверх таблицы: ошибка или «пусто» */
  state?: PanelEmptyProps;
};

export function StandingsPanel({
  texts,
  tableTexts,
  subtitle,
  rows,
  loading,
  rowsCount,
  seasonOptions,
  seasonId,
  onSeasonChange,
  moreHref,
  state,
}: StandingsPanelProps) {
  const overlay = !loading && state ? <PanelEmpty {...state} /> : undefined;

  return (
    <Panel
      title={texts.title}
      subtitle={subtitle}
      actions={
        <AppLinkButton href={moreHref} variant="ghost" size="xs" rightSection={<Icon name="chevronRight" size={14} />}>
          {texts.full}
        </AppLinkButton>
      }
    >
      <AppSelect
        aria-label={texts.seasonLabel}
        data={seasonOptions}
        value={seasonId}
        onChange={onSeasonChange}
        disabled={loading || seasonOptions.length === 0}
        size="xs"
        className={classes.seasonSelect}
        mb="md"
      />

      <StateOverlay overlay={overlay}>
        <StandingsTable
          rows={overlay ? [] : rows}
          texts={tableTexts}
          compact
          loading={loading || Boolean(overlay)}
          skeletonRows={rowsCount}
        />
      </StateOverlay>
    </Panel>
  );
}
