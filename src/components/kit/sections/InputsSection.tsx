'use client';

/** UI Kit · 2. Поля ввода, поиск, селекты и фильтры */
import { useEffect, useState } from 'react';
import { Group, SimpleGrid, Stack, Text } from '@mantine/core';
import {
  AppSegmented,
  AppSelect,
  AppTextInput,
  EmptyState,
  FilterChips,
  Panel,
  SearchInput,
  StatusBadge,
  AppButton,
} from '@/components/ui';
import { TeamLogo } from '@/components/sport';
import { KitSection, KitSubtitle, StateDemo } from '@/components/kit/KitSection';
import { getTeam, matches, teams, type MatchStatus } from '@/data/mock';

const statusOptions: { value: MatchStatus; label: string }[] = [
  { value: 'live', label: 'Live' },
  { value: 'finished', label: 'Завершён' },
  { value: 'scheduled', label: 'Скоро' },
  { value: 'postponed', label: 'Перенесён' },
];

export function InputsSection() {
  const [email, setEmail] = useState('');
  const emailError = email.length > 0 && !email.includes('@') ? 'В адресе должен быть символ @' : undefined;

  // Поиск: пока человек печатает, показываем индикатор загрузки
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  useEffect(() => {
    if (!query) {
      setSearching(false);
      return;
    }
    setSearching(true);
    const timer = setTimeout(() => setSearching(false), 400);
    return () => clearTimeout(timer);
  }, [query]);
  const foundTeams = teams.filter((team) => team.name.toLowerCase().includes(query.trim().toLowerCase()));

  // Фильтры матчей
  const [statuses, setStatuses] = useState<string[]>(['live', 'finished']);
  const [round, setRound] = useState('all');
  const filteredMatches = matches.filter(
    (match) => statuses.includes(match.status) && (round === 'all' || match.round === round),
  );

  const teamOptions = teams.map((team) => ({ value: team.id, label: team.name }));

  return (
    <KitSection
      id="inputs"
      title="2. Поля ввода, поиск, селекты и фильтры"
      description="Поле с подписью, подсказкой и всеми состояниями; поиск с очисткой; выпадающий список; фильтры для списков матчей."
    >
      <KitSubtitle>Поле ввода</KitSubtitle>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
        <StateDemo label="Обычное">
          <AppTextInput label="Название турнира" placeholder="Например, Лига Север" w="100%" />
        </StateDemo>
        <StateDemo label="Наведение">
          <AppTextInput label="Название турнира" placeholder="Например, Лига Север" forceState="hover" w="100%" />
        </StateDemo>
        <StateDemo label="Фокус (поле активно)">
          <AppTextInput label="Название турнира" placeholder="Например, Лига Север" forceState="focus" w="100%" />
        </StateDemo>
        <StateDemo label="Заполнено + подсказка">
          <AppTextInput
            label="Название турнира"
            defaultValue="Лига Север"
            description="Отображается в карточках матчей"
            w="100%"
          />
        </StateDemo>
        <StateDemo label="Отключено">
          <AppTextInput label="Стадион" defaultValue="Арена Полярная" disabled w="100%" />
        </StateDemo>
        <StateDemo label="Загрузка">
          <AppTextInput label="Проверка логина" defaultValue="admin" loading w="100%" />
        </StateDemo>
        <StateDemo label="Ошибка">
          <AppTextInput label="Email" defaultValue="admin.gmail.com" error="Неверный формат email" w="100%" />
        </StateDemo>
        <StateDemo label="Живой пример с проверкой">
          <AppTextInput
            label="Email"
            placeholder="you@gmail.com"
            value={email}
            onChange={(event) => setEmail(event.currentTarget.value)}
            error={emailError}
            w="100%"
          />
        </StateDemo>
      </SimpleGrid>

      <KitSubtitle>Поиск</KitSubtitle>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
        <Stack gap="sm">
          <SearchInput
            label="Поиск команды (живой)"
            value={query}
            onChange={setQuery}
            loading={searching}
            placeholder="Начните вводить: Волки, Порт…"
          />
          {!searching && query && foundTeams.length === 0 ? (
            <EmptyState
              compact
              icon="search"
              title="Ничего не найдено"
              description={`Нет команд по запросу «${query}»`}
              action={
                <AppButton variant="secondary" size="xs" onClick={() => setQuery('')}>
                  Сбросить поиск
                </AppButton>
              }
            />
          ) : (
            <Group gap="xs">
              {foundTeams.map((team) => (
                <Group key={team.id} gap={6} wrap="nowrap">
                  <TeamLogo team={team} size={18} />
                  <Text size="sm">{team.name}</Text>
                </Group>
              ))}
            </Group>
          )}
        </Stack>
        <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="lg">
          <StateDemo label="Пустой">
            <SearchInput value="" onChange={() => {}} placeholder="Поиск игрока" w="100%" />
          </StateDemo>
          <StateDemo label="Идёт поиск">
            <SearchInput value="Волков" onChange={() => {}} loading w="100%" />
          </StateDemo>
          <StateDemo label="Отключён">
            <SearchInput value="" onChange={() => {}} placeholder="Поиск игрока" disabled w="100%" />
          </StateDemo>
          <StateDemo label="Ошибка">
            <SearchInput value="ab" onChange={() => {}} error="Минимум 3 символа" w="100%" />
          </StateDemo>
        </SimpleGrid>
      </SimpleGrid>

      <KitSubtitle>Выпадающий список</KitSubtitle>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
        <StateDemo label="Обычное (с поиском)">
          <AppSelect label="Команда" placeholder="Выберите команду" data={teamOptions} searchable w="100%" />
        </StateDemo>
        <StateDemo label="Отключено">
          <AppSelect label="Сезон" data={['2026/27']} defaultValue="2026/27" disabled w="100%" />
        </StateDemo>
        <StateDemo label="Загрузка">
          <AppSelect label="Турнир" placeholder="Загружаем…" data={[]} loading w="100%" />
        </StateDemo>
        <StateDemo label="Ошибка">
          <AppSelect
            label="Судья"
            placeholder="Не выбран"
            data={['Петров', 'Сидоров']}
            error="Выберите судью"
            w="100%"
          />
        </StateDemo>
      </SimpleGrid>

      <KitSubtitle>Фильтры (живой пример)</KitSubtitle>
      <Panel>
        <Stack gap="md">
          <div>
            <Text size="sm" fw={600} mb={8}>
              Статус матча — можно выбрать несколько
            </Text>
            <FilterChips
              options={statusOptions.map((option) => ({
                ...option,
                count: matches.filter((match) => match.status === option.value).length,
              }))}
              value={statuses}
              onChange={setStatuses}
            />
          </div>
          <div>
            <Text size="sm" fw={600} mb={8}>
              Тур — только один
            </Text>
            <AppSegmented
              value={round}
              onChange={setRound}
              data={[
                { value: 'all', label: 'Все' },
                { value: '18 тур', label: '18 тур' },
                { value: '19 тур', label: '19 тур' },
              ]}
            />
          </div>
          <Text size="sm" c="dimmed">
            Найдено матчей: {filteredMatches.length}
          </Text>
          {filteredMatches.length === 0 ? (
            <EmptyState
              compact
              icon="filter"
              title="Нет матчей под эти фильтры"
              action={
                <AppButton
                  variant="secondary"
                  size="xs"
                  onClick={() => {
                    setStatuses(statusOptions.map((option) => option.value));
                    setRound('all');
                  }}
                >
                  Сбросить фильтры
                </AppButton>
              }
            />
          ) : (
            <Stack gap={6}>
              {filteredMatches.map((match) => (
                <Group key={match.id} gap="sm" wrap="nowrap">
                  <StatusBadge status={match.status} size="sm" />
                  <Text size="sm" truncate>
                    {getTeam(match.homeId).name} — {getTeam(match.awayId).name}
                  </Text>
                </Group>
              ))}
            </Stack>
          )}
        </Stack>
      </Panel>
    </KitSection>
  );
}
