import type { StandingRow, StandingView } from '@/types';
import { getTeam } from './teams';

export function toStandingViews(rows: StandingRow[]): StandingView[] {
  return [...rows]
    .sort((a, b) => b.points - a.points || b.goalsFor - b.goalsAgainst - (a.goalsFor - a.goalsAgainst))
    .map((row, index) => ({ ...row, position: index + 1, team: getTeam(row.teamId) }));
}

export function getSeasonStandings(rows: StandingRow[], seasonId: string): StandingView[] {
  return toStandingViews(rows.filter((row) => row.seasonId === seasonId));
}
