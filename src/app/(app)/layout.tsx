import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { SessionProvider } from '@/components/auth';
import { AppLayout } from '@/components/layout';
import { SESSION_EXPIRED_PARAM, brand, routes } from '@/config';
import { profileMenu, sidebarGroups } from '@/data/navigation';
import { layoutTexts, roleLabels } from '@/data/texts';
import { getSession } from '@/lib/auth/session';
import { filterNavByRole } from '@/lib/navigation';
import { getInitials } from '@/lib/strings';

export default async function AppGroupLayout({ children }: { children: ReactNode }) {
  const user = await getSession();
  if (!user) redirect(`${routes.login}?${SESSION_EXPIRED_PARAM}=1`);

  return (
    <SessionProvider user={user}>
      <AppLayout
        brand={brand}
        homeHref={routes.home}
        loginHref={routes.login}
        sidebarGroups={filterNavByRole(sidebarGroups, user.role)}
        user={{
          name: user.name,
          email: user.email,
          roleLabel: roleLabels[user.role],
          initials: getInitials(user.name),
        }}
        profileMenu={profileMenu}
        texts={layoutTexts}
      >
        {children}
      </AppLayout>
    </SessionProvider>
  );
}
