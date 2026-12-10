'use client';

import { Checkbox, type CheckboxProps } from '@mantine/core';

export type AppCheckboxProps = CheckboxProps;

export function AppCheckbox(props: AppCheckboxProps) {
  return <Checkbox {...props} />;
}
