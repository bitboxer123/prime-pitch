'use client';

import { Tabs } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './AppTabs.module.css';

export type AppTabItem = {
  value: string;
  label: ReactNode;
  count?: number;
  disabled?: boolean;
  content: ReactNode;
};

export type AppTabsProps = {
  items: AppTabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'underline' | 'pills';
};

export function AppTabs({ items, value, defaultValue, onChange, variant = 'underline' }: AppTabsProps) {
  return (
    <Tabs
      value={value}
      defaultValue={defaultValue ?? items[0]?.value}
      onChange={(next) => {
        if (next) onChange?.(next);
      }}
      variant={variant === 'pills' ? 'pills' : 'default'}
      keepMounted={false}
    >
      <Tabs.List mb="md">
        {items.map((item) => (
          <Tabs.Tab
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            rightSection={item.count !== undefined ? <span className={classes.count}>{item.count}</span> : undefined}
          >
            {item.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {items.map((item) => (
        <Tabs.Panel key={item.value} value={item.value}>
          {item.content}
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
