'use client';

import { usePathname, useRouter } from 'next/navigation';
import { AppShell } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { ReactNode } from 'react';
import { authApi } from '@/lib/api/auth';
import type { LayoutTexts, NavGroup, ProfileMenuItem, ProfileUser } from '@/types';
import { AdminProfile } from '../AdminProfile';
import { AppHeader, type AppHeaderProps } from '../AppHeader';
import { Sidebar } from '../Sidebar';
import classes from './AppLayout.module.css';

export type AppLayoutProps = {
  brand: AppHeaderProps['brand'];
  homeHref: string;
  loginHref: string;
  sidebarGroups: NavGroup[];
  user: ProfileUser;
  profileMenu: ProfileMenuItem[];
  texts: LayoutTexts;
  children: ReactNode;
};

export function AppLayout({
  brand,
  homeHref,
  loginHref,
  sidebarGroups,
  user,
  profileMenu,
  texts,
  children,
}: AppLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpened, { toggle, close }] = useDisclosure(false);

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      router.replace(loginHref);
      router.refresh();
    }
  };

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
              onLogout={logout}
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
