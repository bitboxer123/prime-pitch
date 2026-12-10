'use client';

import { useCallback, useEffect, useState } from 'react';
import { fetchDashboard } from '@/lib/api';
import type { DashboardData, DemoMode, LoadStatus } from '@/types';

type State = { status: LoadStatus; data: DashboardData | null };

export function useDashboardData(mode: DemoMode) {
  const [state, setState] = useState<State>({ status: 'loading', data: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading', data: null });

    fetchDashboard(mode)
      .then((data) => {
        if (!cancelled) setState({ status: 'success', data });
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', data: null });
      });

    return () => {
      cancelled = true;
    };
  }, [mode, attempt]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  return { ...state, reload };
}
