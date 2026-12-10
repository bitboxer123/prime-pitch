'use client';

import type { ReactNode } from 'react';
import classes from './StateOverlay.module.css';

export type StateOverlayProps = {
  /** Что показать поверх: ошибка, «пусто». Если не передано — показывается содержимое */
  overlay?: ReactNode;
  /** Содержимое, которое задаёт размер блока */
  children: ReactNode;
};

export function StateOverlay({ overlay, children }: StateOverlayProps) {
  const hasOverlay = Boolean(overlay);

  return (
    <div className={classes.root}>
      <div className={classes.content} data-hidden={hasOverlay || undefined} aria-hidden={hasOverlay || undefined}>
        {children}
      </div>
      {hasOverlay && <div className={classes.overlay}>{overlay}</div>}
    </div>
  );
}
