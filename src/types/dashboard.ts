import type { Competition, Season } from './competition';
import type { Match } from './match';
import type { StandingRow } from './standing';
import type { Team } from './team';

export type DashboardData = {
  matches: Match[];
  teams: Team[];
  competitions: Competition[];
  seasons: Season[];
  standings: StandingRow[];
};

export type DatabaseCounts = {
  matches: number;
  teams: number;
  competitions: number;
  seasons: number;
};

export type DemoMode = 'normal' | 'loading' | 'error' | 'empty';

export type LoadStatus = 'loading' | 'success' | 'error';
