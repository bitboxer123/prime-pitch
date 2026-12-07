'use client';

import { Loader, Select, type SelectProps } from '@mantine/core';

export type AppSelectProps = SelectProps & {
  /** Список ещё загружается */
  loading?: boolean;
};

/**
 * Выпадающий список проекта.
 * Пример: <AppSelect label="Сезон" data={['2025/26', '2026/27']} />
 */
export function AppSelect({ loading, rightSection, ...props }: AppSelectProps) {
  return (
    <Select
      checkIconPosition="right"
      allowDeselect={false}
      nothingFoundMessage="Ничего не найдено"
      comboboxProps={{ shadow: 'lg', transitionProps: { transition: 'pop', duration: 150 } }}
      rightSection={loading ? <Loader size="xs" /> : rightSection}
      aria-busy={loading || undefined}
      {...props}
    />
  );
}
