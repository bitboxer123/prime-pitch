'use client';

import { Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './kit.module.css';

/** Раздел страницы UI Kit: заголовок, пояснение и примеры. */
export function KitSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={classes.section}>
      <Title order={2} className={classes.sectionTitle}>
        {title}
      </Title>
      {description && (
        <Text c="dimmed" size="sm" mb="lg" maw={720}>
          {description}
        </Text>
      )}
      {children}
    </section>
  );
}

/** Подпись состояния над примером компонента: "Обычное", "Наведение"... */
export function StateDemo({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={classes.state}>
      <span className={classes.stateLabel}>{label}</span>
      {children}
    </div>
  );
}

/** Подзаголовок внутри раздела. */
export function KitSubtitle({ children }: { children: ReactNode }) {
  return (
    <Title order={4} className={classes.subtitle}>
      {children}
    </Title>
  );
}
