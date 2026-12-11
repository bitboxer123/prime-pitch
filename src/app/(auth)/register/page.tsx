'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Stack } from '@mantine/core';
import { AuthCard, AuthResult } from '@/components/auth';
import { AppAlert, AppButton, AppLinkButton, AppPasswordInput, AppTextInput } from '@/components/ui';
import { routes } from '@/config';
import { authCommonTexts, registerTexts } from '@/data/texts';
import { useAuthDemo, useForm } from '@/hooks';
import { authApi } from '@/lib/api/auth';
import { toApiError, type ApiError } from '@/lib/api/errors';
import { authErrorMessage, validationMessage } from '@/lib/messages';
import {
  validateEmail,
  validateName,
  validateNewPassword,
  validatePasswordConfirm,
  validateTerms,
} from '@/lib/validation';
import type { AuthErrorCode } from '@/types';
import { PasswordStrengthHint, TermsCheckbox } from '../_components';

export default function RegisterPage() {
  const router = useRouter();
  const { registrationOpen } = useAuthDemo();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<ApiError | null>(null);

  const form = useForm(
    { name: '', email: '', password: '', confirm: '', acceptTerms: false },
    {
      name: (value) => validationMessage(validateName(value)),
      email: (value) => validationMessage(validateEmail(value)),
      password: (value) => validationMessage(validateNewPassword(value)),
      confirm: (value, values) => validationMessage(validatePasswordConfirm(values.password, value)),
      acceptTerms: (value) => validationMessage(validateTerms(value)),
    },
  );

  if (!registrationOpen) {
    return (
      <AuthResult
        tone="info"
        icon="lock"
        title={registerTexts.closed.title}
        description={registerTexts.closed.description}
      >
        <AppLinkButton href={routes.login} fullWidth>
          {registerTexts.closed.action}
        </AppLinkButton>
      </AuthResult>
    );
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setServerError(null);
    if (!form.validate()) return;

    setSubmitting(true);
    try {
      const { email } = await authApi.register({
        name: form.values.name.trim(),
        email: form.values.email.trim(),
        password: form.values.password,
        acceptTerms: form.values.acceptTerms,
      });
      router.push(`${routes.verifyEmail}?email=${encodeURIComponent(email)}&sent=1`);
    } catch (error) {
      const apiError = toApiError(error);
      if (apiError.fieldErrors?.email) {
        form.setFieldErrors({ email: authErrorMessage(apiError.fieldErrors.email as AuthErrorCode) });
      } else {
        setServerError(apiError);
      }
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title={registerTexts.title}
      description={registerTexts.description}
      footer={
        <>
          {registerTexts.haveAccount} <Link href={routes.login}>{registerTexts.login}</Link>
        </>
      }
    >
      <form noValidate onSubmit={submit}>
        <Stack gap="md">
          {serverError && <AppAlert tone="error">{authErrorMessage(serverError.code)}</AppAlert>}

          <AppTextInput
            label={authCommonTexts.nameLabel}
            placeholder={authCommonTexts.namePlaceholder}
            autoComplete="name"
            value={form.values.name}
            onChange={(event) => form.setField('name', event.currentTarget.value)}
            onBlur={() => form.blurField('name')}
            error={form.errors.name}
            disabled={submitting}
            autoFocus
          />
          <AppTextInput
            label={authCommonTexts.emailLabel}
            placeholder={authCommonTexts.emailPlaceholder}
            type="email"
            autoComplete="email"
            value={form.values.email}
            onChange={(event) => form.setField('email', event.currentTarget.value)}
            onBlur={() => form.blurField('email')}
            error={form.errors.email}
            disabled={submitting}
          />
          <Stack gap="xs">
            <AppPasswordInput
              label={authCommonTexts.passwordLabel}
              placeholder={authCommonTexts.passwordPlaceholder}
              autoComplete="new-password"
              value={form.values.password}
              onChange={(event) => form.setField('password', event.currentTarget.value)}
              onBlur={() => form.blurField('password')}
              error={form.errors.password}
              disabled={submitting}
              showLabel={authCommonTexts.showPassword}
              hideLabel={authCommonTexts.hidePassword}
            />
            <PasswordStrengthHint password={form.values.password} />
          </Stack>
          <AppPasswordInput
            label={authCommonTexts.confirmPasswordLabel}
            autoComplete="new-password"
            value={form.values.confirm}
            onChange={(event) => form.setField('confirm', event.currentTarget.value)}
            onBlur={() => form.blurField('confirm')}
            error={form.errors.confirm}
            disabled={submitting}
            showLabel={authCommonTexts.showPassword}
            hideLabel={authCommonTexts.hidePassword}
          />
          <TermsCheckbox
            checked={form.values.acceptTerms}
            onChange={(checked) => form.setField('acceptTerms', checked)}
            error={form.errors.acceptTerms}
            disabled={submitting}
          />

          <AppButton type="submit" fullWidth loading={submitting}>
            {registerTexts.submit}
          </AppButton>
        </Stack>
      </form>
    </AuthCard>
  );
}
