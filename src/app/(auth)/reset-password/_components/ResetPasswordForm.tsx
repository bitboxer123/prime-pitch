'use client';

import { useState, type FormEvent } from 'react';
import { Stack } from '@mantine/core';
import { AuthCard, AuthResult } from '@/components/auth';
import { AppAlert, AppButton, AppLinkButton, AppPasswordInput } from '@/components/ui';
import { routes } from '@/config';
import { authCommonTexts, resetPasswordTexts } from '@/data/texts';
import { useForm } from '@/hooks';
import { authApi } from '@/lib/api/auth';
import { toApiError, type ApiError } from '@/lib/api/errors';
import { authErrorMessage, validationMessage } from '@/lib/messages';
import { validateNewPassword, validatePasswordConfirm } from '@/lib/validation';
import { BackToLogin, PasswordStrengthHint } from '../../_components';

const linkErrors = ['TOKEN_INVALID', 'TOKEN_EXPIRED'];

export function ResetPasswordForm({ token }: { token: string | null }) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<ApiError | null>(null);

  const form = useForm(
    { password: '', confirm: '' },
    {
      password: (value) => validationMessage(validateNewPassword(value)),
      confirm: (value, values) => validationMessage(validatePasswordConfirm(values.password, value)),
    },
  );

  const linkBroken = !token || (serverError && linkErrors.includes(serverError.code));

  if (linkBroken) {
    return (
      <AuthResult
        tone="error"
        title={resetPasswordTexts.invalid.title}
        description={authErrorMessage(serverError?.code ?? 'TOKEN_INVALID')}
      >
        <AppLinkButton href={routes.forgotPassword} fullWidth>
          {resetPasswordTexts.invalid.action}
        </AppLinkButton>
        <AppLinkButton href={routes.login} variant="ghost" fullWidth>
          {authCommonTexts.backToLogin}
        </AppLinkButton>
      </AuthResult>
    );
  }

  if (done) {
    return (
      <AuthResult
        tone="success"
        title={resetPasswordTexts.success.title}
        description={resetPasswordTexts.success.description}
      >
        <AppLinkButton href={routes.login} fullWidth>
          {resetPasswordTexts.success.action}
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
      await authApi.resetPassword({ token, password: form.values.password });
      setDone(true);
    } catch (error) {
      setServerError(toApiError(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard title={resetPasswordTexts.title} description={resetPasswordTexts.description} footer={<BackToLogin />}>
      <form noValidate onSubmit={submit}>
        <Stack gap="md">
          {serverError && <AppAlert tone="error">{authErrorMessage(serverError.code)}</AppAlert>}
          <Stack gap="xs">
            <AppPasswordInput
              label={authCommonTexts.newPasswordLabel}
              placeholder={authCommonTexts.passwordPlaceholder}
              autoComplete="new-password"
              value={form.values.password}
              onChange={(event) => form.setField('password', event.currentTarget.value)}
              onBlur={() => form.blurField('password')}
              error={form.errors.password}
              disabled={submitting}
              showLabel={authCommonTexts.showPassword}
              hideLabel={authCommonTexts.hidePassword}
              autoFocus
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
          <AppButton type="submit" fullWidth loading={submitting}>
            {resetPasswordTexts.submit}
          </AppButton>
        </Stack>
      </form>
    </AuthCard>
  );
}
