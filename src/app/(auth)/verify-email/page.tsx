import { VerifyEmailView } from './_components/VerifyEmailView';

type VerifyEmailPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
  const { token, email, sent } = await searchParams;

  return (
    <VerifyEmailView
      token={typeof token === 'string' ? token : null}
      email={typeof email === 'string' ? email : null}
      justSent={sent === '1'}
    />
  );
}
