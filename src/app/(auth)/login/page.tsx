import { SESSION_EXPIRED_PARAM, routes } from '@/config';
import { getSafeRedirect } from '@/lib/auth/redirect';
import { LoginForm } from './_components/LoginForm';

type LoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const next = typeof params.next === 'string' ? params.next : undefined;

  return (
    <LoginForm
      redirectTo={getSafeRedirect(next)}
      sessionExpired={SESSION_EXPIRED_PARAM in params}
      fromProtectedPage={Boolean(next) && next !== routes.home}
    />
  );
}
