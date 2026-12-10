import { routes } from '@/config';
import type { AdminUser, NavGroup, ProfileMenuItem } from '@/types';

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
      { href: routes.import, label: 'Импорт данных', icon: 'upload', soon: true },
      { href: routes.settings, label: 'Настройки', icon: 'settings', soon: true },
    ],
  },
  {
    title: 'Разработка',
    items: [{ href: routes.uiKit, label: 'UI Kit', icon: 'eye' }],
  },
];

export const adminUser: AdminUser = {
  name: 'Администратор',
  role: 'Полный доступ',
  email: 'admin@primepitch.dev',
  initials: 'АД',
};

export const profileMenu: ProfileMenuItem[] = [
  { label: 'Мой профиль', icon: 'user', soon: true },
  { label: 'Настройки', icon: 'settings', href: routes.settings },
  { label: 'Выйти', icon: 'logout', soon: true, danger: true },
];
