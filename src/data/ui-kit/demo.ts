import type { AppButtonVariant, AlertTone } from '@/components/ui';
import type { MatchStatus, StatusKind } from '@/types';

export const uiKitNavGroups = [
  {
    title: 'Основы',
    links: [
      { id: 'colors', label: 'Цвета' },
      { id: 'typography', label: 'Типографика' },
      { id: 'tokens', label: 'Отступы и тени' },
    ],
  },
  {
    title: 'Компоненты',
    links: [
      { id: 'buttons', label: '1. Кнопки и иконки' },
      { id: 'inputs', label: '2. Поля, поиск, фильтры' },
      { id: 'toggles', label: '3. Вкладки, переключатели, чекбоксы' },
      { id: 'cards', label: '4. Карточки и бейджи' },
      { id: 'tables', label: '5. Таблицы и пагинация' },
      { id: 'overlays', label: '6. Модальные окна и подсказки' },
      { id: 'feedback', label: '7. Уведомления, загрузка, пусто' },
      { id: 'auth', label: '8. Авторизация' },
    ],
  },
  {
    title: 'Спорт',
    links: [
      { id: 'logos', label: 'Эмблемы' },
      { id: 'score', label: 'Счёт' },
      { id: 'match-card', label: 'Карточка матча' },
      { id: 'standings', label: 'Турнирная таблица' },
      { id: 'stats', label: 'Статистика' },
    ],
  },
];

export const buttonStates = ['Обычное', 'Наведение', 'Нажатие', 'Отключено', 'Загрузка'];

export const buttonVariants: { variant: AppButtonVariant; label: string }[] = [
  { variant: 'primary', label: 'Основная' },
  { variant: 'secondary', label: 'Вторичная' },
  { variant: 'ghost', label: 'Тихая' },
  { variant: 'danger', label: 'Опасная' },
  { variant: 'accent', label: 'Акцентная' },
];

export const statusKinds: StatusKind[] = [
  'live',
  'finished',
  'scheduled',
  'postponed',
  'success',
  'warning',
  'error',
  'info',
  'soon',
];

export const matchStatusOptions: { value: MatchStatus; label: string }[] = [
  { value: 'live', label: 'Live' },
  { value: 'finished', label: 'Завершён' },
  { value: 'scheduled', label: 'Скоро' },
  { value: 'postponed', label: 'Перенесён' },
];

export const roundOptions = [
  { value: 'all', label: 'Все' },
  { value: '18', label: '18 тур' },
  { value: '19', label: '19 тур' },
];

export const tournamentOptions = [
  { value: 'league', label: 'Лига Север' },
  { value: 'cup', label: 'Кубок страны' },
  { value: 'friendly', label: 'Товарищеские матчи' },
  { value: 'youth', label: 'Молодёжная лига (скоро)', disabled: true },
];

export const toastExamples: Record<AlertTone, { title: string; text: string }> = {
  success: { title: 'Матч сохранён', text: 'Протокол обновлён.' },
  warning: { title: 'Нет состава гостей', text: 'Появится за час до начала.' },
  error: { title: 'Ошибка сохранения', text: 'Проверьте подключение к интернету.' },
  info: { title: 'Начался матч', text: 'Синяя Волна — Звезда Севера.' },
};

export const tooltipPositions = ['top', 'right', 'bottom', 'left'] as const;

export const matchStatusSelectOptions = ['Скоро', 'Live', 'Завершён', 'Перенесён'];
