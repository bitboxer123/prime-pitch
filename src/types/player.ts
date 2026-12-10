export type PlayerPosition = 'GK' | 'DF' | 'MF' | 'FW';

export type Player = {
  id: string;
  name: string;
  teamId: string;
  position: PlayerPosition;
  matches: number;
  goals: number;
  assists: number;
  rating: number;
};
