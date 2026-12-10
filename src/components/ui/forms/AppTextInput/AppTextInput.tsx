'use client';

import { Loader, TextInput, type TextInputProps } from '@mantine/core';
import classes from './AppTextInput.module.css';

export type AppTextInputProps = Omit<TextInputProps, 'classNames'> & {
  loading?: boolean;
  /** Только для UI Kit: зафиксировать состояние наведения или фокуса */
  forceState?: 'hover' | 'focus';
};

const forcedClasses = { hover: classes.forceHover, focus: classes.forceFocus };

export function AppTextInput({ loading, forceState, rightSection, ...props }: AppTextInputProps) {
  return (
    <TextInput
      rightSection={loading ? <Loader size="xs" /> : rightSection}
      aria-busy={loading || undefined}
      classNames={forceState ? { input: forcedClasses[forceState] } : undefined}
      {...props}
    />
  );
}
