'use client';

import { useState } from 'react';
import { Badge, Group, SimpleGrid, Text } from '@mantine/core';
import { KitSection, KitSubtitle, StateDemo } from '@/components/kit';
import { TeamLogo } from '@/components/sport';
import { AppButton, AppPagination, DataTable, Icon, Panel, type DataTableColumn } from '@/components/ui';
import { players } from '@/data/mock';
import { commonTexts, playerPositionLabels } from '@/data/texts';
import { getTeam } from '@/lib';
import type { Player } from '@/types';

const PAGE_SIZE = 5;

const columns: DataTableColumn<Player>[] = [
  {
    key: 'name',
    title: 'Игрок',
    render: (player) => {
      const team = getTeam(player.teamId);
      return (
        <Group gap="xs" wrap="nowrap">
          <TeamLogo team={team} size={20} />
          <div>
            <Text size="sm" fw={600}>
              {player.name}
            </Text>
            <Text size="xs" c="dimmed">
              {team.name}
            </Text>
          </div>
        </Group>
      );
    },
  },
  {
    key: 'position',
    title: 'Поз.',
    width: 90,
    render: (player) => (
      <Badge variant="default" size="sm">
        {playerPositionLabels[player.position]}
      </Badge>
    ),
  },
  { key: 'matches', title: 'И', width: 70, align: 'center', visibleFrom: 'sm', render: (player) => player.matches },
  { key: 'goals', title: 'Голы', width: 80, align: 'center', render: (player) => <b>{player.goals}</b> },
  { key: 'assists', title: 'Пасы', width: 80, align: 'center', visibleFrom: 'sm', render: (player) => player.assists },
  { key: 'rating', title: 'Рейтинг', width: 100, align: 'right', render: (player) => player.rating.toFixed(1) },
];

const tableTexts = {
  errorTitle: commonTexts.table.errorTitle,
  emptyTitle: commonTexts.table.emptyTitle,
};

const paginationTexts = {
  previousLabel: commonTexts.pagination.previous,
  nextLabel: commonTexts.pagination.next,
};

export function TablesSection() {
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const totalPages = Math.ceil(players.length / PAGE_SIZE);
  const pageRows = players.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const from = (page - 1) * PAGE_SIZE + 1;
  const to = Math.min(page * PAGE_SIZE, players.length);

  const changePage = (next: number) => {
    setLoading(true);
    setTimeout(() => {
      setPage(next);
      setLoading(false);
    }, 500);
  };

  return (
    <KitSection
      id="tables"
      title="5. Таблицы и пагинация"
      description="Универсальная таблица для сайта и админки: колонки задаются списком, встроены загрузка, ошибка, пустое состояние и пагинация. Турнирная таблица — в разделе «Спорт»."
    >
      <KitSubtitle>Таблица с пагинацией (живая)</KitSubtitle>
      <Panel title="Бомбардиры" subtitle="Лига Север · сезон 2026/27">
        <DataTable
          {...tableTexts}
          columns={columns}
          rows={pageRows}
          getRowKey={(player) => player.id}
          loading={loading}
          pageSize={PAGE_SIZE}
          rowHeight={64}
          pagination={{
            ...paginationTexts,
            page,
            totalPages,
            onChange: changePage,
            summary: `Показано ${from}–${to} из ${players.length}`,
          }}
        />
      </Panel>

      <KitSubtitle>Состояния таблицы</KitSubtitle>
      <SimpleGrid cols={{ base: 1, lg: 3 }} spacing="lg">
        <StateDemo label="Загрузка">
          <Panel w="100%">
            <DataTable
              {...tableTexts}
              columns={columns.slice(0, 2)}
              rows={[]}
              getRowKey={(player) => player.id}
              loading
              minWidth={0}
            />
          </Panel>
        </StateDemo>
        <StateDemo label="Пусто">
          <Panel w="100%">
            <DataTable
              {...tableTexts}
              columns={columns.slice(0, 2)}
              rows={[]}
              getRowKey={(player) => player.id}
              minWidth={0}
              emptyTitle="Игроков пока нет"
              emptyDescription="Добавьте первого игрока в состав"
              emptyAction={
                <AppButton size="xs" leftSection={<Icon name="plus" size={14} />}>
                  Добавить игрока
                </AppButton>
              }
            />
          </Panel>
        </StateDemo>
        <StateDemo label="Ошибка">
          <Panel w="100%">
            <DataTable
              {...tableTexts}
              columns={columns.slice(0, 2)}
              rows={[]}
              getRowKey={(player) => player.id}
              error="Сервер не ответил. Попробуйте обновить страницу."
              minWidth={0}
            />
          </Panel>
        </StateDemo>
      </SimpleGrid>

      <KitSubtitle>Пагинация отдельно</KitSubtitle>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
        <StateDemo label="Обычная">
          <AppPagination {...paginationTexts} page={3} totalPages={10} onChange={() => {}} />
        </StateDemo>
        <StateDemo label="Отключена">
          <AppPagination {...paginationTexts} page={1} totalPages={4} onChange={() => {}} disabled />
        </StateDemo>
      </SimpleGrid>
    </KitSection>
  );
}
