'use client';

import { Card, Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './AuthCard.module.css';

export type AuthCardProps = {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  /** Ссылки под формой: «Нет аккаунта?», «Вернуться ко входу» */
  footer?: ReactNode;
};

export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <Card className={classes.card} padding="xl">
      <Stack gap={6} mb="lg">
        <Title order={2} className={classes.title}>
          {title}
        </Title>
        {description && (
          <Text size="sm" c="dimmed">
            {description}
          </Text>
        )}
      </Stack>
      {children}
      {footer && <div className={classes.footer}>{footer}</div>}
    </Card>
  );
}
