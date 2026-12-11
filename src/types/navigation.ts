import type { IconName } from '@/components/ui';
import type { Role } from './auth';

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  /** Раздел ещё не готов — показываем пометку «Скоро» */
  soon?: boolean;
  /** Кому виден пункт. Не указано — всем вошедшим */
  roles?: Role[];
};

export type NavGroup = {
  title?: string;
  items: NavItem[];
};

export type ProfileUser = {
  name: string;
  email: string;
  roleLabel: string;
  initials: string;
};

export type ProfileMenuItem = {
  label: string;
  icon: IconName;
  href?: string;
  soon?: boolean;
  danger?: boolean;
  /** Действие вместо ссылки */
  action?: 'logout';
};
