'use client';

import { Card, Group, Text, Title, type CardProps } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './Panel.module.css';

export type PanelProps = Omit<CardProps, 'title'> & {
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  interactive?: boolean;
  children?: ReactNode;
};

export function Panel({ title, subtitle, actions, interactive, className, children, ...props }: PanelProps) {
  return (
    <Card className={[className, interactive && classes.interactive].filter(Boolean).join(' ') || undefined} {...props}>
      {(title || actions) && (
        <Group justify="space-between" align="flex-start" gap="sm" mb="md" wrap="nowrap">
          <div>
            {title && <Title order={4}>{title}</Title>}
            {subtitle && (
              <Text size="sm" c="dimmed" mt={4}>
                {subtitle}
              </Text>
            )}
          </div>
          {actions}
        </Group>
      )}
      {children}
    </Card>
  );
}
