'use client';

import { Stack, Text } from '@mantine/core';
import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import classes from './ui.module.css';

export type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: IconName;
  /** Кнопка действия: "Сбросить фильтры", "Добавить матч" */
  action?: ReactNode;
  /** Компактный вариант — для таблиц и маленьких блоков */
  compact?: boolean;
};

/**
 * Пустое состояние: когда данных нет или поиск ничего не нашёл.
 * Пример: <EmptyState title="Матчи не найдены" description="Измените фильтры" />
 */
export function EmptyState({ title, description, icon = 'inbox', action, compact }: EmptyStateProps) {
  return (
    <Stack align="center" gap="xs" py={compact ? 'md' : 'xl'} className={classes.emptyState}>
      <span className={classes.emptyIcon} data-compact={compact || undefined}>
        <Icon name={icon} size={compact ? 20 : 26} />
      </span>
      <Text fw={700} size={compact ? 'sm' : 'md'}>
        {title}
      </Text>
      {description && (
        <Text size="sm" c="dimmed" maw={340}>
          {description}
        </Text>
      )}
      {action && <div className={classes.emptyAction}>{action}</div>}
    </Stack>
  );
}
