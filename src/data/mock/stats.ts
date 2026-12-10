import type { ComparisonStat, Kpi } from '@/types';

export const featuredMatchStats: ComparisonStat[] = [
  { label: 'Владение мячом', home: 54, away: 46, format: 'percent' },
  { label: 'Ожидаемые голы (xG)', home: 1.05, away: 1.3, format: 'decimal' },
  { label: 'Удары', home: 9, away: 11 },
  { label: 'Удары в створ', home: 3, away: 5 },
  { label: 'Точность передач', home: 83, away: 81, format: 'percent' },
  { label: 'Угловые', home: 4, away: 6 },
];

export const roundKpis: Kpi[] = [
  { id: 'goals', label: 'Голов в туре', value: '12', delta: 12, hint: 'к прошлому туру' },
  { id: 'xg', label: 'Средний xG за матч', value: '2.86', delta: 4, hint: 'к среднему сезона' },
  { id: 'passes', label: 'Точность передач', value: '82', unit: '%', delta: -2, hint: 'к прошлому туру' },
  { id: 'fans', label: 'Зрителей на стадионах', value: '64.2', unit: 'тыс.', delta: 0, hint: 'как в прошлом туре' },
];
