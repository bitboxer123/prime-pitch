'use client';

import { Group, Pagination, Text } from '@mantine/core';

export type AppPaginationProps = {
  /** Текущая страница (с 1) */
  page: number;
  /** Сколько всего страниц */
  totalPages: number;
  onChange: (page: number) => void;
  /** Подпись слева: "Показано 1–5 из 18" */
  summary?: string;
  disabled?: boolean;
};

/**
 * Пагинация: переключение страниц списка или таблицы.
 * Пример: <AppPagination page={page} totalPages={4} onChange={setPage} />
 */
export function AppPagination({ page, totalPages, onChange, summary, disabled }: AppPaginationProps) {
  return (
    <Group justify="space-between" gap="sm" wrap="wrap">
      {summary ? (
        <Text size="sm" c="dimmed" className="tabular">
          {summary}
        </Text>
      ) : (
        <span />
      )}
      <Pagination
        value={page}
        total={totalPages}
        onChange={onChange}
        disabled={disabled}
        siblings={1}
        size="sm"
        getControlProps={(control) => {
          if (control === 'previous') return { 'aria-label': 'Предыдущая страница' };
          if (control === 'next') return { 'aria-label': 'Следующая страница' };
          return {};
        }}
      />
    </Group>
  );
}
