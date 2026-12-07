'use client';

/**
 * СТРАНИЦА UI KIT — витрина всех компонентов проекта и их состояний.
 * Адрес: http://localhost:3000/ui-kit
 *
 * Страница только собирает разделы. Каждый раздел лежит в отдельном файле
 * в папке src/components/kit/sections — так проще найти нужный пример.
 * Разделы 1–7 совпадают с подзадачами "Создать переиспользуемые компоненты".
 */
import { Container, Text, Title } from '@mantine/core';
import kit from '@/components/kit/kit.module.css';
import { FoundationSections } from '@/components/kit/sections/FoundationSections';
import { ButtonsSection } from '@/components/kit/sections/ButtonsSection';
import { InputsSection } from '@/components/kit/sections/InputsSection';
import { TogglesSection } from '@/components/kit/sections/TogglesSection';
import { CardsSection } from '@/components/kit/sections/CardsSection';
import { TablesSection } from '@/components/kit/sections/TablesSection';
import { OverlaysSection } from '@/components/kit/sections/OverlaysSection';
import { FeedbackSection } from '@/components/kit/sections/FeedbackSection';
import { SportSections } from '@/components/kit/sections/SportSections';

const navGroups = [
  {
    title: 'Основы',
    links: [
      { id: 'colors', label: 'Цвета' },
      { id: 'typography', label: 'Типографика' },
      { id: 'tokens', label: 'Отступы и тени' },
    ],
  },
  {
    title: 'Компоненты',
    links: [
      { id: 'buttons', label: '1. Кнопки и иконки' },
      { id: 'inputs', label: '2. Поля, поиск, фильтры' },
      { id: 'toggles', label: '3. Вкладки, переключатели, чекбоксы' },
      { id: 'cards', label: '4. Карточки и бейджи' },
      { id: 'tables', label: '5. Таблицы и пагинация' },
      { id: 'overlays', label: '6. Модальные окна и подсказки' },
      { id: 'feedback', label: '7. Уведомления, загрузка, пусто' },
    ],
  },
  {
    title: 'Спорт',
    links: [
      { id: 'logos', label: 'Эмблемы' },
      { id: 'score', label: 'Счёт' },
      { id: 'match-card', label: 'Карточка матча' },
      { id: 'standings', label: 'Турнирная таблица' },
      { id: 'stats', label: 'Статистика' },
    ],
  },
];

export default function UiKitPage() {
  return (
    <Container size="xl" py="xl">
      <Title order={1}>UI Kit</Title>
      <Text c="dimmed" mt="xs" maw={720}>
        Все цвета, шрифты и компоненты проекта в одном месте. Каждый компонент показан в разных состояниях: обычное,
        наведение, нажатие, отключено, загрузка и ошибка. Живые примеры можно трогать мышкой.
      </Text>

      <nav className={kit.navGroups} aria-label="Разделы UI Kit">
        {navGroups.map((group) => (
          <div key={group.title} className={kit.navGroup}>
            <span className={kit.navGroupTitle}>{group.title}</span>
            <div className={kit.nav}>
              {group.links.map((link) => (
                <a key={link.id} href={`#${link.id}`} className={kit.navLink}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <FoundationSections />
      <ButtonsSection />
      <InputsSection />
      <TogglesSection />
      <CardsSection />
      <TablesSection />
      <OverlaysSection />
      <FeedbackSection />
      <SportSections />
    </Container>
  );
}
