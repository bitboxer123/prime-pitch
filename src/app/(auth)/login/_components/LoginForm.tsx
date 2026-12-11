'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { Anchor, Group, Stack, Text } from '@mantine/core';
import { AuthCard } from '@/components/auth';
import { AppAlert, AppButton, AppCheckbox, AppCodeInput, AppPasswordInput, AppTextInput } from '@/components/ui';
import { authConfig, routes } from '@/config';
import { authCommonTexts, loginTexts } from '@/data/texts';
import { useAuthDemo, useForm } from '@/hooks';
import { authApi } from '@/lib/api/auth';
import { toApiError, type ApiError } from '@/lib/api/errors';
import { clearMockSessionCookie } from '@/lib/auth/sessionCookie';
import { authErrorMessage, validationMessage } from '@/lib/messages';
import { validateCode, validateEmail, validateRequired } from '@/lib/validation';

type LoginFormProps = {
  redirectTo: string;
  sessionExpired: boolean;
  fromProtectedPage: boolean;
};

export function LoginForm({ redirectTo, sessionExpired, fromProtectedPage }: LoginFormProps) {
  const router = useRouter();
  const { registrationOpen } = useAuthDemo();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<ApiError | null>(null);
  const [challengeId, setChallengeId] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);

  const form = useForm(
    { email: '', password: '', remember: true },
    {
      email: (value) => validationMessage(validateEmail(value)),
      password: (value) => validationMessage(validateRequired(value)),
    },
  );

  useEffect(() => {
    if (sessionExpired && authConfig.useMockApi) clearMockSessionCookie();
  }, [sessionExpired]);

  const finish = () => {
    router.replace(redirectTo);
    router.refresh();
  };

  const submitCredentials = async (event: FormEvent) => {
    event.preventDefault();
    setServerError(null);
    if (!form.validate()) return;

    setSubmitting(true);
    try {
      const response = await authApi.login(form.values);
      if (response.status === 'two_factor_required') {
        setChallengeId(response.challengeId);
        setSubmitting(false);
        return;
      }
      finish();
    } catch (error) {
      setServerError(toApiError(error));
      setSubmitting(false);
    }
  };

  const submitCode = async (event: FormEvent) => {
    event.preventDefault();
    setServerError(null);
    const error = validationMessage(validateCode(code));
    setCodeError(error);
    if (error || !challengeId) return;

    setSubmitting(true);
    try {
      await authApi.verifyTwoFactor({ challengeId, code, remember: form.values.remember });
      finish();
    } catch (error) {
      setServerError(toApiError(error));
      setSubmitting(false);
    }
  };

  const serverAlert = serverError && (
    <AppAlert tone="error">
      {authErrorMessage(serverError.code)}
      {serverError.code === 'EMAIL_NOT_VERIFIED' && (
        <>
          {' '}
          <Anchor
            component={Link}
            href={`${routes.verifyEmail}?email=${encodeURIComponent(form.values.email)}`}
            size="sm"
          >
            {loginTexts.resendVerification}
          </Anchor>
        </>
      )}
    </AppAlert>
  );

  if (challengeId) {
    return (
      <AuthCard title={loginTexts.twoFactor.title} description={loginTexts.twoFactor.description}>
        <form noValidate onSubmit={submitCode}>
          <Stack gap="md">
            {serverAlert}
            <AppCodeInput
              label={loginTexts.twoFactor.codeLabel}
              value={code}
              onChange={(value) => {
                setCode(value);
                if (codeError) setCodeError(validationMessage(validateCode(value)));
              }}
              error={codeError ?? undefined}
              autoFocus
            />
            <AppButton type="submit" fullWidth loading={submitting}>
              {loginTexts.twoFactor.submit}
            </AppButton>
            <AppButton
              variant="ghost"
              fullWidth
              disabled={submitting}
              onClick={() => {
                setChallengeId(null);
                setCode('');
                setServerError(null);
              }}
            >
              {loginTexts.twoFactor.back}
            </AppButton>
          </Stack>
        </form>
      </AuthCard>
    );
  }

  const footer = registrationOpen ? (
    <>
      {loginTexts.noAccount} <Link href={routes.register}>{loginTexts.register}</Link>
    </>
  ) : (
    <Text size="sm" c="dimmed">
      {loginTexts.inviteOnly}
    </Text>
  );

  return (
    <AuthCard title={loginTexts.title} description={loginTexts.description} footer={footer}>
      <form noValidate onSubmit={submitCredentials}>
        <Stack gap="md">
          {!serverError && (sessionExpired || fromProtectedPage) && (
            <AppAlert tone="info">{sessionExpired ? loginTexts.sessionExpired : loginTexts.loginRequired}</AppAlert>
          )}
          {serverAlert}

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

          <AppPasswordInput
            label={authCommonTexts.passwordLabel}
            autoComplete="current-password"
            value={form.values.password}
            onChange={(event) => form.setField('password', event.currentTarget.value)}
            onBlur={() => form.blurField('password')}
            error={form.errors.password}
            disabled={submitting}
            showLabel={authCommonTexts.showPassword}
            hideLabel={authCommonTexts.hidePassword}
          />

          <Group justify="space-between" gap="xs">
            <AppCheckbox
              label={loginTexts.remember}
              checked={form.values.remember}
              onChange={(event) => form.setField('remember', event.currentTarget.checked)}
              disabled={submitting}
            />
            <Anchor component={Link} href={routes.forgotPassword} size="sm" fw={600}>
              {loginTexts.forgot}
            </Anchor>
          </Group>

          <AppButton type="submit" fullWidth loading={submitting}>
            {loginTexts.submit}
          </AppButton>
        </Stack>
      </form>
    </AuthCard>
  );
}
