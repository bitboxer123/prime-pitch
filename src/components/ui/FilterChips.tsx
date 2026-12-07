'use client';

import { Chip, Group } from '@mantine/core';

export type FilterOption = {
  value: string;
  label: string;
  /** Сколько элементов попадает под фильтр */
  count?: number;
  disabled?: boolean;
};

export type FilterChipsProps = {
  options: FilterOption[];
  value: string[];
  onChange: (value: string[]) => void;
};

/**
 * Фильтры-"чипы": можно выбрать несколько сразу.
 * Пример: <FilterChips options={[{ value: 'live', label: 'Live' }]} value={filters} onChange={setFilters} />
 */
export function FilterChips({ options, value, onChange }: FilterChipsProps) {
  return (
    <Chip.Group multiple value={value} onChange={onChange}>
      <Group gap="xs">
        {options.map((option) => (
          <Chip key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
            {option.count !== undefined && ` · ${option.count}`}
          </Chip>
        ))}
      </Group>
    </Chip.Group>
  );
}
