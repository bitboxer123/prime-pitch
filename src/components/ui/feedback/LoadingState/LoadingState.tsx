'use client';

import { Loader, Stack, Text, type LoaderProps } from '@mantine/core';

export type LoadingStateProps = {
  label: string;
  type?: LoaderProps['type'];
  compact?: boolean;
};

export function LoadingState({ label, type = 'oval', compact }: LoadingStateProps) {
  return (
    <Stack align="center" gap="sm" py={compact ? 'md' : 'xl'} role="status" aria-live="polite">
      <Loader type={type} size={compact ? 'sm' : 'md'} />
      <Text size="sm" c="dimmed">
        {label}
      </Text>
    </Stack>
  );
}
