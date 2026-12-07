'use client';

import { CloseButton, Loader, TextInput, type TextInputProps } from '@mantine/core';
import { Icon } from './Icon';

export type SearchInputProps = Omit<TextInputProps, 'value' | 'onChange' | 'leftSection' | 'rightSection'> & {
  value: string;
  onChange: (value: string) => void;
  /** Идёт поиск — справа крутится индикатор */
  loading?: boolean;
};

/**
 * Поле поиска: иконка лупы слева, крестик "очистить" справа.
 * Пример: <SearchInput value={query} onChange={setQuery} placeholder="Поиск команды" />
 */
export function SearchInput({ value, onChange, loading, placeholder = 'Поиск…', ...props }: SearchInputProps) {
  let rightSection = null;
  if (loading) {
    rightSection = <Loader size="xs" />;
  } else if (value) {
    rightSection = <CloseButton size="sm" aria-label="Очистить поиск" onClick={() => onChange('')} />;
  }

  return (
    <TextInput
      role="searchbox"
      value={value}
      onChange={(event) => onChange(event.currentTarget.value)}
      placeholder={placeholder}
      leftSection={<Icon name="search" size={16} />}
      rightSection={rightSection}
      aria-busy={loading || undefined}
      {...props}
    />
  );
}
