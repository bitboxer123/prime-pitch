'use client';

/** UI Kit · 6. Модальные окна и всплывающие подсказки */
import { useEffect, useState } from 'react';
import { Group, SimpleGrid, Stack, Text } from '@mantine/core';
import {
  AppButton,
  AppIconButton,
  AppModal,
  AppNotification,
  AppSelect,
  AppSwitch,
  AppTextInput,
  AppTooltip,
  Icon,
} from '@/components/ui';
import { KitSection, KitSubtitle, StateDemo } from '@/components/kit/KitSection';
import kit from '@/components/kit/kit.module.css';

export function OverlaysSection() {
  const [confirmOpened, setConfirmOpened] = useState(false);
  const [formOpened, setFormOpened] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Уведомление само исчезает через 3 секунды
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const confirmDelete = () => {
    setDeleting(true);
    setTimeout(() => {
      setDeleting(false);
      setConfirmOpened(false);
      setToast('Матч удалён');
    }, 1000);
  };

  return (
    <KitSection
      id="overlays"
      title="6. Модальные окна и всплывающие подсказки"
      description="Модальное окно открывается поверх страницы и закрывается крестиком, клавишей Esc или кликом по затемнению. Подсказка появляется при наведении мышкой или фокусе клавишей Tab."
    >
      <KitSubtitle>Модальные окна (живые)</KitSubtitle>
      <Group gap="md">
        <AppButton
          variant="danger"
          leftSection={<Icon name="trash" size={16} />}
          onClick={() => setConfirmOpened(true)}
        >
          Удалить матч
        </AppButton>
        <AppButton variant="secondary" leftSection={<Icon name="edit" size={16} />} onClick={() => setFormOpened(true)}>
          Редактировать матч
        </AppButton>
      </Group>

      {/* Окно подтверждения */}
      <AppModal
        opened={confirmOpened}
        onClose={() => !deleting && setConfirmOpened(false)}
        title="Удалить матч?"
        size="sm"
        footer={
          <>
            <AppButton variant="secondary" onClick={() => setConfirmOpened(false)} disabled={deleting}>
              Отмена
            </AppButton>
            <AppButton variant="danger" onClick={confirmDelete} loading={deleting}>
              Удалить
            </AppButton>
          </>
        }
      >
        <Text size="sm" c="dimmed">
          Матч «Звезда Севера — Стальные Волки» и вся его статистика будут удалены. Это действие нельзя отменить.
        </Text>
      </AppModal>

      {/* Окно с формой */}
      <AppModal
        opened={formOpened}
        onClose={() => setFormOpened(false)}
        title="Редактировать матч"
        footer={
          <>
            <AppButton variant="secondary" onClick={() => setFormOpened(false)}>
              Отмена
            </AppButton>
            <AppButton
              onClick={() => {
                setFormOpened(false);
                setToast('Изменения сохранены');
              }}
            >
              Сохранить
            </AppButton>
          </>
        }
      >
        <Stack gap="md">
          <AppTextInput label="Стадион" defaultValue="Арена Полярная" />
          <AppSelect label="Статус" data={['Скоро', 'Live', 'Завершён', 'Перенесён']} defaultValue="Live" />
          <AppSwitch label="Показывать на главной" defaultChecked />
        </Stack>
      </AppModal>

      {toast && <AppNotification floating tone="success" title={toast} onClose={() => setToast(null)} />}

      <KitSubtitle>Всплывающие подсказки (наведите мышку)</KitSubtitle>
      <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="lg">
        {(['top', 'right', 'bottom', 'left'] as const).map((position) => (
          <StateDemo key={position} label={`Позиция: ${position}`}>
            <AppTooltip label={`Подсказка ${position}`} position={position}>
              <AppButton variant="secondary" size="xs">
                Наведи
              </AppButton>
            </AppTooltip>
          </StateDemo>
        ))}
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg" mt="lg">
        <StateDemo label="Многострочная подсказка к термину">
          <AppTooltip
            multiline
            label="xG (ожидаемые голы) — сколько голов команда «должна была» забить по качеству своих моментов."
          >
            <span className={kit.term}>
              xG 1.84 <Icon name="info" size={14} />
            </span>
          </AppTooltip>
        </StateDemo>
        <StateDemo label="Подсказки у кнопок-иконок">
          <Group gap="xs">
            <AppIconButton icon="edit" label="Редактировать" />
            <AppIconButton icon="star" label="В избранное" />
            <AppIconButton icon="trash" label="Удалить" variant="danger" />
          </Group>
        </StateDemo>
        <StateDemo label="Подсказка у отключённой кнопки">
          <AppTooltip label="Сначала выберите матч">
            <span>
              <AppButton disabled>Экспорт</AppButton>
            </span>
          </AppTooltip>
        </StateDemo>
      </SimpleGrid>
    </KitSection>
  );
}
