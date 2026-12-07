'use client';

/** UI Kit · 3. Вкладки, переключатели и чекбоксы */
import { useState } from 'react';
import { SimpleGrid, Stack, Text } from '@mantine/core';
import { AppCheckbox, AppCheckboxGroup, AppSwitch, AppTabs, Panel } from '@/components/ui';
import { KitSection, KitSubtitle, StateDemo } from '@/components/kit/KitSection';

const tournaments = [
  { value: 'league', label: 'Лига Север' },
  { value: 'cup', label: 'Кубок страны' },
  { value: 'friendly', label: 'Товарищеские матчи' },
  { value: 'youth', label: 'Молодёжная лига (скоро)', disabled: true },
];

export function TogglesSection() {
  const [goalAlerts, setGoalAlerts] = useState(true);
  const [selected, setSelected] = useState<string[]>(['league']);

  // "Выбрать все": отмечен, если выбраны все доступные; "частично", если выбрана часть
  const available = tournaments.filter((item) => !item.disabled).map((item) => item.value);
  const allChecked = available.every((value) => selected.includes(value));
  const someChecked = selected.length > 0 && !allChecked;

  return (
    <KitSection
      id="toggles"
      title="3. Вкладки, переключатели и чекбоксы"
      description="Вкладки переключают содержимое блока, переключатель включает настройку, чекбоксы выбирают пункты из списка."
    >
      <KitSubtitle>Вкладки</KitSubtitle>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
        <StateDemo label="С линией снизу · третья отключена">
          <AppTabs
            items={[
              { value: 'live', label: 'Live', count: 2, content: <Text size="sm">Сейчас идут 2 матча.</Text> },
              { value: 'results', label: 'Результаты', count: 2, content: <Text size="sm">Завершено 2 матча.</Text> },
              { value: 'archive', label: 'Архив', disabled: true, content: null },
            ]}
          />
        </StateDemo>
        <StateDemo label="«Таблетки»">
          <AppTabs
            variant="pills"
            items={[
              { value: 'overview', label: 'Обзор', content: <Text size="sm">Обзор матча.</Text> },
              { value: 'lineups', label: 'Составы', content: <Text size="sm">Стартовые составы.</Text> },
              { value: 'stats', label: 'Статистика', content: <Text size="sm">Статистика матча.</Text> },
            ]}
          />
        </StateDemo>
      </SimpleGrid>

      <KitSubtitle>Переключатели</KitSubtitle>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg">
        <StateDemo label="Выключен">
          <AppSwitch label="Тёмная карта поля" defaultChecked={false} />
        </StateDemo>
        <StateDemo label="Включён (живой)">
          <AppSwitch
            label="Уведомления о голах"
            checked={goalAlerts}
            onChange={(event) => setGoalAlerts(event.currentTarget.checked)}
          />
        </StateDemo>
        <StateDemo label="Отключён">
          <AppSwitch label="Автообновление" disabled />
        </StateDemo>
        <StateDemo label="С пояснением">
          <AppSwitch label="Показывать xG" description="Ожидаемые голы в карточке матча" defaultChecked />
        </StateDemo>
      </SimpleGrid>

      <KitSubtitle>Чекбоксы</KitSubtitle>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
        <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="lg">
          <StateDemo label="Не отмечен">
            <AppCheckbox label="Только live-матчи" />
          </StateDemo>
          <StateDemo label="Отмечен">
            <AppCheckbox label="Только live-матчи" defaultChecked />
          </StateDemo>
          <StateDemo label="Частично">
            <AppCheckbox label="Все турниры" indeterminate readOnly />
          </StateDemo>
          <StateDemo label="Отключён">
            <AppCheckbox label="Архив сезонов" disabled />
          </StateDemo>
          <StateDemo label="Ошибка">
            <AppCheckbox label="Согласен с правилами" error="Нужно согласие" />
          </StateDemo>
        </SimpleGrid>

        <Panel title="Группа чекбоксов (живая)">
          <Stack gap="xs">
            <AppCheckbox
              label="Выбрать все"
              checked={allChecked}
              indeterminate={someChecked}
              onChange={() => setSelected(allChecked ? [] : available)}
            />
            <AppCheckboxGroup
              options={tournaments}
              value={selected}
              onChange={setSelected}
              error={selected.length === 0 ? 'Выберите хотя бы один турнир' : undefined}
            />
          </Stack>
        </Panel>
      </SimpleGrid>
    </KitSection>
  );
}
