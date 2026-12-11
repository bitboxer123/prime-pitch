'use client';

import { PasswordStrength } from '@/components/ui';
import { passwordStrengthTexts } from '@/data/texts';
import { getPasswordChecks, getPasswordScore } from '@/lib/validation';

export function PasswordStrengthHint({ password }: { password: string }) {
  const checks = getPasswordChecks(password);
  const score = getPasswordScore(password);

  return (
    <PasswordStrength
      score={score}
      label={passwordStrengthTexts.label}
      levelLabel={passwordStrengthTexts.levels[score]}
      rules={(Object.keys(checks) as (keyof typeof checks)[]).map((key) => ({
        label: passwordStrengthTexts.rules[key],
        met: checks[key],
      }))}
    />
  );
}
