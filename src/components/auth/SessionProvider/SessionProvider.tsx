'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { SessionUser } from '@/types';

const SessionContext = createContext<SessionUser | null>(null);

/** Передаёт вошедшего пользователя всем страницам внутри */
export function SessionProvider({ user, children }: { user: SessionUser; children: ReactNode }) {
  return <SessionContext.Provider value={user}>{children}</SessionContext.Provider>;
}

export function useSession() {
  return useContext(SessionContext);
}
