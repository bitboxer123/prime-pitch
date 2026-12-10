export type CompetitionType = 'league' | 'cup';

export type Competition = {
  id: string;
  name: string;
  shortName: string;
  country: string;
  type: CompetitionType;
};

export type Season = {
  id: string;
  competitionId: string;
  name: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
};
