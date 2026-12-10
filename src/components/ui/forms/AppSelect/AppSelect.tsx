'use client';

import { Loader, Select, type SelectProps } from '@mantine/core';

export type AppSelectProps = SelectProps & {
  loading?: boolean;
};

export function AppSelect({ loading, rightSection, ...props }: AppSelectProps) {
  return (
    <Select
      checkIconPosition="right"
      allowDeselect={false}
      comboboxProps={{ shadow: 'lg', transitionProps: { transition: 'pop', duration: 150 } }}
      rightSection={loading ? <Loader size="xs" /> : rightSection}
      aria-busy={loading || undefined}
      {...props}
    />
  );
}
