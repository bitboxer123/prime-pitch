'use client';

import { Tooltip, type TooltipProps } from '@mantine/core';

export type AppTooltipProps = TooltipProps;

export function AppTooltip({ multiline, w, ...props }: AppTooltipProps) {
  return <Tooltip multiline={multiline} w={multiline ? (w ?? 240) : w} openDelay={150} {...props} />;
}
