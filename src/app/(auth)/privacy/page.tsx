import { AuthResult } from '@/components/auth';
import { AppLinkButton } from '@/components/ui';
import { routes } from '@/config';
import { legalTexts } from '@/data/texts';

export default function PrivacyPage() {
  return (
    <AuthResult tone="info" icon="shield" title={legalTexts.privacy.title} description={legalTexts.privacy.description}>
      <AppLinkButton href={routes.login} variant="secondary" fullWidth>
        {legalTexts.back}
      </AppLinkButton>
    </AuthResult>
  );
}
