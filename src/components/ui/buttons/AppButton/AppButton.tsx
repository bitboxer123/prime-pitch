'use client';

import { Button, type ButtonProps } from '@mantine/core';
import type { ComponentPropsWithoutRef } from 'react';
import classes from './AppButton.module.css';
import { buttonVariantStyles, type AppButtonVariant } from './variants';

export type AppButtonProps = Omit<ButtonProps, 'variant' | 'color'> &
  Omit<ComponentPropsWithoutRef<'button'>, keyof ButtonProps | 'color'> & {
    variant?: AppButtonVariant;
    /** Только для UI Kit: зафиксировать состояние наведения или нажатия */
    forceState?: 'hover' | 'active';
  };

const forcedClasses = { hover: classes.forceHover, active: classes.forceActive };

export function AppButton({ variant = 'primary', forceState, className, ...props }: AppButtonProps) {
  const forcedClass = forceState ? forcedClasses[forceState] : undefined;

  return (
    <Button
      {...buttonVariantStyles[variant]}
      className={[className, forcedClass].filter(Boolean).join(' ') || undefined}
      {...props}
    />
  );
}
