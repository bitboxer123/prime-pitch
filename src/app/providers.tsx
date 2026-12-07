'use client';

/**
 * Провайдер темы. Оборачивает весь сайт, чтобы любой компонент Mantine
 * получил наши цвета, шрифты и размеры.
 * Файл помечен 'use client', потому что тема содержит функции,
 * а их нельзя передать из серверного компонента (layout.tsx) напрямую.
 */
import { MantineProvider } from '@mantine/core';
import type { ReactNode } from 'react';
import { cssVariablesResolver, theme } from '@/theme/theme';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MantineProvider
      theme={theme}
      cssVariablesResolver={cssVariablesResolver}
      defaultColorScheme="dark"
      forceColorScheme="dark"
    >
      {children}
    </MantineProvider>
  );
}
