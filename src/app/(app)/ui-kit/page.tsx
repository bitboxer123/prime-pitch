import { requireRole } from '@/lib/auth/session';
import { Container, Text, Title } from '@mantine/core';
import { uiKitNavGroups } from '@/data/ui-kit';
import {
  AuthSection,
  ButtonsSection,
  CardsSection,
  FeedbackSection,
  FoundationSections,
  InputsSection,
  OverlaysSection,
  SportSections,
  TablesSection,
  TogglesSection,
} from './_sections';
import kit from './ui-kit.module.css';

export default async function UiKitPage() {
  await requireRole(['admin']);
  return (
    <Container size="xl" py="xl">
      <Title order={1}>UI Kit</Title>
      <Text c="dimmed" mt="xs" maw={720}>
        Все цвета, шрифты и компоненты проекта в одном месте. Каждый компонент показан в разных состояниях: обычное,
        наведение, нажатие, отключено, загрузка и ошибка.
      </Text>

      <nav className={kit.navGroups} aria-label="Разделы UI Kit">
        {uiKitNavGroups.map((group) => (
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
      <AuthSection />
      <SportSections />
    </Container>
  );
}
