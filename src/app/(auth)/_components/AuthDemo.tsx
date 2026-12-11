'use client';

import { AuthDemoPanel } from '@/components/auth';
import { routes } from '@/config';
import { mockTokens, mockUsers } from '@/data/mock/users';
import { authDemoTexts } from '@/data/texts';
import { useAuthDemo } from '@/hooks';
import { fillTemplate } from '@/lib/validation';

const links = [
  { label: authDemoTexts.links.reset, href: `${routes.resetPassword}?token=${mockTokens.resetValid}` },
  { label: authDemoTexts.links.resetExpired, href: `${routes.resetPassword}?token=${mockTokens.resetExpired}` },
  { label: authDemoTexts.links.verify, href: `${routes.verifyEmail}?token=${mockTokens.verifyValid}` },
  { label: authDemoTexts.links.inviteAdmin, href: `${routes.invite}?token=invite-admin` },
  { label: authDemoTexts.links.inviteUser, href: `${routes.invite}?token=invite-user` },
  { label: authDemoTexts.links.inviteExpired, href: `${routes.invite}?token=invite-expired` },
];

const accounts = mockUsers.map((user) => ({ label: user.name, email: user.email, password: user.password }));

export function AuthDemo() {
  const { enabled, settings, update } = useAuthDemo();
  if (!enabled) return null;

  return (
    <AuthDemoPanel
      texts={authDemoTexts}
      serverDown={settings.serverDown}
      openRegistration={settings.openRegistration}
      onChange={update}
      accounts={accounts}
      links={links}
      note={fillTemplate(authDemoTexts.twoFactorCode, { code: mockTokens.twoFactorCode })}
    />
  );
}
