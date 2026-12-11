'use client';

import { AppButton, AppLinkButton, EmptyState, type IconName } from '@/components/ui';

export type PanelEmptyProps = {
  icon: IconName;
  title: string;
  description?: string;
  action?: { label: string; href?: string; onClick?: () => void };
};

export function PanelEmpty({ icon, title, description, action }: PanelEmptyProps) {
  let button = null;
  if (action?.href) {
    button = (
      <AppLinkButton href={action.href} size="xs" variant="secondary">
        {action.label}
      </AppLinkButton>
    );
  } else if (action?.onClick) {
    button = (
      <AppButton size="xs" variant="secondary" onClick={action.onClick}>
        {action.label}
      </AppButton>
    );
  }

  return <EmptyState compact icon={icon} title={title} description={description} action={button} />;
}
