'use client';

import { Checkbox, Stack, type CheckboxProps } from '@mantine/core';

export type AppCheckboxProps = CheckboxProps;

/**
 * Чекбокс.
 * Пример: <AppCheckbox label="Показывать только live" />
 */
export function AppCheckbox(props: AppCheckboxProps) {
  return <Checkbox {...props} />;
}

export type AppCheckboxGroupProps = {
  label?: string;
  description?: string;
  error?: string;
  options: { value: string; label: string; disabled?: boolean }[];
  value: string[];
  onChange: (value: string[]) => void;
};

/**
 * Группа чекбоксов: выбрать несколько пунктов из списка.
 * Пример: <AppCheckboxGroup label="Турниры" options={[...]} value={selected} onChange={setSelected} />
 */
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
