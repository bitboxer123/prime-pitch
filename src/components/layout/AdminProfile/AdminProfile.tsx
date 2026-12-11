'use client';

import Link from 'next/link';
import { Avatar, Badge, Group, Menu, Text, UnstyledButton } from '@mantine/core';
import { Icon } from '@/components/ui';
import type { ProfileMenuItem, ProfileUser } from '@/types';
import classes from './AdminProfile.module.css';

export type AdminProfileProps = {
  user: ProfileUser;
  items: ProfileMenuItem[];
  soonLabel: string;
  menuLabel: string;
  onNavigate?: () => void;
  onLogout?: () => void;
};

export function AdminProfile({ user, items, soonLabel, menuLabel, onNavigate, onLogout }: AdminProfileProps) {
  return (
    <Menu position="bottom-end" width={240} shadow="lg" withinPortal>
      <Menu.Target>
        <UnstyledButton className={classes.target} aria-label={menuLabel}>
          <Group gap="sm" wrap="nowrap">
            <Avatar radius="xl" color="brand" variant="filled" size={34}>
              {user.initials}
            </Avatar>
            <div className={classes.text}>
              <Text size="sm" fw={700} lh={1.2}>
                {user.name}
              </Text>
              <Text size="xs" c="dimmed" lh={1.2}>
                {user.roleLabel}
              </Text>
            </div>
            <Icon name="chevronDown" size={16} className={classes.chevron} />
          </Group>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown className={classes.dropdown}>
        <Menu.Label>{user.email}</Menu.Label>
        {items.map((item) => {
          const content = (
            <Group justify="space-between" wrap="nowrap" gap="xs">
              <span>{item.label}</span>
              {item.soon && (
                <Badge size="xs" variant="outline" color="gray" className={classes.soon}>
                  {soonLabel}
                </Badge>
              )}
            </Group>
          );
          const icon = <Icon name={item.icon} size={16} />;
          const color = item.danger ? 'danger' : undefined;

          if (item.action === 'logout') {
            return (
              <Menu.Item key={item.label} leftSection={icon} color={color} onClick={onLogout}>
                {content}
              </Menu.Item>
            );
          }

          if (item.href && !item.soon) {
            return (
              <Menu.Item
                key={item.label}
                component={Link}
                href={item.href}
                leftSection={icon}
                color={color}
                onClick={onNavigate}
              >
                {content}
              </Menu.Item>
            );
          }
          return (
            <Menu.Item key={item.label} leftSection={icon} color={color} disabled={item.soon}>
              {content}
            </Menu.Item>
          );
        })}
      </Menu.Dropdown>
    </Menu>
  );
}
