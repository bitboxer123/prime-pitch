'use client';

import { Checkbox, Stack } from '@mantine/core';

export type CheckboxOption = { value: string; label: string; disabled?: boolean };

export type AppCheckboxGroupProps = {
  label?: string;
  description?: string;
  error?: string;
  options: CheckboxOption[];
  value: string[];
  onChange: (value: string[]) => void;
};

export function AppCheckboxGroup({ label, description, error, options, value, onChange }: AppCheckboxGroupProps) {
  return (
    <Checkbox.Group label={label} description={description} error={error} value={value} onChange={onChange}>
      <Stack gap="xs" mt="xs">
        {options.map((option) => (
          <Checkbox key={option.value} value={option.value} label={option.label} disabled={option.disabled} />
        ))}
      </Stack>
    </Checkbox.Group>
  );
}
