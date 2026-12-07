'use client';

/** UI Kit · 1. Кнопки и иконки */
import { Group, SimpleGrid, Text } from '@mantine/core';
import { AppButton, AppIconButton, Icon, iconNames, type AppButtonVariant } from '@/components/ui';
import { KitSection, KitSubtitle, StateDemo } from '@/components/kit/KitSection';
import kit from '@/components/kit/kit.module.css';

const buttonVariants: { variant: AppButtonVariant; label: string }[] = [
  { variant: 'primary', label: 'Основная' },
  { variant: 'secondary', label: 'Вторичная' },
  { variant: 'ghost', label: 'Тихая' },
  { variant: 'danger', label: 'Опасная' },
  { variant: 'accent', label: 'Акцентная' },
];

export function ButtonsSection() {
  return (
    <KitSection
      id="buttons"
      title="1. Кнопки и иконки"
      description="5 видов кнопок × все состояния. Наведение и нажатие здесь «заморожены» для наглядности; живые кнопки ниже реагируют на мышку."
    >
      <div className={kit.buttonGrid}>
        <div className={kit.buttonRow}>
          <span />
          {['Обычное', 'Наведение', 'Нажатие', 'Отключено', 'Загрузка'].map((label) => (
            <span key={label} className={kit.rowLabel}>
              {label}
            </span>
          ))}
        </div>
        {buttonVariants.map(({ variant, label }) => (
          <div key={variant} className={kit.buttonRow}>
            <span className={kit.rowLabel}>{label}</span>
            <AppButton variant={variant}>Кнопка</AppButton>
            <AppButton variant={variant} forceState="hover">
              Кнопка
            </AppButton>
            <AppButton variant={variant} forceState="active">
              Кнопка
            </AppButton>
            <AppButton variant={variant} disabled>
              Кнопка
            </AppButton>
            <AppButton variant={variant} loading>
              Кнопка
            </AppButton>
          </div>
        ))}
      </div>

      <KitSubtitle>Размеры</KitSubtitle>
      <Group gap="md" align="center">
        {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
          <AppButton key={size} size={size}>
            Размер {size}
          </AppButton>
        ))}
      </Group>

      <KitSubtitle>Кнопки с иконками (живые)</KitSubtitle>
      <Group gap="md">
        <AppButton leftSection={<Icon name="eye" size={16} />}>Смотреть матч</AppButton>
        <AppButton variant="secondary" leftSection={<Icon name="plus" size={16} />}>
          Добавить матч
        </AppButton>
        <AppButton variant="ghost" rightSection={<Icon name="chevronRight" size={16} />}>
          Подробнее
        </AppButton>
        <AppButton variant="accent" leftSection={<Icon name="ball" size={16} />}>
          Live-центр
        </AppButton>
        <AppButton variant="danger" leftSection={<Icon name="trash" size={16} />}>
          Удалить
        </AppButton>
      </Group>

      <KitSubtitle>Кнопки-иконки (наведите — появится подсказка)</KitSubtitle>
      <Group gap="xl" align="flex-start">
        <StateDemo label="Обычная">
          <AppIconButton icon="edit" label="Редактировать" />
        </StateDemo>
        <StateDemo label="Основная">
          <AppIconButton icon="plus" label="Добавить" variant="filled" />
        </StateDemo>
        <StateDemo label="Тихая">
          <AppIconButton icon="settings" label="Настройки" variant="subtle" />
        </StateDemo>
        <StateDemo label="Опасная">
          <AppIconButton icon="trash" label="Удалить" variant="danger" />
        </StateDemo>
        <StateDemo label="Отключена">
          <AppIconButton icon="edit" label="Редактировать" disabled />
        </StateDemo>
        <StateDemo label="Загрузка">
          <AppIconButton icon="refresh" label="Обновить" loading />
        </StateDemo>
      </Group>

      <KitSubtitle>Набор иконок</KitSubtitle>
      <SimpleGrid cols={{ base: 3, xs: 4, sm: 6, lg: 8 }} spacing="sm">
        {iconNames.map((name) => (
          <div key={name} className={kit.iconCell}>
            <Icon name={name} size={22} />
            <Text size="xs" c="dimmed" ff="monospace">
              {name}
            </Text>
          </div>
        ))}
      </SimpleGrid>
    </KitSection>
  );
}
