import type { ReactNode } from 'react';
import { AuthLayout } from '@/components/layout';
import { brand, routes } from '@/config';
import { authCommonTexts } from '@/data/texts';
import { AuthDemo } from './_components';

export default function AuthGroupLayout({ children }: { children: ReactNode }) {
  return (
    <AuthLayout
      brand={brand}
      homeHref={routes.login}
      tagline={authCommonTexts.layoutTagline}
      footer={authCommonTexts.footer}
    >
      {children}
      <AuthDemo />
    </AuthLayout>
  );
}
