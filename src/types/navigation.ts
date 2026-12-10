import type { IconName } from '@/components/ui';

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  /** Раздел ещё не готов — показываем пометку «Скоро» */
  soon?: boolean;
};

export type NavGroup = {
  title?: string;
  items: NavItem[];
};

export type AdminUser = {
  name: string;
  role: string;
  email: string;
  initials: string;
};

export type ProfileMenuItem = {
  label: string;
  icon: IconName;
  href?: string;
  soon?: boolean;
  danger?: boolean;
};
