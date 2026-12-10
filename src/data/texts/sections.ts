import { routes } from '@/config';
import type { IconName } from '@/components/ui';

type SectionText = {
  title: string;
  description: string;
  icon: IconName;
  features: string[];
};

export const sectionCommonTexts = {
  featuresTitle: 'Что здесь будет',
  backLabel: 'Вернуться к обзору',
  backHref: routes.home,
};

export const sectionTexts: Record<
  'matches' | 'competitions' | 'teams' | 'statistics' | 'import' | 'settings',
  SectionText
> = {
  matches: {
    title: 'Матчи',
    description: 'Раздел в разработке. Здесь будет полный календарь матчей с результатами и подробной статистикой.',
    icon: 'ball',
    features: [
      'Календарь по турам и датам',
      'Фильтры по соревнованию, сезону и команде',
      'Страница матча со статистикой',
    ],
  },
  competitions: {
    title: 'Соревнования',
    description: 'Раздел в разработке. Здесь будут лиги и кубки с сезонами и турнирными таблицами.',
    icon: 'trophy',
    features: ['Список лиг и кубков', 'Сезоны и турнирные таблицы', 'Сетка плей-офф для кубков'],
  },
  teams: {
    title: 'Команды',
    description: 'Раздел в разработке. Здесь будут карточки команд с составами и формой.',
    icon: 'shield',
    features: ['Профиль команды и стадион', 'Состав и статистика игроков', 'Последние матчи и форма'],
  },
  statistics: {
    title: 'Статистика',
    description: 'Раздел в разработке. Здесь будут рейтинги игроков и сравнение команд.',
    icon: 'chart',
    features: ['Бомбардиры и ассистенты', 'xG и другие продвинутые метрики', 'Сравнение двух команд'],
  },
  import: {
    title: 'Импорт данных',
    description: 'Раздел в разработке. Здесь можно будет загрузить матчи, команды и соревнования из файла.',
    icon: 'upload',
    features: ['Загрузка CSV и JSON', 'Проверка данных перед сохранением', 'История импортов'],
  },
  settings: {
    title: 'Настройки',
    description: 'Раздел в разработке. Здесь будут настройки платформы и доступов.',
    icon: 'settings',
    features: ['Пользователи и роли', 'Источники данных', 'Параметры отображения'],
  },
};
