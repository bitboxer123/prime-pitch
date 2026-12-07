'use client';

import { Alert, type AlertProps } from '@mantine/core';
import classes from './ui.module.css';

export type AlertTone = 'success' | 'warning' | 'error' | 'info';

const toneMap: Record<AlertTone, { color: string; icon: string }> = {
  success: { color: 'success', icon: '✓' },
  warning: { color: 'warning', icon: '!' },
  error: { color: 'danger', icon: '✕' },
  info: { color: 'info', icon: 'i' },
};

export type AppAlertProps = Omit<AlertProps, 'color' | 'icon'> & {
  /** Тип уведомления */
  tone?: AlertTone;
};

/**
 * Уведомление: успех, предупреждение, ошибка или информация.
 * Пример: <AppAlert tone="error" title="Ошибка">Не удалось загрузить матчи</AppAlert>
 */
export function AppAlert({ tone = 'info', ...props }: AppAlertProps) {
  const config = toneMap[tone];

  return <Alert color={config.color} icon={<span className={classes.alertIcon}>{config.icon}</span>} {...props} />;
}
