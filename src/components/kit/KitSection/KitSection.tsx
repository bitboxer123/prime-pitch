'use client';

import { Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './KitSection.module.css';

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

export function StateDemo({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={classes.state}>
      <span className={classes.stateLabel}>{label}</span>
      {children}
    </div>
  );
}

export function KitSubtitle({ children }: { children: ReactNode }) {
  return (
    <Title order={4} className={classes.subtitle}>
      {children}
    </Title>
  );
}
