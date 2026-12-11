import type { NavGroup, Role } from '@/types';

/** Оставляет в меню только пункты, доступные роли пользователя */
export function filterNavByRole(groups: NavGroup[], role: Role): NavGroup[] {
  return groups
    .map((group) => ({ ...group, items: group.items.filter((item) => !item.roles || item.roles.includes(role)) }))
    .filter((group) => group.items.length > 0);
}
