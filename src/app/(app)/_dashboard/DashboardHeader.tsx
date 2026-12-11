'use client';

import { Group, Stack, Text, Title } from '@mantine/core';
import { AppButton, AppLinkButton, Icon } from '@/components/ui';
import type { DashboardTexts } from '@/data/texts';
import classes from './dashboard.module.css';

type DashboardHeaderProps = {
  texts: Pick<DashboardTexts, 'eyebrow' | 'title' | 'description' | 'refresh' | 'importData'>;
  /** Нет ссылки — кнопка импорта не показывается (например, у роли «Пользователь») */
  importHref?: string;
  loading: boolean;
  onRefresh: () => void;
};

export function DashboardHeader({ texts, importHref, loading, onRefresh }: DashboardHeaderProps) {
  return (
    <div className={classes.header}>
      <Stack gap={6}>
        <span className={classes.eyebrow}>{texts.eyebrow}</span>
        <Title order={1}>{texts.title}</Title>
        <Text c="dimmed" maw={560}>
          {texts.description}
        </Text>
      </Stack>
      <Group gap="sm">
        <AppButton
          variant="secondary"
          loading={loading}
          onClick={onRefresh}
          leftSection={<Icon name="refresh" size={16} />}
        >
          {texts.refresh}
        </AppButton>
        {importHref && (
          <AppLinkButton href={importHref} leftSection={<Icon name="upload" size={16} />}>
            {texts.importData}
          </AppLinkButton>
        )}
      </Group>
    </div>
  );
}
