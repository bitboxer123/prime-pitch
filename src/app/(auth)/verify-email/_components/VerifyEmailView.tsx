'use client';

import { useEffect, useState } from 'react';
import { AuthResult } from '@/components/auth';
import { AppAlert, AppButton, AppLinkButton } from '@/components/ui';
import { authConfig, routes } from '@/config';
import { authCommonTexts, verifyEmailTexts } from '@/data/texts';
import { useCooldown } from '@/hooks';
import { authApi } from '@/lib/api/auth';
import { toApiError, type ApiError } from '@/lib/api/errors';
import { authErrorMessage } from '@/lib/messages';
import { fillTemplate } from '@/lib/validation';

type VerifyEmailViewProps = {
  token: string | null;
  email: string | null;
  /** Письмо только что отправлено (после регистрации) — повтор доступен через минуту */
  justSent: boolean;
};

type VerifyStatus = 'loading' | 'success' | 'error';

export function VerifyEmailView({ token, email, justSent }: VerifyEmailViewProps) {
  if (token) return <TokenCheck token={token} />;
  return <CheckInbox email={email} justSent={justSent} />;
}

function TokenCheck({ token }: { token: string }) {
  const [status, setStatus] = useState<VerifyStatus>('loading');
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    let cancelled = false;
    authApi
      .verifyEmail({ token })
      .then(() => !cancelled && setStatus('success'))
      .catch((reason) => {
        if (cancelled) return;
        setError(toApiError(reason));
        setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  if (status === 'loading') return <AuthResult tone="loading" title={verifyEmailTexts.verifying} />;

  if (status === 'success') {
    return (
      <AuthResult
        tone="success"
        title={verifyEmailTexts.success.title}
        description={verifyEmailTexts.success.description}
      >
        <AppLinkButton href={routes.login} fullWidth>
          {verifyEmailTexts.success.action}
        </AppLinkButton>
      </AuthResult>
    );
  }

  return (
    <AuthResult
      tone="error"
      title={verifyEmailTexts.invalid.title}
      description={authErrorMessage(error?.code ?? 'TOKEN_INVALID')}
    >
      <AppLinkButton href={routes.login} fullWidth>
        {verifyEmailTexts.invalid.action}
      </AppLinkButton>
    </AuthResult>
  );
}

function CheckInbox({ email, justSent }: { email: string | null; justSent: boolean }) {
  const cooldown = useCooldown();
  const [sending, setSending] = useState(false);
  const [resent, setResent] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const { start } = cooldown;

  useEffect(() => {
    if (justSent) start(authConfig.resendCooldownSeconds);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const resend = async () => {
    if (!email) return;
    setSending(true);
    setError(null);
    setResent(false);
    try {
      await authApi.resendVerification({ email });
      setResent(true);
      cooldown.start(authConfig.resendCooldownSeconds);
    } catch (reason) {
      setError(toApiError(reason));
    } finally {
      setSending(false);
    }
  };

  const description = email
    ? fillTemplate(verifyEmailTexts.description, { email })
    : verifyEmailTexts.descriptionNoEmail;

  return (
    <AuthResult tone="info" icon="inbox" title={verifyEmailTexts.title} description={description}>
      {resent && <AppAlert tone="success">{verifyEmailTexts.resent}</AppAlert>}
      {error && <AppAlert tone="error">{authErrorMessage(error.code)}</AppAlert>}
      {email && (
        <AppButton variant="secondary" fullWidth loading={sending} disabled={cooldown.active} onClick={resend}>
          {cooldown.active
            ? fillTemplate(verifyEmailTexts.resendIn, { seconds: cooldown.secondsLeft })
            : verifyEmailTexts.resend}
        </AppButton>
      )}
      <AppLinkButton href={routes.login} variant="ghost" fullWidth>
        {authCommonTexts.backToLogin}
      </AppLinkButton>
    </AuthResult>
  );
}
