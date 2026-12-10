'use client';

import { Card, Group, Skeleton, Text } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './StatBlock.module.css';

export type StatBlockProps = {
  label: string;
  value: ReactNode;
  unit?: string;
  /** Изменение в процентах: больше нуля — рост, меньше — падение */
  delta?: number;
  hint?: string;
  icon?: ReactNode;
  accent?: boolean;
  loading?: boolean;
};

const arrows = { up: '▲', down: '▼', flat: '•' } as const;

export function StatBlock({ label, value, unit, delta, hint, icon, accent, loading = false }: StatBlockProps) {
  const trend = delta === undefined ? undefined : delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';

  return (
    <Card padding="md" aria-busy={loading || undefined}>
      <Group justify="space-between" wrap="nowrap" gap="xs">
        <Skeleton visible={loading} w="70%" radius="sm">
          <Text className={classes.label}>{label}</Text>
        </Skeleton>
        {icon && (
          <Skeleton visible={loading} w="auto" radius="md">
            <span className={classes.icon}>{icon}</span>
          </Skeleton>
        )}
      </Group>

      <Skeleton visible={loading} w="45%" radius="sm" mt={6}>
        <Text className={classes.value} data-accent={accent || undefined}>
          {value}
          {unit && <span className={classes.unit}>{unit}</span>}
        </Text>
      </Skeleton>

      {(trend || hint) && (
        <Skeleton visible={loading} w="80%" radius="sm" mt={6}>
          <Group gap={6} wrap="nowrap">
            {trend && (
              <span className={classes.delta} data-trend={trend}>
                {arrows[trend]} {Math.abs(delta ?? 0)}%
              </span>
            )}
            {hint && (
              <Text size="xs" c="dimmed" truncate>
                {hint}
              </Text>
            )}
          </Group>
        </Skeleton>
      )}
    </Card>
  );
}
