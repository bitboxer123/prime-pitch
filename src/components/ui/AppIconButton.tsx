'use client';

import { ActionIcon, Tooltip, type ActionIconProps } from '@mantine/core';
import type { ComponentPropsWithoutRef } from 'react';
import { Icon, type IconName } from './Icon';

export type AppIconButtonProps = Omit<ActionIconProps, 'children' | 'variant' | 'color'> &
  Omit<ComponentPropsWithoutRef<'button'>, keyof ActionIconProps | 'color'> & {
    /** Какая иконка */
    icon: IconName;
    /** Что делает кнопка. Показывается в подсказке и читается экранными читалками */
    label: string;
    variant?: 'filled' | 'default' | 'subtle' | 'danger';
  };

const variants = {
  filled: { variant: 'filled', color: 'brand' },
  default: { variant: 'default', color: undefined },
  subtle: { variant: 'subtle', color: 'gray' },
  danger: { variant: 'light', color: 'danger' },
} as const;

const iconSizes = { xs: 14, sm: 16, md: 18, lg: 20, xl: 22 } as const;

/**
 * Кнопка-иконка с подсказкой при наведении.
 * Пример: <AppIconButton icon="edit" label="Редактировать" />
 */
export function AppIconButton({ icon, label, variant = 'default', size = 'lg', ...props }: AppIconButtonProps) {
  const iconSize = typeof size === 'string' && size in iconSizes ? iconSizes[size as keyof typeof iconSizes] : 18;

  return (
    <Tooltip label={label}>
      <ActionIcon {...variants[variant]} size={size} aria-label={label} {...props}>
        <Icon name={icon} size={iconSize} />
      </ActionIcon>
    </Tooltip>
  );
}
