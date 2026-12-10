'use client';

import { Group, Skeleton, Stack, Text } from '@mantine/core';
import { AppSegmented, AppTooltip, FilterChips, Icon, Panel, SearchInput, type FilterOption } from '@/components/ui';
import type { DashboardTexts } from '@/data/texts';
import type { DemoMode } from '@/types';
import classes from './dashboard.module.css';

type DashboardFiltersProps = {
  texts: DashboardTexts['filters'];
  demoModes: DashboardTexts['demoModes'];
  clearLabel: string;
  query: string;
  onQueryChange: (value: string) => void;
  competitionOptions: FilterOption[];
  competitionIds: string[];
  onCompetitionsChange: (value: string[]) => void;
  demoMode: DemoMode;
  onDemoModeChange: (value: DemoMode) => void;
  disabled?: boolean;
  loading?: boolean;
};

export function DashboardFilters({
  texts,
  demoModes,
  clearLabel,
  query,
  onQueryChange,
  competitionOptions,
  competitionIds,
  onCompetitionsChange,
  demoMode,
  onDemoModeChange,
  disabled,
  loading,
}: DashboardFiltersProps) {
  return (
    <Panel padding="md">
      <div className={classes.filters}>
        <SearchInput
          label={texts.searchLabel}
          placeholder={texts.searchPlaceholder}
          value={query}
          onChange={onQueryChange}
          clearLabel={clearLabel}
          disabled={disabled}
          className={classes.search}
        />

        <Stack gap={6} className={classes.chips}>
          <Text size="sm" fw={600}>
            {texts.competitionsLabel}
          </Text>
          <div className={classes.chipsRow}>
            {loading && (
              <Group gap="xs">
                <Skeleton height={28} width={130} radius="xl" />
                <Skeleton height={28} width={130} radius="xl" />
              </Group>
            )}
            {!loading && competitionOptions.length > 0 && (
              <FilterChips options={competitionOptions} value={competitionIds} onChange={onCompetitionsChange} />
            )}
            {!loading && competitionOptions.length === 0 && (
              <Text size="sm" c="dimmed">
                —
              </Text>
            )}
          </div>
        </Stack>

        <Stack gap={6} className={classes.demo}>
          <Group gap={6}>
            <Text size="sm" fw={600}>
              {texts.demoLabel}
            </Text>
            <AppTooltip label={texts.demoHint} multiline>
              <span className={classes.hintIcon}>
                <Icon name="info" size={14} />
              </span>
            </AppTooltip>
          </Group>
          <AppSegmented
            size="xs"
            value={demoMode}
            onChange={(value) => onDemoModeChange(value as DemoMode)}
            data={demoModes}
          />
        </Stack>
      </div>
    </Panel>
  );
}
