'use client';

import Link from 'next/link';
import { Burger, Group } from '@mantine/core';
import type { ReactNode } from 'react';
import { BrandLogo, type BrandLogoProps } from '../BrandLogo';
import classes from './AppHeader.module.css';

export type AppHeaderProps = {
  brand: BrandLogoProps & { name: string };
  homeHref: string;
  homeLabel: string;
  menuOpened: boolean;
  onMenuToggle: () => void;
  menuLabel: string;
  rightSection?: ReactNode;
};

export function AppHeader({
  brand,
  homeHref,
  homeLabel,
  menuOpened,
  onMenuToggle,
  menuLabel,
  rightSection,
}: AppHeaderProps) {
  return (
    <div className={classes.inner}>
      <Group gap="sm" wrap="nowrap">
        <Burger opened={menuOpened} onClick={onMenuToggle} hiddenFrom="md" size="sm" aria-label={menuLabel} />
        <Link href={homeHref} className={classes.logoLink} aria-label={`${brand.name} — ${homeLabel}`}>
          <BrandLogo first={brand.first} second={brand.second} logoSrc={brand.logoSrc} />
        </Link>
      </Group>

      {rightSection}
    </div>
  );
}
