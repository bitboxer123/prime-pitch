'use client';

/** UI Kit · Спортивные компоненты: эмблемы, счёт, карточка матча, турнирная таблица, статистика. */
import { useState } from 'react';
import { Box, Group, SimpleGrid, Text } from '@mantine/core';
import { Panel } from '@/components/ui';
import { MatchCard, Score, StandingsTable, StatBlock, StatComparison, TeamLogo } from '@/components/sport';
import { KitSection, KitSubtitle, StateDemo } from '@/components/kit/KitSection';
import { featuredMatchStats, getTeam, matches, standings, teams } from '@/data/mock';

export function SportSections() {
  const [retrying, setRetrying] = useState(false);

  const liveMatch = matches.find((match) => match.status === 'live')!;
  const finishedMatch = matches.find((match) => match.status === 'finished')!;
  const scheduledMatch = matches.find((match) => match.status === 'scheduled')!;
  const postponedMatch = matches.find((match) => match.status === 'postponed')!;

  const handleRetry = () => {
    setRetrying(true);
    setTimeout(() => setRetrying(false), 1500);
  };

  return (
    <>
      {/* ============ 11. ЭМБЛЕМЫ ============ */}
      <KitSection
        id="logos"
        title="Спорт · Эмблемы команд"
        description="Рисуются кодом (SVG) из цветов клуба, поэтому не нужны картинки. Клубы выдуманные."
      >
        <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="lg">
          {teams.map((team) => (
            <Group key={team.id} gap="sm" wrap="nowrap">
              <TeamLogo team={team} size={40} />
              <div style={{ minWidth: 0 }}>
                <Text size="sm" fw={600} truncate>
                  {team.name}
                </Text>
                <Text size="xs" c="dimmed">
                  {team.city}
                </Text>
              </div>
            </Group>
          ))}
        </SimpleGrid>
        <KitSubtitle>Размеры</KitSubtitle>
        <Group gap="lg" align="flex-end">
          {[24, 32, 44, 64].map((size) => (
            <StateDemo key={size} label={`${size}px`}>
              <TeamLogo team={teams[0]} size={size} />
            </StateDemo>
          ))}
        </Group>
      </KitSection>

      {/* ============ 12. СЧЁТ ============ */}
      <KitSection id="score" title="Спорт · Счёт" description="Как счёт выглядит в зависимости от статуса матча.">
        <SimpleGrid cols={{ base: 2, sm: 3, lg: 5 }} spacing="lg">
          <StateDemo label="Идёт матч">
            <Score home={2} away={1} status="live" minute={67} />
          </StateDemo>
          <StateDemo label="Завершён">
            <Score home={1} away={2} status="finished" />
          </StateDemo>
          <StateDemo label="Ничья">
            <Score home={3} away={3} status="finished" />
          </StateDemo>
          <StateDemo label="Скоро">
            <Score home={null} away={null} status="scheduled" kickoff="18:00" />
          </StateDemo>
          <StateDemo label="Перенесён">
            <Score home={null} away={null} status="postponed" kickoff="15:00" />
          </StateDemo>
        </SimpleGrid>
        <KitSubtitle>Размеры</KitSubtitle>
        <Group gap="xl" align="center">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <StateDemo key={size} label={size}>
              <Score home={2} away={0} status="finished" size={size} />
            </StateDemo>
          ))}
        </Group>
      </KitSection>

      {/* ============ 13. КАРТОЧКА МАТЧА ============ */}
      <KitSection
        id="match-card"
        title="Спорт · Карточка матча"
        description="Главный компонент платформы. Все состояния: обычное, наведение, выбранная, live, будущий, перенесён, загрузка и ошибка."
      >
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          <StateDemo label="Обычное (завершён)">
            <Box w="100%">
              <MatchCard match={finishedMatch} />
            </Box>
          </StateDemo>
          <StateDemo label="Наведение">
            <Box w="100%">
              <MatchCard match={finishedMatch} forceHover />
            </Box>
          </StateDemo>
          <StateDemo label="Выбранная">
            <Box w="100%">
              <MatchCard match={finishedMatch} selected />
            </Box>
          </StateDemo>
          <StateDemo label="Live">
            <Box w="100%">
              <MatchCard match={liveMatch} />
            </Box>
          </StateDemo>
          <StateDemo label="Будущий матч">
            <Box w="100%">
              <MatchCard match={scheduledMatch} />
            </Box>
          </StateDemo>
          <StateDemo label="Перенесён">
            <Box w="100%">
              <MatchCard match={postponedMatch} />
            </Box>
          </StateDemo>
          <StateDemo label="Загрузка">
            <Box w="100%">
              <MatchCard loading />
            </Box>
          </StateDemo>
          <StateDemo label="Ошибка (нажмите «Повторить»)">
            <Box w="100%">
              {retrying ? (
                <MatchCard loading />
              ) : (
                <MatchCard error="Сервер не ответил за 10 секунд." onRetry={handleRetry} />
              )}
            </Box>
          </StateDemo>
        </SimpleGrid>
      </KitSection>

      {/* ============ 14. ТУРНИРНАЯ ТАБЛИЦА ============ */}
      <KitSection
        id="standings"
        title="Спорт · Турнирная таблица"
        description="Полная версия, компактная (для боковой колонки) и загрузка. На телефоне лишние колонки скрываются."
      >
        <Panel title="Полная версия" subtitle="Подсвечена команда «Речной Порт»">
          <StandingsTable rows={standings} highlightTeamId="prt" />
        </Panel>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg" mt="lg">
          <Panel title="Компактная">
            <StandingsTable rows={standings} compact />
          </Panel>
          <Panel title="Загрузка">
            <StandingsTable rows={standings} compact loading />
          </Panel>
        </SimpleGrid>
      </KitSection>

      {/* ============ 15. СТАТИСТИКА ============ */}
      <KitSection
        id="stats"
        title="Спорт · Блоки статистики"
        description="Ключевые цифры (KPI) и сравнение двух команд."
      >
        <SimpleGrid cols={{ base: 1, xs: 2, lg: 5 }} spacing="md">
          <StatBlock label="Рост" value="17" delta={12} hint="к прошлому туру" />
          <StatBlock label="Падение" value="82" unit="%" delta={-3} hint="к прошлому туру" />
          <StatBlock label="Без изменений" value="64.2" unit="тыс." delta={0} hint="как раньше" />
          <StatBlock label="Акцент" value="2.86" accent hint="xG" delta={4} />
          <StatBlock label="Загрузка" value="" loading />
        </SimpleGrid>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg" mt="lg">
          <Panel title="Сравнение команд">
            <StatComparison home={getTeam('zvs')} away={getTeam('vlk')} stats={featuredMatchStats} />
          </Panel>
          <Panel title="Сравнение: загрузка">
            <StatComparison home={getTeam('zvs')} away={getTeam('vlk')} stats={[]} loading />
          </Panel>
        </SimpleGrid>
      </KitSection>
    </>
  );
}
