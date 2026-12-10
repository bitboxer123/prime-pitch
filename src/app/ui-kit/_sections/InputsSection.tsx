'use client';

import { useEffect, useState } from 'react';
import { Group, SimpleGrid, Stack, Text } from '@mantine/core';
import { KitSection, KitSubtitle, StateDemo } from '@/components/kit';
import { TeamLogo } from '@/components/sport';
import {
  AppButton,
  AppSegmented,
  AppSelect,
  AppTextInput,
  EmptyState,
  FilterChips,
  Panel,
  SearchInput,
  StateOverlay,
  StatusBadge,
} from '@/components/ui';
import { matches, teams } from '@/data/mock';
import { commonTexts, matchStatusLabels } from '@/data/texts';
import { matchStatusOptions, roundOptions } from '@/data/ui-kit';
import { getTeam, searchTeams } from '@/lib';
import kit from '../ui-kit.module.css';

export function InputsSection() {
  const [email, setEmail] = useState('');
  const emailError = email.length > 0 && !email.includes('@') ? 'В адресе должен быть символ @' : undefined;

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
  const foundTeams = searchTeams(query);

  const [statuses, setStatuses] = useState<string[]>(['live', 'finished']);
  const [round, setRound] = useState('all');
  const filteredMatches = matches.filter(
    (match) => statuses.includes(match.status) && (round === 'all' || String(match.round) === round),
  );

  const teamOptions = teams.map((team) => ({ value: team.id, label: team.name }));
  const resetFilters = () => {
    setStatuses(matchStatusOptions.map((option) => option.value));
    setRound('all');
  };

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
        <StateDemo label="Фокус">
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
            clearLabel={commonTexts.search.clear}
            placeholder="Начните вводить: Волки, Порт…"
          />
          <StateOverlay
            overlay={
              !searching && query && foundTeams.length === 0 ? (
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
              ) : undefined
            }
          >
            <div className={kit.reservedList}>
              {[...foundTeams, ...teams.filter((team) => !foundTeams.includes(team))].map((team) => {
                const visible = foundTeams.includes(team);
                return (
                  <Group
                    key={team.id}
                    gap={6}
                    wrap="nowrap"
                    className={kit.reservedItem}
                    data-hidden={!visible || undefined}
                  >
                    <TeamLogo team={team} size={18} />
                    <Text size="sm">{team.name}</Text>
                  </Group>
                );
              })}
            </div>
          </StateOverlay>
        </Stack>
        <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="lg">
          <StateDemo label="Пустой">
            <SearchInput
              value=""
              onChange={() => {}}
              clearLabel={commonTexts.search.clear}
              placeholder="Поиск игрока"
              w="100%"
            />
          </StateDemo>
          <StateDemo label="Идёт поиск">
            <SearchInput value="Волков" onChange={() => {}} clearLabel={commonTexts.search.clear} loading w="100%" />
          </StateDemo>
          <StateDemo label="Отключён">
            <SearchInput
              value=""
              onChange={() => {}}
              clearLabel={commonTexts.search.clear}
              placeholder="Поиск игрока"
              disabled
              w="100%"
            />
          </StateDemo>
          <StateDemo label="Ошибка">
            <SearchInput
              value="ab"
              onChange={() => {}}
              clearLabel={commonTexts.search.clear}
              error="Минимум 3 символа"
              w="100%"
            />
          </StateDemo>
        </SimpleGrid>
      </SimpleGrid>

      <KitSubtitle>Выпадающий список</KitSubtitle>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
        <StateDemo label="Обычное (с поиском)">
          <AppSelect
            label="Команда"
            placeholder="Выберите команду"
            data={teamOptions}
            searchable
            nothingFoundMessage={commonTexts.select.nothingFound}
            w="100%"
          />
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
              options={matchStatusOptions.map((option) => ({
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
            <AppSegmented value={round} onChange={setRound} data={roundOptions} />
          </div>
          <Text size="sm" c="dimmed">
            Найдено матчей: {filteredMatches.length}
          </Text>
          <StateOverlay
            overlay={
              filteredMatches.length === 0 ? (
                <EmptyState
                  compact
                  icon="filter"
                  title="Нет матчей под эти фильтры"
                  action={
                    <AppButton variant="secondary" size="xs" onClick={resetFilters}>
                      Сбросить фильтры
                    </AppButton>
                  }
                />
              ) : undefined
            }
          >
            <Stack gap={6}>
              {matches.map((match, index) => {
                const shown = filteredMatches[index];
                const item = shown ?? match;
                return (
                  <Group
                    key={shown ? shown.id : `placeholder-${index}`}
                    gap="sm"
                    wrap="nowrap"
                    className={kit.reservedItem}
                    data-hidden={!shown || undefined}
                  >
                    <StatusBadge status={item.status} label={matchStatusLabels[item.status]} size="sm" />
                    <Text size="sm" truncate>
                      {getTeam(item.homeTeamId).name} — {getTeam(item.awayTeamId).name}
                    </Text>
                  </Group>
                );
              })}
            </Stack>
          </StateOverlay>
        </Stack>
      </Panel>
    </KitSection>
  );
}
