'use client';

import { Button, type ButtonProps } from '@mantine/core';
import type { ComponentPropsWithoutRef } from 'react';
import classes from './ui.module.css';

export type AppButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent';

export type AppButtonProps = Omit<ButtonProps, 'variant' | 'color'> &
  Omit<ComponentPropsWithoutRef<'button'>, keyof ButtonProps | 'color'> & {
    /** Вид кнопки */
    variant?: AppButtonVariant;
    /** Только для UI Kit: показать состояние наведения/нажатия без мышки */
    forceState?: 'hover' | 'active';
  };

// Наши 5 видов кнопок -> настройки Mantine
const variants: Record<AppButtonVariant, { variant: ButtonProps['variant']; color?: ButtonProps['color'] }> = {
  primary: { variant: 'filled', color: 'brand' }, // главное действие
  secondary: { variant: 'default' }, // второстепенное действие
  ghost: { variant: 'subtle', color: 'brand' }, // тихая кнопка-ссылка
  danger: { variant: 'filled', color: 'danger' }, // удалить, отменить
  accent: { variant: 'filled', color: 'hot' }, // акцентная, неоновый розовый (live, "смотреть")
};

/**
 * Кнопка проекта.
 * Пример: <AppButton variant="primary" loading>Сохранить</AppButton>
 */
export function AppButton({ variant = 'primary', forceState, className, ...props }: AppButtonProps) {
  const forcedClass =
    forceState === 'hover' ? classes.forceHover : forceState === 'active' ? classes.forceActive : undefined;

  return (
    <Button
      {...variants[variant]}
      className={[className, forcedClass].filter(Boolean).join(' ') || undefined}
      {...props}
    />
  );
}
