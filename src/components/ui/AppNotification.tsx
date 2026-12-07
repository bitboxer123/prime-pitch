'use client';

import { Notification, Portal, type NotificationProps } from '@mantine/core';
import { Icon, type IconName } from './Icon';
import classes from './ui.module.css';

export type NotificationTone = 'success' | 'warning' | 'error' | 'info';

const toneMap: Record<NotificationTone, { color: string; icon: IconName }> = {
  success: { color: 'success', icon: 'check' },
  warning: { color: 'warning', icon: 'alert' },
  error: { color: 'danger', icon: 'close' },
  info: { color: 'info', icon: 'info' },
};

export type AppNotificationProps = Omit<NotificationProps, 'color' | 'icon'> & {
  tone?: NotificationTone;
  /** Всплывающее уведомление в правом нижнем углу экрана ("тост") */
  floating?: boolean;
};

/**
 * Уведомление-"тост": коротко сообщает о результате действия.
 * Пример: <AppNotification tone="success" title="Матч сохранён" floating onClose={hide} />
 */
export function AppNotification({ tone = 'info', floating, loading, ...props }: AppNotificationProps) {
  const config = toneMap[tone];
  const notification = (
    <Notification
      color={config.color}
      icon={loading ? undefined : <Icon name={config.icon} size={16} stroke={2.4} />}
      loading={loading}
      {...props}
    />
  );

  if (!floating) return notification;

  return (
    <Portal>
      <div className={classes.toastViewport} role="status" aria-live="polite">
        {notification}
      </div>
    </Portal>
  );
}
