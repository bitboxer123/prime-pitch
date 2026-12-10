import { teams } from '@/data/mock';
import type { Team } from '@/types';

export function getTeam(id: string): Team {
  const team = teams.find((item) => item.id === id);
  if (!team) throw new Error(`Команда с id "${id}" не найдена`);
  return team;
}

export function searchTeams(query: string): Team[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return teams;
  return teams.filter(
    (team) => team.name.toLowerCase().includes(normalized) || team.city.toLowerCase().includes(normalized),
  );
}
