'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { Stack } from '@mantine/core';
import { AuthCard, AuthResult } from '@/components/auth';
import { AppAlert, AppButton, AppLinkButton, AppPasswordInput, AppTextInput } from '@/components/ui';
import { routes } from '@/config';
import { authCommonTexts, inviteTexts, roleLabels } from '@/data/texts';
import { useForm } from '@/hooks';
import { authApi } from '@/lib/api/auth';
import { toApiError, type ApiError } from '@/lib/api/errors';
import { authErrorMessage, validationMessage } from '@/lib/messages';
import {
  fillTemplate,
  validateName,
  validateNewPassword,
  validatePasswordConfirm,
  validateTerms,
} from '@/lib/validation';
import type { Invite } from '@/types';
import { PasswordStrengthHint, TermsCheckbox } from '../../_components';

const inviteErrors = ['INVITE_INVALID', 'INVITE_EXPIRED', 'EMAIL_TAKEN'];

export function InviteForm({ token }: { token: string | null }) {
  const router = useRouter();
  const [invite, setInvite] = useState<Invite | null>(null);
  const [loadError, setLoadError] = useState<ApiError | null>(null);
  const [submitError, setSubmitError] = useState<ApiError | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm(
    { name: '', password: '', confirm: '', acceptTerms: false },
    {
      name: (value) => validationMessage(validateName(value)),
      password: (value) => validationMessage(validateNewPassword(value)),
      confirm: (value, values) => validationMessage(validatePasswordConfirm(values.password, value)),
      acceptTerms: (value) => validationMessage(validateTerms(value)),
    },
  );

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    authApi
      .getInvite(token)
      .then((data) => !cancelled && setInvite(data))
      .catch((reason) => !cancelled && setLoadError(toApiError(reason)));
    return () => {
      cancelled = true;
    };
  }, [token]);

  const submitBrokeInvite = submitError && inviteErrors.includes(submitError.code);
  const brokenInvite = submitBrokeInvite ? submitError : loadError;

  if (!token || brokenInvite) {
    const code = brokenInvite?.code ?? 'INVITE_INVALID';
    return (
      <AuthResult tone="error" title={inviteTexts.invalid.title} description={authErrorMessage(code)}>
        {code === 'SERVER_UNAVAILABLE' && (
          <AppButton fullWidth onClick={() => window.location.reload()}>
            {authCommonTexts.retry}
          </AppButton>
        )}
        <AppLinkButton href={routes.login} variant={code === 'SERVER_UNAVAILABLE' ? 'ghost' : 'primary'} fullWidth>
          {inviteTexts.invalid.action}
        </AppLinkButton>
      </AuthResult>
    );
  }

  if (!invite) return <AuthResult tone="loading" title={inviteTexts.loading} />;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);
    if (!form.validate()) return;

    setSubmitting(true);
    try {
      await authApi.acceptInvite({
        token,
        name: form.values.name.trim(),
        password: form.values.password,
        acceptTerms: form.values.acceptTerms,
      });
      router.replace(routes.home);
      router.refresh();
    } catch (error) {
      setSubmitError(toApiError(error));
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title={inviteTexts.title}
      description={fillTemplate(inviteTexts.description, {
        invitedBy: invite.invitedBy,
        role: roleLabels[invite.role],
      })}
    >
      <form noValidate onSubmit={submit}>
        <Stack gap="md">
          {submitError && <AppAlert tone="error">{authErrorMessage(submitError.code)}</AppAlert>}
          <AppTextInput
            label={authCommonTexts.emailLabel}
            description={inviteTexts.emailHint}
            value={invite.email}
            readOnly
          />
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
            {inviteTexts.submit}
          </AppButton>
        </Stack>
      </form>
    </AuthCard>
  );
}
