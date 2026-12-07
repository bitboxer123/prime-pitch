'use client';

import { Group, Modal, type ModalProps } from '@mantine/core';
import type { ReactNode } from 'react';

export type AppModalProps = ModalProps & {
  /** Кнопки внизу окна: "Отмена", "Сохранить" */
  footer?: ReactNode;
};

/**
 * Модальное окно: подтверждение действия, форма, подробности.
 * Закрывается крестиком, клавишей Esc или кликом по затемнению.
 * Пример:
 *   <AppModal opened={opened} onClose={close} title="Удалить матч?" footer={<AppButton>Удалить</AppButton>}>
 *     Действие нельзя отменить.
 *   </AppModal>
 */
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
