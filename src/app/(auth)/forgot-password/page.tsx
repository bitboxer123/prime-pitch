'use client';

import { useState, type FormEvent } from 'react';
import { Stack, Text } from '@mantine/core';
import { AuthCard, AuthResult } from '@/components/auth';
import { AppAlert, AppButton, AppLinkButton, AppTextInput } from '@/components/ui';
import { authConfig, routes } from '@/config';
import { authCommonTexts, forgotPasswordTexts, verifyEmailTexts } from '@/data/texts';
import { useCooldown, useForm } from '@/hooks';
import { authApi } from '@/lib/api/auth';
import { toApiError, type ApiError } from '@/lib/api/errors';
import { authErrorMessage, validationMessage } from '@/lib/messages';
import { fillTemplate, validateEmail } from '@/lib/validation';
import { BackToLogin } from '../_components';

export default function ForgotPasswordPage() {
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [serverError, setServerError] = useState<ApiError | null>(null);
  const cooldown = useCooldown();

  const form = useForm({ email: '' }, { email: (value) => validationMessage(validateEmail(value)) });

  const send = async () => {
    setServerError(null);
    setSubmitting(true);
    try {
      const email = form.values.email.trim();
      await authApi.forgotPassword({ email });
      setSentTo(email);
      cooldown.start(authConfig.resendCooldownSeconds);
    } catch (error) {
      setServerError(toApiError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (form.validate()) void send();
  };

  if (sentTo) {
    return (
      <AuthResult
        tone="success"
        icon="inbox"
        title={forgotPasswordTexts.success.title}
        description={fillTemplate(forgotPasswordTexts.success.description, { email: sentTo })}
      >
        <Text size="xs" c="dimmed">
          {forgotPasswordTexts.success.hint}
        </Text>
        {serverError && <AppAlert tone="error">{authErrorMessage(serverError.code)}</AppAlert>}
        <AppButton variant="secondary" fullWidth loading={submitting} disabled={cooldown.active} onClick={send}>
          {cooldown.active
            ? fillTemplate(verifyEmailTexts.resendIn, { seconds: cooldown.secondsLeft })
            : forgotPasswordTexts.success.resend}
        </AppButton>
        <AppLinkButton href={routes.login} variant="ghost" fullWidth>
          {authCommonTexts.backToLogin}
        </AppLinkButton>
      </AuthResult>
    );
  }

  return (
    <AuthCard title={forgotPasswordTexts.title} description={forgotPasswordTexts.description} footer={<BackToLogin />}>
      <form noValidate onSubmit={submit}>
        <Stack gap="md">
          {serverError && <AppAlert tone="error">{authErrorMessage(serverError.code)}</AppAlert>}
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
            autoFocus
          />
          <AppButton type="submit" fullWidth loading={submitting}>
            {forgotPasswordTexts.submit}
          </AppButton>
        </Stack>
      </form>
    </AuthCard>
  );
}
