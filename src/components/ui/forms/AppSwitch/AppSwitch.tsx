'use client';

import { Switch, type SwitchProps } from '@mantine/core';

export type AppSwitchProps = SwitchProps;

export function AppSwitch(props: AppSwitchProps) {
  return <Switch size="md" {...props} />;
}
