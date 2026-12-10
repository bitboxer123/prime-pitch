import { competitions, matches, seasons, standings, teams } from '@/data/mock';
import type { DashboardData, DemoMode } from '@/types';

const RESPONSE_DELAY_MS = 700;

export const emptyDashboardData: DashboardData = {
  matches: [],
  teams: [],
  competitions: [],
  seasons: [],
  standings: [],
};

/** Имитация запроса к API. Позже здесь будет fetch к NestJS. */
export function fetchDashboard(mode: DemoMode = 'normal'): Promise<DashboardData> {
  return new Promise((resolve, reject) => {
    if (mode === 'loading') return;
    setTimeout(() => {
      if (mode === 'error') reject(new Error('Network error'));
      else if (mode === 'empty') resolve(emptyDashboardData);
      else resolve({ matches, teams, competitions, seasons, standings });
    }, RESPONSE_DELAY_MS);
  });
}
