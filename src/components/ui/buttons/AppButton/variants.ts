import type { ButtonProps } from '@mantine/core';

export type AppButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent';

export const buttonVariantStyles: Record<
  AppButtonVariant,
  { variant: ButtonProps['variant']; color?: ButtonProps['color'] }
> = {
  primary: { variant: 'filled', color: 'brand' },
  secondary: { variant: 'default' },
  ghost: { variant: 'subtle', color: 'brand' },
  danger: { variant: 'filled', color: 'danger' },
  accent: { variant: 'filled', color: 'hot' },
};
