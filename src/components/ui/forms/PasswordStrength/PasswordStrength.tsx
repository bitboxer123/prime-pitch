'use client';

import { Group, Progress, Stack, Text } from '@mantine/core';
import { Icon } from '../../buttons';
import classes from './PasswordStrength.module.css';

export type PasswordRule = { label: string; met: boolean };

export type PasswordStrengthProps = {
  /** Надёжность от 0 до 4 */
  score: number;
  label: string;
  levelLabel: string;
  rules: PasswordRule[];
};

const colors = ['danger', 'danger', 'warning', 'info', 'success'];

export function PasswordStrength({ score, label, levelLabel, rules }: PasswordStrengthProps) {
  return (
    <Stack gap={6}>
      <Group justify="space-between" gap="xs">
        <Text size="xs" c="dimmed">
          {label}
        </Text>
        <Text size="xs" fw={700} c={colors[score]}>
          {levelLabel}
        </Text>
      </Group>
      <Progress value={(score / 4) * 100} color={colors[score]} size="sm" radius="xl" aria-hidden />
      <div className={classes.rules}>
        {rules.map((rule) => (
          <span key={rule.label} className={classes.rule} data-met={rule.met || undefined}>
            <Icon name={rule.met ? 'check' : 'close'} size={12} stroke={2.4} />
            {rule.label}
          </span>
        ))}
      </div>
    </Stack>
  );
}
