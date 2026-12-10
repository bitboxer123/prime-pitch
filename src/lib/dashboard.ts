import type { Competition, DashboardData, DatabaseCounts, Match, Season } from '@/types';

export function getDatabaseCounts(data: DashboardData): DatabaseCounts {
  return {
    matches: data.matches.length,
    teams: data.teams.length,
    competitions: data.competitions.length,
    seasons: data.seasons.length,
  };
}

export function filterMatchesByCompetitions(list: Match[], seasons: Season[], competitionIds: string[]): Match[] {
  if (competitionIds.length === 0) return list;
  const seasonIds = new Set(
    seasons.filter((season) => competitionIds.includes(season.competitionId)).map((season) => season.id),
  );
  return list.filter((match) => seasonIds.has(match.seasonId));
}

export function countMatchesByCompetition(list: Match[], seasons: Season[], competitionId: string): number {
  return filterMatchesByCompetitions(list, seasons, [competitionId]).length;
}

export function getCurrentSeasonOf(seasons: Season[], competition: Competition): Season | undefined {
  return seasons.find((season) => season.competitionId === competition.id && season.isCurrent);
}

export function getLeagueSeasons(seasons: Season[], competitions: Competition[]): Season[] {
  const leagueIds = competitions.filter((item) => item.type === 'league').map((item) => item.id);
  return seasons.filter((season) => leagueIds.includes(season.competitionId));
}
