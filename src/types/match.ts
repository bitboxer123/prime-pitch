import type { Team } from './team';

export type MatchStatus = 'live' | 'finished' | 'scheduled' | 'postponed';

export type Match = {
  id: string;
  seasonId: string;
  round: number;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number | null;
  awayScore: number | null;
  status: MatchStatus;
  minute: number | null;
  kickoffAt: string;
  venue: string;
  xg: [number, number] | null;
};

/** Матч, подготовленный для показа: с командами и готовыми подписями */
export type MatchView = {
  id: string;
  status: MatchStatus;
  minute: number | null;
  homeScore: number | null;
  awayScore: number | null;
  homeTeam: Team;
  awayTeam: Team;
  competitionName: string;
  roundLabel: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  xg: [number, number] | null;
};
