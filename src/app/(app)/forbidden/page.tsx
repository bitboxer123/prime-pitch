import { AuthResult } from '@/components/auth';
import { AppLinkButton } from '@/components/ui';
import { routes } from '@/config';
import { forbiddenTexts } from '@/data/texts';

export default function ForbiddenPage() {
  return (
    <div style={{ maxWidth: '28rem', margin: '10vh auto', padding: '0 var(--mantine-spacing-md)' }}>
      <AuthResult tone="error" icon="lock" title={forbiddenTexts.title} description={forbiddenTexts.description}>
        <AppLinkButton href={routes.home} fullWidth>
          {forbiddenTexts.action}
        </AppLinkButton>
      </AuthResult>
    </div>
  );
}
