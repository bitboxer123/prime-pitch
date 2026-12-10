'use client';

import { Notification, Portal, type NotificationProps } from '@mantine/core';
import { Icon } from '../../buttons';
import { toneStyles, type AlertTone } from '../tones';
import classes from './AppNotification.module.css';

export type AppNotificationProps = Omit<NotificationProps, 'color' | 'icon'> & {
  tone?: AlertTone;
  /** Всплывающее уведомление в правом нижнем углу экрана */
  floating?: boolean;
};

export function AppNotification({ tone = 'info', floating, loading, ...props }: AppNotificationProps) {
  const style = toneStyles[tone];
  const notification = (
    <Notification
      color={style.color}
      icon={loading ? undefined : <Icon name={style.icon} size={16} stroke={2.4} />}
      loading={loading}
      {...props}
    />
  );

  if (!floating) return notification;

  return (
    <Portal>
      <div className={classes.viewport} role="status" aria-live="polite">
        {notification}
      </div>
    </Portal>
  );
}
