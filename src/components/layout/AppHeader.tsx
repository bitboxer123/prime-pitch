'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container, Group } from '@mantine/core';
import { brand } from '@/config/brand';
import { BrandLogo } from './BrandLogo';
import classes from './AppHeader.module.css';

const links = [
  { href: '/', label: 'Обзор' },
  { href: '/ui-kit', label: 'UI Kit' },
];

/** Верхняя панель сайта: логотип и вкладки "Обзор" / "UI Kit". */
export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className={classes.header}>
      <Container size="xl" className={classes.inner}>
        <Link href="/" className={classes.logo} aria-label={`${brand.name} — на главную`}>
          <BrandLogo />
        </Link>

        <nav aria-label="Основная навигация">
          <Group gap={4} wrap="nowrap">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={classes.link}
                  data-active={isActive || undefined}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </Group>
        </nav>
      </Container>
    </header>
  );
}
