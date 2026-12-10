'use client';

import { SegmentedControl, type SegmentedControlProps } from '@mantine/core';

export type AppSegmentedProps = SegmentedControlProps;

export function AppSegmented(props: AppSegmentedProps) {
  return <SegmentedControl {...props} />;
}
