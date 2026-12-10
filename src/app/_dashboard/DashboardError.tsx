'use client';

import { AppButton, AppAlert, Icon, Panel } from '@/components/ui';
import type { DashboardTexts } from '@/data/texts';

type DashboardErrorProps = {
  texts: DashboardTexts['error'];
  onRetry: () => void;
};

export function DashboardError({ texts, onRetry }: DashboardErrorProps) {
  return (
    <Panel>
      <AppAlert tone="error" title={texts.title}>
        {texts.description}
      </AppAlert>
      <AppButton variant="secondary" mt="md" onClick={onRetry} leftSection={<Icon name="refresh" size={16} />}>
        {texts.retry}
      </AppButton>
    </Panel>
  );
}
