import type { StatusKind } from '@/types';

export const statusLabels: Record<StatusKind, string> = {
  live: 'Live',
  finished: 'Завершён',
  scheduled: 'Скоро',
  postponed: 'Перенесён',
  success: 'Успех',
  warning: 'Внимание',
  error: 'Ошибка',
  info: 'Инфо',
  soon: 'Скоро',
};
