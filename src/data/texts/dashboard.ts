export const dashboardTexts = {
  eyebrow: 'Панель управления',
  title: 'Обзор',
  description: 'Футбольная аналитика по данным базы: матчи, результаты, турнирная таблица и соревнования.',
  refresh: 'Обновить',
  importData: 'Импорт данных',

  kpi: {
    matches: { label: 'Матчей в базе', hint: 'Перейти к матчам' },
    teams: { label: 'Команд', hint: 'Перейти к командам' },
    competitions: { label: 'Соревнований', hint: 'Перейти к соревнованиям' },
    seasons: { label: 'Сезонов', hint: 'Включая текущие' },
  },

  filters: {
    searchLabel: 'Поиск команды',
    searchPlaceholder: 'Например, Звезда или Волки',
    competitionsLabel: 'Соревнования',
    demoLabel: 'Тестовый режим',
    demoHint: 'Показывает состояния страницы, пока нет настоящей базы данных',
    reset: 'Сбросить фильтры',
  },

  demoModes: [
    { value: 'normal', label: 'Данные' },
    { value: 'loading', label: 'Загрузка' },
    { value: 'error', label: 'Ошибка' },
    { value: 'empty', label: 'Пусто' },
  ],

  upcoming: {
    title: 'Ближайшие матчи',
    subtitle: 'Идущие и запланированные',
    all: 'Все матчи',
    emptyTitle: 'Ближайших матчей нет',
    emptyDescription: 'Новые матчи появятся после импорта календаря.',
  },

  results: {
    title: 'Последние результаты',
    subtitle: 'Завершённые матчи',
    all: 'Все результаты',
    emptyTitle: 'Результатов пока нет',
    emptyDescription: 'Здесь появятся завершённые матчи.',
  },

  filteredEmpty: {
    title: 'Ничего не найдено',
    description: 'Под выбранные фильтры и поиск нет матчей.',
  },

  standings: {
    title: 'Турнирная таблица',
    seasonLabel: 'Сезон',
    full: 'Подробнее',
    emptyTitle: 'Таблицы за этот сезон нет',
    emptyDescription: 'Данные сезона ещё не загружены в базу.',
  },

  competitions: {
    title: 'Соревнования в базе',
    all: 'Все соревнования',
    columns: { name: 'Соревнование', type: 'Тип', season: 'Текущий сезон', matches: 'Матчи' },
    types: { league: 'Лига', cup: 'Кубок' },
    noCurrentSeason: '—',
    emptyTitle: 'Соревнований пока нет',
  },

  error: {
    title: 'Не удалось загрузить данные',
    description: 'Сервер не ответил. Проверьте подключение и попробуйте ещё раз.',
    retry: 'Повторить',
  },
};

export type DashboardTexts = typeof dashboardTexts;
