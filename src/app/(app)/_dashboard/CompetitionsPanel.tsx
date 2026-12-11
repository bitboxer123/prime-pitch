'use client';

import { Badge, Text } from '@mantine/core';
import { AppLinkButton, DataTable, Icon, Panel, type DataTableColumn } from '@/components/ui';
import type { DashboardTexts } from '@/data/texts';
import type { CompetitionType } from '@/types';

export type CompetitionRow = {
  id: string;
  name: string;
  type: CompetitionType;
  currentSeason?: string;
  matchesCount: number;
};

type CompetitionsPanelProps = {
  texts: DashboardTexts['competitions'];
  tableTexts: { errorTitle: string };
  rows: CompetitionRow[];
  loading: boolean;
  error?: string;
  rowsCount: number;
  allHref: string;
};

export function CompetitionsPanel({
  texts,
  tableTexts,
  rows,
  loading,
  error,
  rowsCount,
  allHref,
}: CompetitionsPanelProps) {
  const columns: DataTableColumn<CompetitionRow>[] = [
    {
      key: 'name',
      title: texts.columns.name,
      render: (row) => (
        <Text size="sm" fw={600}>
          {row.name}
        </Text>
      ),
    },
    {
      key: 'type',
      title: texts.columns.type,
      width: 100,
      render: (row) => (
        <Badge size="sm" variant="light" color={row.type === 'league' ? 'brand' : 'gold'}>
          {texts.types[row.type]}
        </Badge>
      ),
    },
    {
      key: 'season',
      title: texts.columns.season,
      width: 140,
      visibleFrom: 'sm',
      render: (row) => row.currentSeason ?? texts.noCurrentSeason,
    },
    { key: 'matches', title: texts.columns.matches, width: 80, align: 'right', render: (row) => row.matchesCount },
  ];

  return (
    <Panel
      title={texts.title}
      actions={
        <AppLinkButton href={allHref} variant="ghost" size="xs" rightSection={<Icon name="chevronRight" size={14} />}>
          {texts.all}
        </AppLinkButton>
      }
    >
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        loading={loading}
        error={error}
        errorTitle={tableTexts.errorTitle}
        emptyTitle={texts.emptyTitle}
        minWidth={0}
        pageSize={rowsCount}
        rowHeight={46}
      />
    </Panel>
  );
}
