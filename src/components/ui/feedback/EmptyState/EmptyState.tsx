'use client';

import { Stack, Text } from '@mantine/core';
import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../buttons';
import classes from './EmptyState.module.css';

export type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: IconName;
  action?: ReactNode;
  compact?: boolean;
};

export function EmptyState({ title, description, icon = 'inbox', action, compact }: EmptyStateProps) {
  return (
    <Stack align="center" gap="xs" py={compact ? 'md' : 'xl'} className={classes.root}>
      <span className={classes.icon} data-compact={compact || undefined}>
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
      {action && <div className={classes.action}>{action}</div>}
    </Stack>
  );
}
