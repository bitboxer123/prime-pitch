import { roundTexts } from '@/data/texts';
import type { Match, MatchView } from '@/types';
import { getCompetitionBySeason } from './competitions';
import { formatMatchDate, formatMatchTime } from './format';
import { getTeam } from './teams';

export function getRoundLabel(match: Match): string {
  const competition = getCompetitionBySeason(match.seasonId);
  if (competition.type === 'cup') return roundTexts.cup[match.round] ?? `${match.round}`;
  return `${match.round} ${roundTexts.league}`;
}

export function toMatchView(match: Match): MatchView {
  return {
    id: match.id,
    status: match.status,
    minute: match.minute,
    homeScore: match.homeScore,
    awayScore: match.awayScore,
    homeTeam: getTeam(match.homeTeamId),
    awayTeam: getTeam(match.awayTeamId),
    competitionName: getCompetitionBySeason(match.seasonId).name,
    roundLabel: getRoundLabel(match),
    dateLabel: formatMatchDate(match.kickoffAt),
    timeLabel: formatMatchTime(match.kickoffAt),
    venue: match.venue,
    xg: match.xg,
  };
}

const byKickoffAsc = (a: Match, b: Match) => a.kickoffAt.localeCompare(b.kickoffAt);
const byKickoffDesc = (a: Match, b: Match) => b.kickoffAt.localeCompare(a.kickoffAt);

/** Идущие и будущие матчи — сначала ближайшие */
export function getUpcomingMatches(list: Match[]): Match[] {
  return list.filter((match) => match.status !== 'finished').sort(byKickoffAsc);
}

/** Завершённые матчи — сначала последние */
export function getRecentResults(list: Match[]): Match[] {
  return list.filter((match) => match.status === 'finished').sort(byKickoffDesc);
}

export function matchIncludesTeam(match: MatchView, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return [match.homeTeam.name, match.awayTeam.name].some((name) => name.toLowerCase().includes(normalized));
}
