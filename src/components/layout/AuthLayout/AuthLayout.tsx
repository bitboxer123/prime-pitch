import Link from 'next/link';
import type { ReactNode } from 'react';
import { BrandLogo, type BrandLogoProps } from '../BrandLogo';
import classes from './AuthLayout.module.css';

export type AuthLayoutProps = {
  brand: BrandLogoProps & { name: string };
  homeHref: string;
  tagline: string;
  footer: string;
  children: ReactNode;
};

export function AuthLayout({ brand, homeHref, tagline, footer, children }: AuthLayoutProps) {
  return (
    <div className={classes.root}>
      <header className={classes.header}>
        <Link href={homeHref} className={classes.logoLink} aria-label={brand.name}>
          <BrandLogo first={brand.first} second={brand.second} logoSrc={brand.logoSrc} size={36} />
        </Link>
        <p className={classes.tagline}>{tagline}</p>
      </header>

      <main className={classes.main}>{children}</main>

      <footer className={classes.footer}>{footer}</footer>
    </div>
  );
}
