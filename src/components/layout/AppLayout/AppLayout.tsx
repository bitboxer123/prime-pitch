'use client';

import { usePathname } from 'next/navigation';
import { AppShell } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { ReactNode } from 'react';
import type { AdminUser, LayoutTexts, NavGroup, ProfileMenuItem } from '@/types';
import { AdminProfile } from '../AdminProfile';
import { AppHeader, type AppHeaderProps } from '../AppHeader';
import { Sidebar } from '../Sidebar';
import classes from './AppLayout.module.css';

export type AppLayoutProps = {
  brand: AppHeaderProps['brand'];
  homeHref: string;
  sidebarGroups: NavGroup[];
  user: AdminUser;
  profileMenu: ProfileMenuItem[];
  texts: LayoutTexts;
  children: ReactNode;
};

export function AppLayout({ brand, homeHref, sidebarGroups, user, profileMenu, texts, children }: AppLayoutProps) {
  const pathname = usePathname();
  const [menuOpened, { toggle, close }] = useDisclosure(false);

  const isActive = (href: string) => (href === homeHref ? pathname === href : pathname.startsWith(href));

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 240, breakpoint: 'md', collapsed: { mobile: !menuOpened } }}
      padding={0}
      classNames={{ header: classes.header, navbar: classes.navbar, main: classes.main }}
    >
      <AppShell.Header>
        <AppHeader
          brand={brand}
          homeHref={homeHref}
          homeLabel={texts.homeLink}
          menuOpened={menuOpened}
          onMenuToggle={toggle}
          menuLabel={menuOpened ? texts.closeMenu : texts.openMenu}
          rightSection={
            <AdminProfile
              user={user}
              items={profileMenu}
              soonLabel={texts.soon}
              menuLabel={texts.profileMenu}
              onNavigate={close}
            />
          }
        />
      </AppShell.Header>

      <AppShell.Navbar>
        <Sidebar
          groups={sidebarGroups}
          isActive={isActive}
          soonLabel={texts.soon}
          navigationLabel={texts.sectionsNavigation}
          footer={texts.footer}
          onNavigate={close}
        />
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
