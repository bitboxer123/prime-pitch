'use client';

/**
 * ГЛАВНАЯ СТРАНИЦА "ОБЗОР" — пример того, как из компонентов UI Kit собирается страница сайта.
 * Адрес: http://localhost:3000
 */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Container, Group, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { AppButton, AppSelect, AppTabs, Panel } from '@/components/ui';
import { MatchCard, StandingsTable, StatBlock, StatComparison } from '@/components/sport';
import { featuredMatchStats, getTeam, matches, roundKpis, standings, type Match } from '@/data/mock';
import { brand } from '@/config/brand';
import classes from './page.module.css';

function MatchGrid({ items, loading }: { items: Match[]; loading: boolean }) {
  if (items.length === 0) {
    return (
      <Text c="dimmed" size="sm">
        Матчей нет.
      </Text>
    );
  }
  return (
    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
      {items.map((match) => (
        <MatchCard key={match.id} match={match} loading={loading} />
      ))}
    </SimpleGrid>
  );
}

export default function HomePage() {
  const router = useRouter();
  const [season, setSeason] = useState<string | null>('2026/27');
  const [loading, setLoading] = useState(false);

  // Имитация обновления данных: на 1,2 секунды показываем состояние загрузки
  const refresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  const liveMatches = matches.filter((match) => match.status === 'live');
  const finishedMatches = matches.filter((match) => match.status === 'finished');
  const upcomingMatches = matches.filter((match) => match.status === 'scheduled' || match.status === 'postponed');

  return (
    <Container size="xl" py="xl">
      {/* ---------- Заголовок страницы ---------- */}
      <div className={classes.hero}>
        <Stack gap={6}>
          <span className={classes.eyebrow}>Лига Север · 18 тур</span>
          <Title order={1}>Обзор тура</Title>
          <Text c="dimmed" maw={560}>
            Матчи, турнирная таблица и ключевые цифры. Данные тестовые, клубы выдуманные.
          </Text>
        </Stack>
        <Group gap="sm" align="flex-end">
          <AppSelect aria-label="Сезон" data={['2025/26', '2026/27']} value={season} onChange={setSeason} w={130} />
          <AppButton variant="secondary" loading={loading} onClick={refresh}>
            Обновить
          </AppButton>
        </Group>
      </div>

      {/* ---------- Ключевые цифры ---------- */}
      <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="md">
        {roundKpis.map((kpi, index) => (
          <StatBlock key={kpi.label} {...kpi} accent={index === 0} loading={loading} />
        ))}
      </SimpleGrid>

      {/* ---------- Матчи + таблица ---------- */}
      <div className={classes.layout}>
        <Panel title="Матчи тура">
          <AppTabs
            items={[
              {
                value: 'live',
                label: 'Live',
                count: liveMatches.length,
                content: <MatchGrid items={liveMatches} loading={loading} />,
              },
              {
                value: 'results',
                label: 'Результаты',
                count: finishedMatches.length,
                content: <MatchGrid items={finishedMatches} loading={loading} />,
              },
              {
                value: 'upcoming',
                label: 'Скоро',
                count: upcomingMatches.length,
                content: <MatchGrid items={upcomingMatches} loading={loading} />,
              },
            ]}
          />
        </Panel>

        <Panel
          title="Турнирная таблица"
          actions={
            <AppButton variant="ghost" size="xs" onClick={() => router.push('/ui-kit#standings')}>
              Полная
            </AppButton>
          }
        >
          <StandingsTable rows={standings} compact loading={loading} />
        </Panel>
      </div>

      {/* ---------- Статистика матча дня ---------- */}
      <Panel title="Матч дня: статистика" subtitle="Звезда Севера — Стальные Волки, идёт 67-я минута" mt="lg">
        <StatComparison home={getTeam('zvs')} away={getTeam('vlk')} stats={featuredMatchStats} loading={loading} />
      </Panel>

      <footer className={classes.footer}>{brand.name} · учебный проект · все клубы и данные вымышлены</footer>
    </Container>
  );
}
