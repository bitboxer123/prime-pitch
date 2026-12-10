'use client';

import { CloseButton, Loader, TextInput, type TextInputProps } from '@mantine/core';
import { Icon } from '../../buttons';

export type SearchInputProps = Omit<TextInputProps, 'value' | 'onChange' | 'leftSection' | 'rightSection'> & {
  value: string;
  onChange: (value: string) => void;
  /** Подпись кнопки очистки для экранных читалок */
  clearLabel: string;
  loading?: boolean;
};

export function SearchInput({ value, onChange, clearLabel, loading, ...props }: SearchInputProps) {
  let rightSection = null;
  if (loading) {
    rightSection = <Loader size="xs" />;
  } else if (value) {
    rightSection = <CloseButton size="sm" aria-label={clearLabel} onClick={() => onChange('')} />;
  }

  return (
    <TextInput
      role="searchbox"
      value={value}
      onChange={(event) => onChange(event.currentTarget.value)}
      leftSection={<Icon name="search" size={16} />}
      rightSection={rightSection}
      aria-busy={loading || undefined}
      {...props}
    />
  );
}
