import { routes } from '@/config';
import type { NavGroup, ProfileMenuItem } from '@/types';

export const sidebarGroups: NavGroup[] = [
  {
    items: [
      { href: routes.home, label: 'Обзор', icon: 'grid' },
      { href: routes.matches, label: 'Матчи', icon: 'ball', soon: true },
      { href: routes.competitions, label: 'Соревнования', icon: 'trophy', soon: true },
      { href: routes.teams, label: 'Команды', icon: 'shield', soon: true },
      { href: routes.statistics, label: 'Статистика', icon: 'chart', soon: true },
    ],
  },
  {
    title: 'Администрирование',
    items: [
      { href: routes.import, label: 'Импорт данных', icon: 'upload', soon: true, roles: ['admin'] },
      { href: routes.settings, label: 'Настройки', icon: 'settings', soon: true, roles: ['admin'] },
    ],
  },
  {
    title: 'Разработка',
    items: [{ href: routes.uiKit, label: 'UI Kit', icon: 'eye', roles: ['admin'] }],
  },
];

export const profileMenu: ProfileMenuItem[] = [
  { label: 'Мой профиль', icon: 'user', soon: true },
  { label: 'Настройки', icon: 'settings', href: routes.settings, soon: true },
  { label: 'Выйти', icon: 'logout', danger: true, action: 'logout' },
];
