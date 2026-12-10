'use client';

import { Skeleton } from '@mantine/core';
import classes from './MatchRow.module.css';

export type MatchRowSkeletonProps = {
  /** Невидимая строка-заполнитель: держит место в списке */
  placeholder?: boolean;
};

export function MatchRowSkeleton({ placeholder }: MatchRowSkeletonProps) {
  return (
    <div
      className={classes.row}
      data-placeholder={placeholder || undefined}
      aria-busy={placeholder ? undefined : true}
      aria-hidden={placeholder || undefined}
    >
      <div className={classes.meta}>
        <Skeleton height={14} width="70%" radius="sm" mb={4} />
        <Skeleton height={14} width="50%" radius="sm" />
      </div>
      <div className={classes.team} data-side="home">
        <Skeleton height={14} width="60%" radius="sm" />
        <Skeleton height={28} width={24} radius="sm" />
      </div>
      <div className={classes.scoreSkeleton}>
        <Skeleton height={20} width={52} radius="sm" />
        <Skeleton height={18} width={32} radius="sm" />
      </div>
      <div className={classes.team} data-side="away">
        <Skeleton height={28} width={24} radius="sm" />
        <Skeleton height={14} width="60%" radius="sm" />
      </div>
    </div>
  );
}
