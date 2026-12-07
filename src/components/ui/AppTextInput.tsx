'use client';

import { Loader, TextInput, type TextInputProps } from '@mantine/core';
import classes from './ui.module.css';

export type AppTextInputProps = Omit<TextInputProps, 'classNames'> & {
  /** Показать индикатор загрузки справа (например, идёт поиск) */
  loading?: boolean;
  /** Только для UI Kit: показать состояние наведения/фокуса без мышки */
  forceState?: 'hover' | 'focus';
};

/**
 * Поле ввода проекта.
 * Ошибка: <AppTextInput label="Email" error="Неверный email" />
 */
export function AppTextInput({ loading, forceState, rightSection, ...props }: AppTextInputProps) {
  const forcedClass =
    forceState === 'hover' ? classes.forceInputHover : forceState === 'focus' ? classes.forceInputFocus : undefined;

  return (
    <TextInput
      rightSection={loading ? <Loader size="xs" /> : rightSection}
      aria-busy={loading || undefined}
      classNames={forcedClass ? { input: forcedClass } : undefined}
      {...props}
    />
  );
}
