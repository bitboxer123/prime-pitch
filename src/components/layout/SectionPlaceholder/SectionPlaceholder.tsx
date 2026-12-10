'use client';

import { Container, List, Stack, Text, Title } from '@mantine/core';
import { AppLinkButton, Icon, Panel, StatusBadge, type IconName } from '@/components/ui';
import classes from './SectionPlaceholder.module.css';

export type SectionPlaceholderProps = {
  title: string;
  description: string;
  icon: IconName;
  soonLabel: string;
  featuresTitle: string;
  features: string[];
  backHref: string;
  backLabel: string;
};

export function SectionPlaceholder({
  title,
  description,
  icon,
  soonLabel,
  featuresTitle,
  features,
  backHref,
  backLabel,
}: SectionPlaceholderProps) {
  return (
    <Container size="md" py="xl">
      <Panel>
        <Stack align="center" gap="md" py="lg" className={classes.content}>
          <span className={classes.icon}>
            <Icon name={icon} size={28} />
          </span>
          <StatusBadge status="soon" label={soonLabel} />
          <Title order={2}>{title}</Title>
          <Text c="dimmed" maw={480}>
            {description}
          </Text>

          <div className={classes.features}>
            <Text fw={700} size="sm" mb="xs">
              {featuresTitle}
            </Text>
            <List size="sm" spacing={6} c="dimmed">
              {features.map((feature) => (
                <List.Item key={feature}>{feature}</List.Item>
              ))}
            </List>
          </div>

          <AppLinkButton href={backHref} variant="secondary" leftSection={<Icon name="chevronLeft" size={16} />}>
            {backLabel}
          </AppLinkButton>
        </Stack>
      </Panel>
    </Container>
  );
}
