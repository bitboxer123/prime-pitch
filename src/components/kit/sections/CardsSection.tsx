'use client';

/** UI Kit · 4. Карточки и бейджи статусов */
import { Group, SimpleGrid, Text } from '@mantine/core';
import { AppButton, Icon, Panel, StatusBadge, type StatusKind } from '@/components/ui';
import { StatBlock } from '@/components/sport';
import { KitSection, KitSubtitle } from '@/components/kit/KitSection';

const statusKinds: StatusKind[] = ['live', 'finished', 'scheduled', 'postponed', 'success', 'warning', 'error', 'info'];

export function CardsSection() {
  return (
    <KitSection
      id="cards"
      title="4. Карточки и бейджи статусов"
      description="Панель — базовая карточка для любых блоков сайта и админки. Бейджи показывают статус матча или результат действия. Спортивные карточки (матч, статистика) — в разделе «Спортивные компоненты»."
    >
      <KitSubtitle>Карточки</KitSubtitle>
      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
        <Panel title="Обычная" subtitle="С заголовком и подзаголовком">
          <Text size="sm" c="dimmed">
            Сюда кладётся любое содержимое.
          </Text>
        </Panel>
        <Panel
          title="С действием"
          actions={
            <AppButton variant="ghost" size="xs" rightSection={<Icon name="chevronRight" size={14} />}>
              Все
            </AppButton>
          }
        >
          <Text size="sm" c="dimmed">
            Кнопка справа от заголовка.
          </Text>
        </Panel>
        <Panel title="Интерактивная" subtitle="Наведите мышку" interactive>
          <Text size="sm" c="dimmed">
            Поднимается при наведении — для кликабельных блоков.
          </Text>
        </Panel>
      </SimpleGrid>
      <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} spacing="md" mt="lg">
        <StatBlock label="Карточка-цифра" value="12" delta={12} hint="к прошлому туру" accent />
        <StatBlock label="Карточка: загрузка" value="" loading />
      </SimpleGrid>

      <KitSubtitle>Бейджи статусов</KitSubtitle>
      <Group gap="sm">
        {statusKinds.map((kind) => (
          <StatusBadge key={kind} status={kind} />
        ))}
      </Group>
      <KitSubtitle>Размеры бейджей</KitSubtitle>
      <Group gap="sm" align="center">
        {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
          <StatusBadge key={size} status="live" size={size}>
            Live · {size}
          </StatusBadge>
        ))}
      </Group>
    </KitSection>
  );
}
