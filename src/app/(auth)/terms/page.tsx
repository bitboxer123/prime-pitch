import { AuthResult } from '@/components/auth';
import { AppLinkButton } from '@/components/ui';
import { routes } from '@/config';
import { legalTexts } from '@/data/texts';

export default function TermsPage() {
  return (
    <AuthResult tone="info" icon="shield" title={legalTexts.terms.title} description={legalTexts.terms.description}>
      <AppLinkButton href={routes.login} variant="secondary" fullWidth>
        {legalTexts.back}
      </AppLinkButton>
    </AuthResult>
  );
}
