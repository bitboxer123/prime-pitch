'use client';

import { Group, Pagination, Text } from '@mantine/core';

export type AppPaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  /** Подпись слева, например «Показано 1–5 из 18» */
  summary?: string;
  previousLabel: string;
  nextLabel: string;
  disabled?: boolean;
};

export function AppPagination({
  page,
  totalPages,
  onChange,
  summary,
  previousLabel,
  nextLabel,
  disabled,
}: AppPaginationProps) {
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
          if (control === 'previous') return { 'aria-label': previousLabel };
          if (control === 'next') return { 'aria-label': nextLabel };
          return {};
        }}
      />
    </Group>
  );
}
