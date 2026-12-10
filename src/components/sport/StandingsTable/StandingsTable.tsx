'use client';

import { Group, Skeleton, Table, Text } from '@mantine/core';
import { formatSigned } from '@/lib/format';
import type { StandingView, StandingsTexts } from '@/types';
import { FormGuide } from '../FormGuide';
import { TeamLogo } from '../TeamLogo';
import classes from './StandingsTable.module.css';

type Zone = keyof StandingsTexts['zones'];

export type StandingsZones = { playoff: number; qualification: number; relegation: number };

export type StandingsTableProps = {
  rows: StandingView[];
  texts: StandingsTexts;
  highlightTeamId?: string;
  /** Короткая версия: только игры, разница и очки */
  compact?: boolean;
  loading?: boolean;
  /** Сколько строк-заглушек показывать при загрузке */
  skeletonRows?: number;
  zones?: StandingsZones;
};

const defaultZones: StandingsZones = { playoff: 3, qualification: 1, relegation: 2 };

function getZone(position: number, total: number, zones: StandingsZones): Zone | undefined {
  if (position === 1) return 'leader';
  if (position <= zones.playoff) return 'playoff';
  if (position <= zones.playoff + zones.qualification) return 'qualification';
  if (position > total - zones.relegation) return 'relegation';
  return undefined;
}

export function StandingsTable({
  rows,
  texts,
  highlightTeamId,
  compact = false,
  loading = false,
  skeletonRows = 8,
  zones = defaultZones,
}: StandingsTableProps) {
  const { columns } = texts;
  const wide = compact ? { display: 'none' as const } : { visibleFrom: 'sm' as const };
  const extraWide = compact ? { display: 'none' as const } : { visibleFrom: 'md' as const };

  return (
    <>
      <Table.ScrollContainer minWidth={compact ? 280 : 360}>
        <Table highlightOnHover verticalSpacing={compact ? 'xs' : 'sm'}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th w={40} title={columns.position.title}>
                {columns.position.short}
              </Table.Th>
              <Table.Th>{columns.team.short}</Table.Th>
              <Table.Th className={classes.num} title={columns.played.title}>
                {columns.played.short}
              </Table.Th>
              <Table.Th className={classes.num} title={columns.won.title} {...wide}>
                {columns.won.short}
              </Table.Th>
              <Table.Th className={classes.num} title={columns.drawn.title} {...wide}>
                {columns.drawn.short}
              </Table.Th>
              <Table.Th className={classes.num} title={columns.lost.title} {...wide}>
                {columns.lost.short}
              </Table.Th>
              <Table.Th className={classes.num} title={columns.goals.title} {...extraWide}>
                {columns.goals.short}
              </Table.Th>
              <Table.Th className={classes.num} title={columns.difference.title}>
                {columns.difference.short}
              </Table.Th>
              <Table.Th className={classes.num} title={columns.points.title}>
                {columns.points.short}
              </Table.Th>
              <Table.Th title={columns.form.title} {...extraWide}>
                {columns.form.short}
              </Table.Th>
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>
            {loading
              ? Array.from({ length: skeletonRows }).map((_, index) => (
                  <Table.Tr key={index}>
                    <Table.Td>
                      <Skeleton height={24} width={24} radius="sm" />
                    </Table.Td>
                    <Table.Td>
                      <Group gap="xs" wrap="nowrap">
                        <Skeleton height={25} width={22} radius="sm" />
                        <Skeleton height={14} width={compact ? 100 : 140} radius="sm" />
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Skeleton height={14} radius="sm" />
                    </Table.Td>
                    <Table.Td {...wide}>
                      <Skeleton height={14} radius="sm" />
                    </Table.Td>
                    <Table.Td {...wide}>
                      <Skeleton height={14} radius="sm" />
                    </Table.Td>
                    <Table.Td {...wide}>
                      <Skeleton height={14} radius="sm" />
                    </Table.Td>
                    <Table.Td {...extraWide}>
                      <Skeleton height={14} radius="sm" />
                    </Table.Td>
                    <Table.Td>
                      <Skeleton height={14} radius="sm" />
                    </Table.Td>
                    <Table.Td>
                      <Skeleton height={14} radius="sm" />
                    </Table.Td>
                    <Table.Td {...extraWide}>
                      <Skeleton height={20} width={110} radius="sm" />
                    </Table.Td>
                  </Table.Tr>
                ))
              : rows.map((row) => (
                  <Table.Tr key={row.teamId} className={row.teamId === highlightTeamId ? classes.highlight : undefined}>
                    <Table.Td>
                      <span className={classes.position} data-zone={getZone(row.position, rows.length, zones)}>
                        {row.position}
                      </span>
                    </Table.Td>
                    <Table.Td>
                      <Group gap="xs" wrap="nowrap">
                        <TeamLogo team={row.team} size={22} />
                        <Text size="sm" fw={600} truncate maw={compact ? 140 : 220}>
                          {row.team.name}
                        </Text>
                      </Group>
                    </Table.Td>
                    <Table.Td className={classes.num}>{row.played}</Table.Td>
                    <Table.Td className={classes.num} {...wide}>
                      {row.won}
                    </Table.Td>
                    <Table.Td className={classes.num} {...wide}>
                      {row.drawn}
                    </Table.Td>
                    <Table.Td className={classes.num} {...wide}>
                      {row.lost}
                    </Table.Td>
                    <Table.Td className={classes.num} {...extraWide}>
                      {row.goalsFor}–{row.goalsAgainst}
                    </Table.Td>
                    <Table.Td className={classes.num}>{formatSigned(row.goalsFor - row.goalsAgainst)}</Table.Td>
                    <Table.Td className={`${classes.num} ${classes.points}`}>{row.points}</Table.Td>
                    <Table.Td {...extraWide}>
                      <FormGuide results={row.form} labels={texts.formLabels} />
                    </Table.Td>
                  </Table.Tr>
                ))}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>

      <div className={classes.legend}>
        {(Object.keys(texts.zones) as Zone[]).map((zone) => (
          <span key={zone} className={classes.legendItem}>
            <span className={classes.legendDot} data-zone={zone} />
            {texts.zones[zone]}
          </span>
        ))}
      </div>
    </>
  );
}
