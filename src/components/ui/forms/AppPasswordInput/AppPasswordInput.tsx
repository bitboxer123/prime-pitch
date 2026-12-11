'use client';

import { PasswordInput, type PasswordInputProps } from '@mantine/core';
import { useState } from 'react';

export type AppPasswordInputProps = PasswordInputProps & {
  /** Подписи кнопки-«глаза» для экранных читалок */
  showLabel: string;
  hideLabel: string;
};

export function AppPasswordInput({ showLabel, hideLabel, ...props }: AppPasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <PasswordInput
      visible={visible}
      onVisibilityChange={setVisible}
      visibilityToggleButtonProps={{ 'aria-label': visible ? hideLabel : showLabel }}
      {...props}
    />
  );
}
