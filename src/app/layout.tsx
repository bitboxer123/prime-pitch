// Порядок импортов важен: сначала базовые стили Mantine, потом наши.
import '@mantine/core/styles.css';
import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import { Inter, Unbounded } from 'next/font/google';
import { AppHeader } from '@/components/layout/AppHeader';
import { brand } from '@/config/brand';
import { Providers } from './providers';

// Шрифт для обычного текста
const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-body',
  display: 'swap',
});

// Шрифт для заголовков и цифр счёта — широкий, "спортивный"
const unbounded = Unbounded({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${brand.name} — ${brand.tagline}`,
  description: 'Матчи, турнирная таблица, статистика и UI Kit проекта',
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
      <body>
        <Providers>
          <AppHeader />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
