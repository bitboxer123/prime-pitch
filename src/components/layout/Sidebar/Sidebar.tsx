'use client';

import Link from 'next/link';
import { Badge, Stack, Text } from '@mantine/core';
import { Icon } from '@/components/ui';
import type { NavGroup } from '@/types';
import classes from './Sidebar.module.css';

export type SidebarProps = {
  groups: NavGroup[];
  isActive: (href: string) => boolean;
  soonLabel: string;
  navigationLabel: string;
  footer?: string;
  onNavigate?: () => void;
};

export function Sidebar({ groups, isActive, soonLabel, navigationLabel, footer, onNavigate }: SidebarProps) {
  return (
    <nav aria-label={navigationLabel} className={classes.root}>
      <Stack gap="lg">
        {groups.map((group, index) => (
          <div key={group.title ?? index}>
            {group.title && <Text className={classes.groupTitle}>{group.title}</Text>}
            <Stack gap={2}>
              {group.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={classes.link}
                    data-active={active || undefined}
                    aria-current={active ? 'page' : undefined}
                    onClick={onNavigate}
                  >
                    <Icon name={item.icon} size={18} />
                    <span className={classes.label}>{item.label}</span>
                    {item.soon && (
                      <Badge size="xs" variant="outline" color="gray" className={classes.soon}>
                        {soonLabel}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </Stack>
          </div>
        ))}
      </Stack>
      {footer && <Text className={classes.footer}>{footer}</Text>}
    </nav>
  );
}
