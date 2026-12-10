import '@mantine/core/styles.css';
import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import { Inter, Unbounded } from 'next/font/google';
import { AppLayout } from '@/components/layout';
import { brand, routes } from '@/config';
import { adminUser, profileMenu, sidebarGroups } from '@/data/navigation';
import { layoutTexts } from '@/data/texts';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-body', display: 'swap' });
const unbounded = Unbounded({ subsets: ['latin', 'cyrillic'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  title: `${brand.name} — ${brand.tagline}`,
  description: 'Матчи, соревнования, команды и статистика',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ru"
      {...mantineHtmlProps}
      data-mantine-color-scheme="dark"
      className={`${inter.variable} ${unbounded.variable}`}
    >
      <head>
        <ColorSchemeScript defaultColorScheme="dark" forceColorScheme="dark" />
      </head>
      <body suppressHydrationWarning>
        <Providers>
          <AppLayout
            brand={brand}
            homeHref={routes.home}
            sidebarGroups={sidebarGroups}
            user={adminUser}
            profileMenu={profileMenu}
            texts={layoutTexts}
          >
            {children}
          </AppLayout>
        </Providers>
      </body>
    </html>
  );
}
