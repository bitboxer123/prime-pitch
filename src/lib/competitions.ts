import { competitions, seasons } from '@/data/mock';
import type { Competition, Season } from '@/types';

export function getSeason(id: string): Season {
  const season = seasons.find((item) => item.id === id);
  if (!season) throw new Error(`Сезон с id "${id}" не найден`);
  return season;
}

export function getCompetition(id: string): Competition {
  const competition = competitions.find((item) => item.id === id);
  if (!competition) throw new Error(`Соревнование с id "${id}" не найдено`);
  return competition;
}

export function getCompetitionBySeason(seasonId: string): Competition {
  return getCompetition(getSeason(seasonId).competitionId);
}

export function getCurrentSeason(competitionId: string): Season | undefined {
  return seasons.find((season) => season.competitionId === competitionId && season.isCurrent);
}
