'use client';

import { Group, Modal, type ModalProps } from '@mantine/core';
import type { ReactNode } from 'react';

export type AppModalProps = ModalProps & {
  footer?: ReactNode;
};

export function AppModal({ footer, children, ...props }: AppModalProps) {
  return (
    <Modal {...props}>
      {children}
      {footer && (
        <Group justify="flex-end" gap="sm" mt="lg">
          {footer}
        </Group>
      )}
    </Modal>
  );
}
