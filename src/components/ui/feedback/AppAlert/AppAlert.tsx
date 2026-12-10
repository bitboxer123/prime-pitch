'use client';

import { Alert, type AlertProps } from '@mantine/core';
import { Icon } from '../../buttons';
import { toneStyles, type AlertTone } from '../tones';

export type AppAlertProps = Omit<AlertProps, 'color' | 'icon'> & {
  tone?: AlertTone;
};

export function AppAlert({ tone = 'info', ...props }: AppAlertProps) {
  const style = toneStyles[tone];
  return <Alert color={style.color} icon={<Icon name={style.icon} size={18} stroke={2.2} />} {...props} />;
}
