import { InviteForm } from './_components/InviteForm';

type InvitePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function InvitePage({ searchParams }: InvitePageProps) {
  const { token } = await searchParams;
  return <InviteForm token={typeof token === 'string' ? token : null} />;
}
