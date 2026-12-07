'use client';

/** UI Kit · 7. Уведомления, загрузка и пустые состояния */
import { useEffect, useState } from 'react';
import { Box, Group, SimpleGrid, Skeleton, Stack } from '@mantine/core';
import {
  AppAlert,
  AppButton,
  AppNotification,
  EmptyState,
  Icon,
  LoadingState,
  Panel,
  type NotificationTone,
} from '@/components/ui';
import { MatchCard } from '@/components/sport';
import { KitSection, KitSubtitle, StateDemo } from '@/components/kit/KitSection';

const toastTexts: Record<NotificationTone, { title: string; text: string }> = {
  success: { title: 'Матч сохранён', text: 'Протокол обновлён.' },
  warning: { title: 'Нет состава гостей', text: 'Появится за час до начала.' },
  error: { title: 'Ошибка сохранения', text: 'Проверьте подключение к интернету.' },
  info: { title: 'Начался матч', text: 'Звезда Севера — Стальные Волки.' },
};

export function FeedbackSection() {
  const [showAlert, setShowAlert] = useState(true);
  const [toast, setToast] = useState<NotificationTone | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <KitSection
      id="feedback"
      title="7. Уведомления, загрузка и пустые состояния"
      description="Как сайт сообщает о результате действия, показывает, что данные грузятся, и что делать, если данных нет."
    >
      <KitSubtitle>Уведомления в блоке</KitSubtitle>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
        <AppAlert tone="success" title="Матч сохранён">
          Изменения в протоколе матча записаны.
        </AppAlert>
        <AppAlert tone="warning" title="Нет данных о составе">
          Состав гостей появится за час до начала.
        </AppAlert>
        <AppAlert tone="error" title="Ошибка загрузки">
          Сервер статистики не отвечает. Попробуйте позже.
        </AppAlert>
        {showAlert ? (
          <AppAlert tone="info" title="Можно закрыть" withCloseButton onClose={() => setShowAlert(false)}>
            Нажмите на крестик справа, чтобы скрыть уведомление.
          </AppAlert>
        ) : (
          <Box>
            <AppButton variant="secondary" onClick={() => setShowAlert(true)}>
              Вернуть уведомление
            </AppButton>
          </Box>
        )}
      </SimpleGrid>

      <KitSubtitle>Всплывающие уведомления — «тосты» (нажмите кнопку)</KitSubtitle>
      <Group gap="sm">
        {(Object.keys(toastTexts) as NotificationTone[]).map((tone) => (
          <AppButton
            key={tone}
            variant="secondary"
            size="xs"
            leftSection={<Icon name="bell" size={14} />}
            onClick={() => setToast(tone)}
          >
            {toastTexts[tone].title}
          </AppButton>
        ))}
      </Group>
      {toast && (
        <AppNotification floating tone={toast} title={toastTexts[toast].title} onClose={() => setToast(null)}>
          {toastTexts[toast].text}
        </AppNotification>
      )}
      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="md" mt="md">
        <StateDemo label="Тост: успех">
          <Box w="100%">
            <AppNotification tone="success" title="Матч сохранён">
              Протокол обновлён.
            </AppNotification>
          </Box>
        </StateDemo>
        <StateDemo label="Тост: ошибка">
          <Box w="100%">
            <AppNotification tone="error" title="Ошибка сохранения">
              Проверьте подключение.
            </AppNotification>
          </Box>
        </StateDemo>
        <StateDemo label="Тост: идёт процесс">
          <Box w="100%">
            <AppNotification loading title="Загружаем протокол…" withCloseButton={false}>
              Это займёт пару секунд.
            </AppNotification>
          </Box>
        </StateDemo>
      </SimpleGrid>

      <KitSubtitle>Загрузка</KitSubtitle>
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        <Panel>
          <LoadingState type="oval" label="Загружаем матчи…" />
        </Panel>
        <Panel>
          <LoadingState type="dots" label="Считаем статистику…" />
        </Panel>
        <Panel>
          <LoadingState type="bars" label="Обновляем таблицу…" />
        </Panel>
      </SimpleGrid>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md" mt="md">
        <StateDemo label="«Скелет» карточки — пока грузятся данные">
          <Box w="100%">
            <MatchCard loading />
          </Box>
        </StateDemo>
        <StateDemo label="«Скелет» текста">
          <Panel w="100%">
            <Stack gap="sm">
              <Skeleton height={14} width="50%" radius="sm" />
              <Skeleton height={10} radius="sm" />
              <Skeleton height={10} radius="sm" />
              <Skeleton height={10} width="70%" radius="sm" />
            </Stack>
          </Panel>
        </StateDemo>
      </SimpleGrid>

      <KitSubtitle>Пустые состояния</KitSubtitle>
      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="md">
        <Panel>
          <EmptyState icon="calendar" title="Матчей сегодня нет" description="Следующий тур начнётся 13 декабря." />
        </Panel>
        <Panel>
          <EmptyState
            icon="search"
            title="Ничего не найдено"
            description="Попробуйте изменить запрос или фильтры."
            action={
              <AppButton variant="secondary" size="xs">
                Сбросить фильтры
              </AppButton>
            }
          />
        </Panel>
        <Panel>
          <EmptyState
            icon="star"
            title="Нет избранных команд"
            description="Добавьте команду, чтобы следить за её матчами."
            action={
              <AppButton size="xs" leftSection={<Icon name="plus" size={14} />}>
                Выбрать команду
              </AppButton>
            }
          />
        </Panel>
      </SimpleGrid>
    </KitSection>
  );
}
