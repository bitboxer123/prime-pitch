'use client';

import { Skeleton, Table, type MantineBreakpoint } from '@mantine/core';
import type { ReactNode } from 'react';
import { AppAlert, EmptyState } from '../../feedback';
import { AppPagination, type AppPaginationProps } from '../../navigation';
import classes from './DataTable.module.css';

export type DataTableColumn<T> = {
  key: string;
  title: ReactNode;
  render: (row: T) => ReactNode;
  align?: 'left' | 'center' | 'right';
  width?: number | string;
  visibleFrom?: MantineBreakpoint;
};

export type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  loading?: boolean;
  error?: string;
  errorTitle: string;
  emptyTitle: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  pagination?: AppPaginationProps;
  minWidth?: number;
  /** Сколько строк всегда держит таблица — её высота не меняется */
  pageSize?: number;
  /** Высота одной строки в пикселях */
  rowHeight?: number;
};

const HEADER_HEIGHT = 40;

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  loading = false,
  error,
  errorTitle,
  emptyTitle,
  emptyDescription,
  emptyAction,
  pagination,
  minWidth = 520,
  pageSize = 5,
  rowHeight = 48,
}: DataTableProps<T>) {
  const isEmpty = !loading && !error && rows.length === 0;
  const visibleRows = loading || error ? [] : rows.slice(0, pageSize);
  const fillerCount = loading ? 0 : pageSize - visibleRows.length;

  let overlay: ReactNode = null;
  if (error) {
    overlay = (
      <AppAlert tone="error" title={errorTitle} className={classes.alert}>
        {error}
      </AppAlert>
    );
  } else if (isEmpty) {
    overlay = <EmptyState compact title={emptyTitle} description={emptyDescription} action={emptyAction} />;
  }

  return (
    <div>
      <Table.ScrollContainer minWidth={minWidth}>
        <div className={classes.wrapper}>
          <Table highlightOnHover={!overlay}>
            <Table.Thead>
              <Table.Tr style={{ height: HEADER_HEIGHT }}>
                {columns.map((column) => (
                  <Table.Th key={column.key} w={column.width} ta={column.align} visibleFrom={column.visibleFrom}>
                    {column.title}
                  </Table.Th>
                ))}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {loading &&
                Array.from({ length: pageSize }).map((_, index) => (
                  <Table.Tr key={`skeleton-${index}`} style={{ height: rowHeight }}>
                    {columns.map((column) => (
                      <Table.Td key={column.key} visibleFrom={column.visibleFrom}>
                        <Skeleton height={14} radius="sm" />
                      </Table.Td>
                    ))}
                  </Table.Tr>
                ))}

              {visibleRows.map((row) => (
                <Table.Tr key={getRowKey(row)} style={{ height: rowHeight }}>
                  {columns.map((column) => (
                    <Table.Td key={column.key} ta={column.align} visibleFrom={column.visibleFrom} className="tabular">
                      {column.render(row)}
                    </Table.Td>
                  ))}
                </Table.Tr>
              ))}

              {Array.from({ length: fillerCount }).map((_, index) => (
                <Table.Tr key={`filler-${index}`} className={classes.filler} style={{ height: rowHeight }} aria-hidden>
                  <Table.Td colSpan={columns.length} />
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>

          {overlay && (
            <div className={classes.overlay} style={{ top: HEADER_HEIGHT }}>
              {overlay}
            </div>
          )}
        </div>
      </Table.ScrollContainer>

      {pagination && (
        <div className={classes.pagination}>
          <AppPagination {...pagination} disabled={pagination.disabled || loading || Boolean(overlay)} />
        </div>
      )}
    </div>
  );
}
