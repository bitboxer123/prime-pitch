'use client';

import { Group, Skeleton, Table, Text } from '@mantine/core';
import { getTeam, type StandingRow } from '@/data/mock';
import { FormGuide } from './FormGuide';
import { TeamLogo } from './TeamLogo';
import classes from './sport.module.css';

type Zone = 'leader' | 'playoff' | 'qualification' | 'relegation';

export type StandingsTableProps = {
  rows: StandingRow[];
  /** Подсветить строку команды (например, "моя команда") */
  highlightTeamId?: string;
  /** Короткая версия для боковой колонки: только И, +/- и очки */
  compact?: boolean;
  loading?: boolean;
  /** Сколько мест занимает каждая зона */
  zones?: { playoff: number; qualification: number; relegation: number };
};

const zoneLabels: Record<Zone, string> = {
  leader: 'Лидер',
  playoff: 'Выход в плей-офф',
  qualification: 'Квалификация',
  relegation: 'Зона вылета',
};

/** Турнирная таблица с зонами, формой команд и подсветкой строки. */
export function StandingsTable({
  rows,
  highlightTeamId,
  compact = false,
  loading = false,
  zones = { playoff: 3, qualification: 1, relegation: 2 },
}: StandingsTableProps) {
  const getZone = (position: number): Zone | undefined => {
    if (position === 1) return 'leader';
    if (position <= zones.playoff) return 'playoff';
    if (position <= zones.playoff + zones.qualification) return 'qualification';
    if (position > rows.length - zones.relegation) return 'relegation';
    return undefined;
  };

  // Колонки, которые в компактном режиме скрыты совсем,
  // а в полном — скрываются только на узком экране.
  const wide = compact ? { display: 'none' as const } : { visibleFrom: 'sm' as const };
  const extraWide = compact ? { display: 'none' as const } : { visibleFrom: 'md' as const };

  return (
    <>
      <Table.ScrollContainer minWidth={compact ? 280 : 360}>
        <Table highlightOnHover verticalSpacing={compact ? 'xs' : 'sm'}>
          <Table.Thead>
            <Table.Tr>
              <Table.Th w={40}>#</Table.Th>
              <Table.Th>Команда</Table.Th>
              <Table.Th className={classes.num} title="Игры">
                И
              </Table.Th>
              <Table.Th className={classes.num} title="Победы" {...wide}>
                В
              </Table.Th>
              <Table.Th className={classes.num} title="Ничьи" {...wide}>
                Н
              </Table.Th>
              <Table.Th className={classes.num} title="Поражения" {...wide}>
                П
              </Table.Th>
              <Table.Th className={classes.num} title="Забито – пропущено" {...extraWide}>
                Мячи
              </Table.Th>
              <Table.Th className={classes.num} title="Разница мячей">
                +/-
              </Table.Th>
              <Table.Th className={classes.num} title="Очки">
                О
              </Table.Th>
              <Table.Th {...extraWide}>Форма</Table.Th>
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>
            {loading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <Table.Tr key={index}>
                    <Table.Td colSpan={10}>
                      <Skeleton height={20} radius="sm" />
                    </Table.Td>
                  </Table.Tr>
                ))
              : rows.map((row, index) => {
                  const team = getTeam(row.teamId);
                  const position = index + 1;
                  const difference = row.goalsFor - row.goalsAgainst;

                  return (
                    <Table.Tr
                      key={row.teamId}
                      className={row.teamId === highlightTeamId ? classes.highlightRow : undefined}
                    >
                      <Table.Td>
                        <span className={classes.position} data-zone={getZone(position)}>
                          {position}
                        </span>
                      </Table.Td>
                      <Table.Td>
                        <Group gap="xs" wrap="nowrap">
                          <TeamLogo team={team} size={22} />
                          <Text size="sm" fw={600} truncate maw={compact ? 140 : 220}>
                            {team.name}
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
                      <Table.Td className={classes.num}>{difference > 0 ? `+${difference}` : difference}</Table.Td>
                      <Table.Td className={`${classes.num} ${classes.points}`}>{row.points}</Table.Td>
                      <Table.Td {...extraWide}>
                        <FormGuide results={row.form} />
                      </Table.Td>
                    </Table.Tr>
                  );
                })}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>

      <div className={classes.legend}>
        {(Object.keys(zoneLabels) as Zone[]).map((zone) => (
          <span key={zone} className={classes.legendItem}>
            <span className={classes.legendDot} data-zone={zone} />
            {zoneLabels[zone]}
          </span>
        ))}
      </div>
    </>
  );
}
