'use client';

import { Loader, Stack, Text, type LoaderProps } from '@mantine/core';

export type LoadingStateProps = {
  /** Текст под индикатором */
  label?: string;
  /** Вид индикатора: круг, точки или столбики */
  type?: LoaderProps['type'];
  compact?: boolean;
};

/**
 * Состояние загрузки для целого блока или страницы.
 * Для отдельных карточек лучше "скелет" (у карточки матча и таблицы он встроен).
 * Пример: <LoadingState label="Загружаем матчи…" />
 */
export function LoadingState({ label = 'Загрузка…', type = 'oval', compact }: LoadingStateProps) {
  return (
    <Stack align="center" gap="sm" py={compact ? 'md' : 'xl'} role="status" aria-live="polite">
      <Loader type={type} size={compact ? 'sm' : 'md'} />
      <Text size="sm" c="dimmed">
        {label}
      </Text>
    </Stack>
  );
}
