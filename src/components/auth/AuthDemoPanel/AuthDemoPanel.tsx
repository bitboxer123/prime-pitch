'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Group, Stack, Text } from '@mantine/core';
import { AppButton, AppSwitch, Icon, Panel } from '@/components/ui';
import classes from './AuthDemoPanel.module.css';

export type AuthDemoPanelProps = {
  texts: {
    title: string;
    hint: string;
    serverDown: string;
    openRegistration: string;
    accountsTitle: string;
    linksTitle: string;
    open: string;
    close: string;
  };
  serverDown: boolean;
  openRegistration: boolean;
  onChange: (patch: { serverDown?: boolean; openRegistration?: boolean }) => void;
  accounts: { label: string; email: string; password: string }[];
  links: { label: string; href: string }[];
  note?: string;
};

export function AuthDemoPanel({
  texts,
  serverDown,
  openRegistration,
  onChange,
  accounts,
  links,
  note,
}: AuthDemoPanelProps) {
  const [opened, setOpened] = useState(false);

  if (!opened) {
    return (
      <div className={classes.dock}>
        <AppButton
          variant="secondary"
          size="xs"
          onClick={() => setOpened(true)}
          leftSection={<Icon name="settings" size={14} />}
        >
          {texts.open}
        </AppButton>
      </div>
    );
  }

  return (
    <div className={classes.dock}>
      <Panel
        padding="md"
        className={classes.panel}
        title={texts.title}
        subtitle={texts.hint}
        actions={
          <AppButton variant="ghost" size="xs" onClick={() => setOpened(false)}>
            {texts.close}
          </AppButton>
        }
      >
        <Stack gap="md">
          <Stack gap="xs">
            <AppSwitch
              size="sm"
              label={texts.serverDown}
              checked={serverDown}
              onChange={(event) => onChange({ serverDown: event.currentTarget.checked })}
            />
            <AppSwitch
              size="sm"
              label={texts.openRegistration}
              checked={openRegistration}
              onChange={(event) => onChange({ openRegistration: event.currentTarget.checked })}
            />
          </Stack>

          <div>
            <Text size="xs" fw={700} c="dimmed" mb={6}>
              {texts.accountsTitle}
            </Text>
            <Stack gap={4}>
              {accounts.map((account) => (
                <Group key={account.email} justify="space-between" gap="xs" wrap="nowrap" className={classes.row}>
                  <Text size="xs" fw={600} truncate>
                    {account.label}
                  </Text>
                  <Text size="xs" ff="monospace" c="dimmed" truncate>
                    {account.email} / {account.password}
                  </Text>
                </Group>
              ))}
            </Stack>
          </div>

          <div>
            <Text size="xs" fw={700} c="dimmed" mb={6}>
              {texts.linksTitle}
            </Text>
            <div className={classes.links}>
              {links.map((link) => (
                <Link key={link.href} href={link.href} className={classes.link}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {note && (
            <Text size="xs" c="dimmed">
              {note}
            </Text>
          )}
        </Stack>
      </Panel>
    </div>
  );
}
