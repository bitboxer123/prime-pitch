'use client';

import { Card, Group, Text, Title, type CardProps } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './ui.module.css';

export type PanelProps = Omit<CardProps, 'title'> & {
  /** Заголовок панели */
  title?: ReactNode;
  /** Подзаголовок под заголовком */
  subtitle?: ReactNode;
  /** Кнопки или ссылки справа от заголовка */
  actions?: ReactNode;
  /** Карточка реагирует на наведение (для кликабельных блоков) */
  interactive?: boolean;
  children?: ReactNode;
};

/**
 * Панель — базовая карточка-контейнер для любых блоков сайта и админки.
 * Пример: <Panel title="Турнирная таблица" actions={<AppButton>Все</AppButton>}>...</Panel>
 */
export function Panel({ title, subtitle, actions, interactive, className, children, ...props }: PanelProps) {
  return (
    <Card
      className={[className, interactive ? classes.panelInteractive : undefined].filter(Boolean).join(' ') || undefined}
      {...props}
    >
      {(title || actions) && (
        <Group justify="space-between" align="flex-start" gap="sm" mb="md" wrap="nowrap">
          <div>
            {title && <Title order={4}>{title}</Title>}
            {subtitle && (
              <Text size="sm" c="dimmed" mt={4}>
                {subtitle}
              </Text>
            )}
          </div>
          {actions}
        </Group>
      )}
      {children}
    </Card>
  );
}
