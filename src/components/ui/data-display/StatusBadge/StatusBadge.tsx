'use client';

import { Badge, type BadgeProps } from '@mantine/core';
import type { ReactNode } from 'react';
import type { StatusKind } from '@/types';
import classes from './StatusBadge.module.css';

const statusStyles: Record<StatusKind, { color?: string; variant: BadgeProps['variant'] }> = {
  live: { color: 'hot', variant: 'light' },
  finished: { variant: 'default' },
  scheduled: { color: 'info', variant: 'light' },
  postponed: { color: 'warning', variant: 'light' },
  success: { color: 'success', variant: 'light' },
  warning: { color: 'warning', variant: 'light' },
  error: { color: 'danger', variant: 'light' },
  info: { color: 'info', variant: 'light' },
  soon: { variant: 'outline', color: 'gray' },
};

export type StatusBadgeProps = {
  status: StatusKind;
  label: ReactNode;
  size?: BadgeProps['size'];
};

export function StatusBadge({ status, label, size = 'md' }: StatusBadgeProps) {
  return (
    <Badge
      {...statusStyles[status]}
      size={size}
      leftSection={status === 'live' ? <span className={classes.liveDot} /> : undefined}
    >
      {label}
    </Badge>
  );
}
