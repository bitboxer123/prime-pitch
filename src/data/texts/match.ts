import type { MatchCardTexts, MatchStatus } from '@/types';

export const matchStatusLabels: Record<MatchStatus, string> = {
  live: 'Live',
  finished: 'Завершён',
  scheduled: 'Скоро',
  postponed: 'Перенесён',
};

export const matchCardTexts: MatchCardTexts = {
  status: matchStatusLabels,
  caption: {
    finished: 'финал',
    scheduled: 'начало',
    postponed: 'перенесён',
  },
  errorTitle: 'Не удалось загрузить матч',
  retry: 'Повторить',
};

export const roundTexts = {
  league: 'тур',
  cup: {
    1: '1/16 финала',
    2: '1/8 финала',
    3: '1/4 финала',
    4: '1/2 финала',
    5: 'Финал',
  } as Record<number, string>,
};
