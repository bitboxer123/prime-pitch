import type { Team } from './team';

export type FormResult = 'W' | 'D' | 'L';

export type StandingRow = {
  seasonId: string;
  teamId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  form: FormResult[];
};

export type StandingView = StandingRow & {
  position: number;
  team: Team;
};
