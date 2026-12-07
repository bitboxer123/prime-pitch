'use client';

import { Badge, type BadgeProps } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './ui.module.css';

export type StatusKind = 'live' | 'finished' | 'scheduled' | 'postponed' | 'success' | 'warning' | 'error' | 'info';

const statusMap: Record<StatusKind, { label: string; color?: string; variant: BadgeProps['variant'] }> = {
  live: { label: 'Live', color: 'hot', variant: 'light' },
  finished: { label: 'Завершён', variant: 'default' },
  scheduled: { label: 'Скоро', color: 'info', variant: 'light' },
  postponed: { label: 'Перенесён', color: 'warning', variant: 'light' },
  success: { label: 'Успех', color: 'success', variant: 'light' },
  warning: { label: 'Внимание', color: 'warning', variant: 'light' },
  error: { label: 'Ошибка', color: 'danger', variant: 'light' },
  info: { label: 'Инфо', color: 'info', variant: 'light' },
};

export type StatusBadgeProps = {
  status: StatusKind;
  /** Свой текст вместо стандартного */
  children?: ReactNode;
  size?: BadgeProps['size'];
};

/**
 * Бейдж статуса: матча (live / завершён / скоро) или действия (успех / ошибка).
 * Пример: <StatusBadge status="live">67'</StatusBadge>
 */
export function StatusBadge({ status, children, size = 'md' }: StatusBadgeProps) {
  const config = statusMap[status];

  return (
    <Badge
      color={config.color}
      variant={config.variant}
      size={size}
      leftSection={status === 'live' ? <span className={classes.liveDot} /> : undefined}
    >
      {children ?? config.label}
    </Badge>
  );
}
