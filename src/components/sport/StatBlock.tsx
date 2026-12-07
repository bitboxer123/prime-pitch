'use client';

import { Card, Group, Skeleton, Text } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './sport.module.css';

export type StatBlockProps = {
  label: string;
  value: ReactNode;
  /** Единица измерения: %, тыс., ... */
  unit?: string;
  /** Изменение в процентах: >0 рост, <0 падение, 0 без изменений */
  delta?: number;
  /** Пояснение к изменению: "к прошлому туру" */
  hint?: string;
  /** Выделить значение акцентным цветом */
  accent?: boolean;
  loading?: boolean;
};

/** Блок статистики: подпись, большое число и изменение со стрелкой. */
export function StatBlock({ label, value, unit, delta, hint, accent, loading }: StatBlockProps) {
  if (loading) {
    return (
      <Card padding="md" aria-busy="true">
        <Skeleton height={10} width="60%" radius="sm" />
        <Skeleton height={28} width="45%" radius="sm" mt="sm" />
        <Skeleton height={10} width="70%" radius="sm" mt="sm" />
      </Card>
    );
  }

  const trend = delta === undefined ? undefined : delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
  const arrow = trend === 'up' ? '▲' : trend === 'down' ? '▼' : '•';

  return (
    <Card padding="md">
      <Text className={classes.statLabel}>{label}</Text>
      <Text className={classes.statValue} data-accent={accent || undefined} mt={6}>
        {value}
        {unit && <span className={classes.statUnit}>{unit}</span>}
      </Text>
      {trend && (
        <Group gap={6} mt={6} wrap="nowrap">
          <span className={classes.delta} data-trend={trend}>
            {arrow} {Math.abs(delta ?? 0)}%
          </span>
          {hint && (
            <Text size="xs" c="dimmed" truncate>
              {hint}
            </Text>
          )}
        </Group>
      )}
    </Card>
  );
}
