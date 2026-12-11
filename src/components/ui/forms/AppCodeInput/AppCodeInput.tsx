'use client';

import { Input, PinInput, type PinInputProps } from '@mantine/core';

export type AppCodeInputProps = Omit<PinInputProps, 'length' | 'type'> & {
  label: string;
  error?: string;
  length?: number;
};

export function AppCodeInput({ label, error, length = 6, ...props }: AppCodeInputProps) {
  return (
    <Input.Wrapper label={label} error={error}>
      <PinInput length={length} type="number" oneTimeCode size="md" error={Boolean(error)} mt={6} {...props} />
    </Input.Wrapper>
  );
}
