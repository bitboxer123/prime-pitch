'use client';

import { Skeleton, Table, type MantineBreakpoint } from '@mantine/core';
import type { ReactNode } from 'react';
import { AppAlert } from './AppAlert';
import { AppPagination, type AppPaginationProps } from './AppPagination';
import { EmptyState } from './EmptyState';

export type DataTableColumn<T> = {
  key: string;
  title: ReactNode;
  /** Что показать в ячейке для строки */
  render: (row: T) => ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: number | string;
  /** Показывать колонку только начиная с этой ширины экрана */
  visibleFrom?: MantineBreakpoint;
};

export type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  loading?: boolean;
  /** Текст ошибки загрузки */
  error?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  /** Пагинация под таблицей */
  pagination?: AppPaginationProps;
  /** Минимальная ширина: на узком экране таблица прокручивается вбок */
  minWidth?: number;
};

/**
 * Универсальная таблица для сайта и админки:
 * колонки задаются списком, есть загрузка, ошибка, пустое состояние и пагинация.
 */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  loading,
  error,
  emptyTitle = 'Здесь пока пусто',
  emptyDescription,
  emptyAction,
  pagination,
  minWidth = 520,
}: DataTableProps<T>) {
  if (error) {
    return (
      <AppAlert tone="error" title="Не удалось загрузить данные">
        {error}
      </AppAlert>
    );
  }

  return (
    <div>
      <Table.ScrollContainer minWidth={minWidth}>
        <Table highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              {columns.map((column) => (
                <Table.Th key={column.key} w={column.width} ta={column.align} visibleFrom={column.visibleFrom}>
                  {column.title}
                </Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {loading &&
              Array.from({ length: 5 }).map((_, index) => (
                <Table.Tr key={index}>
                  <Table.Td colSpan={columns.length}>
                    <Skeleton height={20} radius="sm" />
                  </Table.Td>
                </Table.Tr>
              ))}

            {!loading && rows.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={columns.length}>
                  <EmptyState compact title={emptyTitle} description={emptyDescription} action={emptyAction} />
                </Table.Td>
              </Table.Tr>
            )}

            {!loading &&
              rows.map((row) => (
                <Table.Tr key={getRowKey(row)}>
                  {columns.map((column) => (
                    <Table.Td key={column.key} ta={column.align} visibleFrom={column.visibleFrom} className="tabular">
                      {column.render(row)}
                    </Table.Td>
                  ))}
                </Table.Tr>
              ))}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>

      {pagination && pagination.totalPages > 1 && (
        <div style={{ marginTop: 'var(--mantine-spacing-md)' }}>
          <AppPagination {...pagination} disabled={pagination.disabled || loading} />
        </div>
      )}
    </div>
  );
}
