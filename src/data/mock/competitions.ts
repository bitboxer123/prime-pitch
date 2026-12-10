import type { Competition, Season } from '@/types';

export const competitions: Competition[] = [
  { id: 'north-league', name: 'Лига Север', shortName: 'ЛС', country: 'Вымышленная страна', type: 'league' },
  { id: 'national-cup', name: 'Кубок страны', shortName: 'КС', country: 'Вымышленная страна', type: 'cup' },
];

export const seasons: Season[] = [
  {
    id: 'nl-2025',
    competitionId: 'north-league',
    name: '2025/26',
    startDate: '2025-08-01',
    endDate: '2026-05-31',
    isCurrent: false,
  },
  {
    id: 'nl-2026',
    competitionId: 'north-league',
    name: '2026/27',
    startDate: '2026-08-01',
    endDate: '2027-05-31',
    isCurrent: true,
  },
  {
    id: 'cup-2026',
    competitionId: 'national-cup',
    name: '2026/27',
    startDate: '2026-09-01',
    endDate: '2027-05-20',
    isCurrent: true,
  },
];
