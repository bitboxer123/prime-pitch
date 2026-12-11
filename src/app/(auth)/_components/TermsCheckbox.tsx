'use client';

import Link from 'next/link';
import { Anchor } from '@mantine/core';
import { AppCheckbox } from '@/components/ui';
import { routes } from '@/config';
import { authCommonTexts } from '@/data/texts';

type TermsCheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  disabled?: boolean;
};

export function TermsCheckbox({ checked, onChange, error, disabled }: TermsCheckboxProps) {
  return (
    <AppCheckbox
      checked={checked}
      onChange={(event) => onChange(event.currentTarget.checked)}
      error={error}
      disabled={disabled}
      label={
        <>
          {authCommonTexts.termsPrefix}{' '}
          <Anchor component={Link} href={routes.terms} target="_blank" size="sm">
            {authCommonTexts.termsLink}
          </Anchor>{' '}
          {authCommonTexts.termsJoin}{' '}
          <Anchor component={Link} href={routes.privacy} target="_blank" size="sm">
            {authCommonTexts.privacyLink}
          </Anchor>
        </>
      }
    />
  );
}
