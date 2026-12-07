/**
 * ТЕСТОВЫЕ ДАННЫЕ. Клубы и лига выдуманные.
 * Потом эти данные будут приходить с бэкенда (NestJS API) — компоненты при этом менять не придётся.
 * Цвета клубов — это данные клуба, а не цвета темы сайта, поэтому они лежат здесь.
 */

export type Team = {
  id: string;
  name: string;
  short: string; // 3 буквы для эмблемы
  city: string;
  colors: [string, string]; // [основной, второй]
  pattern: 'half' | 'stripe' | 'band'; // рисунок на щите эмблемы
};

export type MatchStatus = 'live' | 'finished' | 'scheduled' | 'postponed';

export type Match = {
  id: string;
  tournament: string;
  round: string;
  homeId: string;
  awayId: string;
  homeScore: number | null;
  awayScore: number | null;
  status: MatchStatus;
  minute?: number;
  date: string;
  kickoff: string;
  stadium: string;
  xg?: [number, number];
};

export type FormResult = 'W' | 'D' | 'L';

export type StandingRow = {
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

export type ComparisonStat = {
  label: string;
  home: number;
  away: number;
  format?: 'number' | 'percent' | 'decimal';
};

export const teams: Team[] = [
  { id: 'zvs', name: 'Звезда Севера', short: 'ЗВС', city: 'Мурманск', colors: ['#1D4ED8', '#F8FAFC'], pattern: 'half' },
  {
    id: 'may',
    name: 'Приморский Маяк',
    short: 'МАЯ',
    city: 'Находка',
    colors: ['#0EA5E9', '#0F172A'],
    pattern: 'band',
  },
  {
    id: 'vlk',
    name: 'Стальные Волки',
    short: 'ВЛК',
    city: 'Магнитогорск',
    colors: ['#475569', '#F59E0B'],
    pattern: 'stripe',
  },
  { id: 'prt', name: 'Речной Порт', short: 'ПРТ', city: 'Самара', colors: ['#B91C1C', '#FDE68A'], pattern: 'half' },
  { id: 'orl', name: 'Горный Орёл', short: 'ОРЛ', city: 'Пятигорск', colors: ['#7C3AED', '#EDE9FE'], pattern: 'band' },
  { id: 'rys', name: 'Лесная Рысь', short: 'РЫС', city: 'Вологда', colors: ['#15803D', '#FACC15'], pattern: 'stripe' },
  { id: 'brg', name: 'Красный Берег', short: 'БРГ', city: 'Ростов', colors: ['#DC2626', '#111827'], pattern: 'stripe' },
  {
    id: 'vln',
    name: 'Синяя Волна',
    short: 'ВЛН',
    city: 'Калининград',
    colors: ['#1E3A8A', '#38BDF8'],
    pattern: 'half',
  },
];

export function getTeam(id: string): Team {
  const team = teams.find((item) => item.id === id);
  if (!team) throw new Error(`Команда с id "${id}" не найдена`);
  return team;
}

export const matches: Match[] = [
  {
    id: 'm1',
    tournament: 'Лига Север',
    round: '18 тур',
    homeId: 'zvs',
    awayId: 'vlk',
    homeScore: 2,
    awayScore: 1,
    status: 'live',
    minute: 67,
    date: '7 дек',
    kickoff: '17:00',
    stadium: 'Арена Полярная',
    xg: [1.84, 0.92],
  },
  {
    id: 'm2',
    tournament: 'Лига Север',
    round: '18 тур',
    homeId: 'may',
    awayId: 'rys',
    homeScore: 0,
    awayScore: 0,
    status: 'live',
    minute: 23,
    date: '7 дек',
    kickoff: '17:30',
    stadium: 'Маяк Стэдиум',
    xg: [0.31, 0.44],
  },
  {
    id: 'm3',
    tournament: 'Лига Север',
    round: '18 тур',
    homeId: 'prt',
    awayId: 'orl',
    homeScore: 3,
    awayScore: 3,
    status: 'finished',
    date: '6 дек',
    kickoff: '19:00',
    stadium: 'Волжский',
    xg: [2.41, 1.97],
  },
  {
    id: 'm4',
    tournament: 'Лига Север',
    round: '18 тур',
    homeId: 'brg',
    awayId: 'vln',
    homeScore: 1,
    awayScore: 2,
    status: 'finished',
    date: '6 дек',
    kickoff: '16:00',
    stadium: 'Берег Арена',
    xg: [1.12, 1.68],
  },
  {
    id: 'm5',
    tournament: 'Лига Север',
    round: '19 тур',
    homeId: 'vlk',
    awayId: 'prt',
    homeScore: null,
    awayScore: null,
    status: 'scheduled',
    date: '13 дек',
    kickoff: '18:00',
    stadium: 'Стальной',
  },
  {
    id: 'm6',
    tournament: 'Лига Север',
    round: '19 тур',
    homeId: 'orl',
    awayId: 'zvs',
    homeScore: null,
    awayScore: null,
    status: 'postponed',
    date: '14 дек',
    kickoff: '15:00',
    stadium: 'Горный',
  },
];

export const standings: StandingRow[] = [
  {
    teamId: 'zvs',
    played: 17,
    won: 11,
    drawn: 4,
    lost: 2,
    goalsFor: 34,
    goalsAgainst: 14,
    points: 37,
    form: ['W', 'W', 'D', 'W', 'W'],
  },
  {
    teamId: 'vln',
    played: 17,
    won: 10,
    drawn: 4,
    lost: 3,
    goalsFor: 30,
    goalsAgainst: 16,
    points: 34,
    form: ['W', 'L', 'W', 'W', 'D'],
  },
  {
    teamId: 'prt',
    played: 17,
    won: 9,
    drawn: 4,
    lost: 4,
    goalsFor: 29,
    goalsAgainst: 19,
    points: 31,
    form: ['D', 'W', 'W', 'D', 'W'],
  },
  {
    teamId: 'orl',
    played: 17,
    won: 7,
    drawn: 5,
    lost: 5,
    goalsFor: 24,
    goalsAgainst: 22,
    points: 26,
    form: ['D', 'L', 'W', 'W', 'L'],
  },
  {
    teamId: 'vlk',
    played: 17,
    won: 6,
    drawn: 4,
    lost: 7,
    goalsFor: 22,
    goalsAgainst: 23,
    points: 22,
    form: ['L', 'W', 'D', 'L', 'W'],
  },
  {
    teamId: 'rys',
    played: 17,
    won: 5,
    drawn: 3,
    lost: 9,
    goalsFor: 18,
    goalsAgainst: 25,
    points: 18,
    form: ['D', 'D', 'L', 'W', 'L'],
  },
  {
    teamId: 'may',
    played: 17,
    won: 3,
    drawn: 4,
    lost: 10,
    goalsFor: 15,
    goalsAgainst: 30,
    points: 13,
    form: ['L', 'L', 'D', 'L', 'W'],
  },
  {
    teamId: 'brg',
    played: 17,
    won: 1,
    drawn: 4,
    lost: 12,
    goalsFor: 13,
    goalsAgainst: 36,
    points: 7,
    form: ['L', 'L', 'L', 'D', 'L'],
  },
];

/** Статистика матча дня (m1: Звезда Севера — Стальные Волки). */
export const featuredMatchStats: ComparisonStat[] = [
  { label: 'Владение мячом', home: 58, away: 42, format: 'percent' },
  { label: 'Ожидаемые голы (xG)', home: 1.84, away: 0.92, format: 'decimal' },
  { label: 'Удары', home: 14, away: 7 },
  { label: 'Удары в створ', home: 6, away: 3 },
  { label: 'Точность передач', home: 86, away: 79, format: 'percent' },
  { label: 'Угловые', home: 5, away: 2 },
];

/** Ключевые цифры тура для блоков статистики. */
export const roundKpis = [
  { label: 'Голов в туре', value: '12', delta: 12, hint: 'к прошлому туру' },
  { label: 'Средний xG за матч', value: '2.86', delta: 4, hint: 'к среднему сезона' },
  { label: 'Точность передач', value: '82', unit: '%', delta: -2, hint: 'к прошлому туру' },
  { label: 'Зрителей на стадионах', value: '64.2', unit: 'тыс.', delta: 0, hint: 'как в прошлом туре' },
];

export type PlayerPosition = 'ВРТ' | 'ЗАЩ' | 'ПЗ' | 'НАП';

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

/** Игроки (выдуманные) — для универсальной таблицы с пагинацией. */
export const players: Player[] = [
  { id: 'p1', name: 'Артём Волков', teamId: 'zvs', position: 'НАП', matches: 17, goals: 14, assists: 5, rating: 7.9 },
  { id: 'p2', name: 'Илья Корнеев', teamId: 'vln', position: 'НАП', matches: 17, goals: 12, assists: 3, rating: 7.6 },
  { id: 'p3', name: 'Марк Седов', teamId: 'prt', position: 'ПЗ', matches: 16, goals: 9, assists: 8, rating: 7.7 },
  { id: 'p4', name: 'Денис Орлов', teamId: 'orl', position: 'НАП', matches: 17, goals: 9, assists: 2, rating: 7.1 },
  { id: 'p5', name: 'Глеб Миронов', teamId: 'zvs', position: 'ПЗ', matches: 17, goals: 7, assists: 10, rating: 7.8 },
  { id: 'p6', name: 'Никита Белов', teamId: 'vlk', position: 'НАП', matches: 15, goals: 7, assists: 4, rating: 7.0 },
  { id: 'p7', name: 'Олег Ракитин', teamId: 'rys', position: 'ПЗ', matches: 17, goals: 6, assists: 6, rating: 7.2 },
  { id: 'p8', name: 'Тимур Галиев', teamId: 'prt', position: 'НАП', matches: 14, goals: 6, assists: 1, rating: 6.9 },
  { id: 'p9', name: 'Роман Ветров', teamId: 'vln', position: 'ПЗ', matches: 17, goals: 5, assists: 7, rating: 7.4 },
  { id: 'p10', name: 'Павел Лесков', teamId: 'may', position: 'НАП', matches: 16, goals: 5, assists: 2, rating: 6.8 },
  { id: 'p11', name: 'Егор Савин', teamId: 'orl', position: 'ЗАЩ', matches: 17, goals: 3, assists: 4, rating: 7.1 },
  { id: 'p12', name: 'Кирилл Носов', teamId: 'brg', position: 'НАП', matches: 17, goals: 3, assists: 1, rating: 6.5 },
  { id: 'p13', name: 'Сергей Дронов', teamId: 'zvs', position: 'ЗАЩ', matches: 17, goals: 2, assists: 3, rating: 7.3 },
  { id: 'p14', name: 'Антон Жуков', teamId: 'vlk', position: 'ЗАЩ', matches: 16, goals: 2, assists: 1, rating: 6.9 },
  { id: 'p15', name: 'Виктор Ланской', teamId: 'rys', position: 'ВРТ', matches: 17, goals: 0, assists: 0, rating: 7.0 },
  { id: 'p16', name: 'Максим Ершов', teamId: 'zvs', position: 'ВРТ', matches: 17, goals: 0, assists: 1, rating: 7.5 },
  { id: 'p17', name: 'Фёдор Кручинин', teamId: 'may', position: 'ЗАЩ', matches: 15, goals: 1, assists: 0, rating: 6.4 },
  { id: 'p18', name: 'Лев Арсеньев', teamId: 'brg', position: 'ВРТ', matches: 17, goals: 0, assists: 0, rating: 6.2 },
];
