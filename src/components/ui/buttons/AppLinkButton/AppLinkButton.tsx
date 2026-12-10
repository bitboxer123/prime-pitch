'use client';

import Link from 'next/link';
import { Button, type ButtonProps } from '@mantine/core';
import { buttonVariantStyles, type AppButtonVariant } from '../AppButton';

export type AppLinkButtonProps = Omit<ButtonProps, 'variant' | 'color'> & {
  href: string;
  variant?: AppButtonVariant;
};

export function AppLinkButton({ href, variant = 'primary', ...props }: AppLinkButtonProps) {
  return <Button component={Link} href={href} {...buttonVariantStyles[variant]} {...props} />;
}
