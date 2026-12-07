'use client';

import { Switch, type SwitchProps } from '@mantine/core';

export type AppSwitchProps = SwitchProps;

/**
 * Переключатель "вкл / выкл" для настроек.
 * Пример: <AppSwitch label="Уведомления о голах" checked={on} onChange={(e) => setOn(e.currentTarget.checked)} />
 */
export function AppSwitch(props: AppSwitchProps) {
  return <Switch size="md" {...props} />;
}
