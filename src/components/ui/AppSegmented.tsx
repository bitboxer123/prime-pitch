'use client';

import { SegmentedControl, type SegmentedControlProps } from '@mantine/core';

export type AppSegmentedProps = SegmentedControlProps;

/**
 * Переключатель-фильтр "один из нескольких": Все / Дома / В гостях.
 * Пример: <AppSegmented data={['Все', 'Дома', 'В гостях']} value={side} onChange={setSide} />
 */
export function AppSegmented(props: AppSegmentedProps) {
  return <SegmentedControl {...props} />;
}
