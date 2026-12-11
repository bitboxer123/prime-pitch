'use client';

import { Card, Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import { Icon, type IconName } from '@/components/ui';
import classes from './AuthResult.module.css';

export type AuthResultTone = 'success' | 'info' | 'error' | 'loading';

const toneIcons: Record<Exclude<AuthResultTone, 'loading'>, IconName> = {
  success: 'check',
  info: 'inbox',
  error: 'alert',
};

export type AuthResultProps = {
  tone: AuthResultTone;
  title: string;
  description?: ReactNode;
  icon?: IconName;
  /** Кнопки и ссылки под текстом */
  children?: ReactNode;
};

export function AuthResult({ tone, title, description, icon, children }: AuthResultProps) {
  return (
    <Card className={classes.card} padding="xl">
      <Stack align="center" gap="md" className={classes.content}>
        <span className={classes.icon} data-tone={tone} aria-hidden>
          {tone === 'loading' ? (
            <span className={classes.spinner} />
          ) : (
            <Icon name={icon ?? toneIcons[tone]} size={28} />
          )}
        </span>
        <Title order={2} className={classes.title}>
          {title}
        </Title>
        {description && (
          <Text size="sm" c="dimmed" maw={360}>
            {description}
          </Text>
        )}
        {children && (
          <Stack gap="sm" w="100%" mt="xs">
            {children}
          </Stack>
        )}
      </Stack>
    </Card>
  );
}
