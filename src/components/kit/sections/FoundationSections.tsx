'use client';

/** UI Kit · Основы: цвета, типографика, отступы, скругления, тени. */
import { Group, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { KitSection, KitSubtitle, StateDemo } from '@/components/kit/KitSection';
import kit from '@/components/kit/kit.module.css';
import { colorGroups, colors, paletteLabels, palettes, radius, shadows, spacing, typography } from '@/theme/tokens';

const toKebab = (value: string) => value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export function FoundationSections() {
  return (
    <>
      {/* ============ 1. ЦВЕТА ============ */}
      <KitSection
        id="colors"
        title="Цвета"
        description="Палитра «Неоновый люкс»: основа — лёд #EFF8FF, неоновый лайм #BBEF1F, ночь #0D0303 и неоновый розовый #FF0055. Дополнена цветами состояний и премиальным золотом. Все цвета берутся из src/theme/tokens.ts."
      >
        {colorGroups.map((group) => (
          <div key={group.title}>
            <KitSubtitle>{group.title}</KitSubtitle>
            <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="md">
              {group.items.map((item) => (
                <div key={item.name}>
                  <div className={kit.swatch} style={{ background: colors[item.name] }} />
                  <Text size="sm" fw={600} mt={8}>
                    {item.label}
                  </Text>
                  <Text size="xs" c="dimmed" ff="monospace">
                    --app-{toKebab(item.name)}
                  </Text>
                  <Text size="xs" c="dimmed" ff="monospace">
                    {colors[item.name]}
                  </Text>
                </div>
              ))}
            </SimpleGrid>
          </div>
        ))}

        <KitSubtitle>Палитры: 10 оттенков каждого цвета</KitSubtitle>
        <Stack gap="sm">
          {(Object.keys(palettes) as (keyof typeof palettes)[]).map((key) => (
            <div key={key}>
              <Text size="xs" c="dimmed" mb={4}>
                {paletteLabels[key]}
              </Text>
              <div className={kit.paletteRow}>
                {palettes[key].map((shade, index) => (
                  <div
                    key={index}
                    className={kit.paletteCell}
                    data-main={index === 6 || undefined}
                    style={{ background: shade }}
                    title={`${key}.${index} · ${shade}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </Stack>
        <Text size="xs" c="dimmed" mt="xs">
          Обведён основной оттенок [6]. Наведите на квадрат, чтобы увидеть код цвета.
        </Text>
      </KitSection>

      {/* ============ 2. ТИПОГРАФИКА ============ */}
      <KitSection
        id="typography"
        title="Типографика"
        description="Заголовки и цифры счёта — шрифт Unbounded, обычный текст — Inter. Оба поддерживают кириллицу."
      >
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
          <Stack gap="md">
            {(['h1', 'h2', 'h3', 'h4'] as const).map((level, index) => (
              <div key={level}>
                <Title order={(index + 1) as 1 | 2 | 3 | 4}>Заголовок {level.toUpperCase()}</Title>
                <Text size="xs" c="dimmed" ff="monospace">
                  {level} · {typography.headings[level].fontSize}
                </Text>
              </div>
            ))}
          </Stack>
          <Stack gap="md">
            {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
              <div key={size}>
                <Text size={size}>Текст размера {size}: матч прошёл в высоком темпе.</Text>
                <Text size="xs" c="dimmed" ff="monospace">
                  {size} · {typography.sizes[size]}
                </Text>
              </div>
            ))}
            <div>
              <Text c="dimmed">Второстепенный текст (dimmed) — подписи и пояснения.</Text>
            </div>
          </Stack>
        </SimpleGrid>
      </KitSection>

      {/* ============ 3. ОТСТУПЫ, СКРУГЛЕНИЯ, ТЕНИ ============ */}
      <KitSection
        id="tokens"
        title="Отступы, скругления, тени"
        description="Единая шкала размеров. В компонентах используются только эти значения: xs, sm, md, lg, xl."
      >
        <KitSubtitle>Отступы</KitSubtitle>
        <Stack gap="xs">
          {Object.entries(spacing).map(([name, value]) => (
            <Group key={name} gap="md" wrap="nowrap">
              <Text size="xs" ff="monospace" c="dimmed" w={90}>
                {name} · {value}
              </Text>
              <div className={kit.spacingBar} style={{ width: value }} />
            </Group>
          ))}
        </Stack>

        <KitSubtitle>Скругления</KitSubtitle>
        <Group gap="lg">
          {Object.entries(radius).map(([name, value]) => (
            <StateDemo key={name} label={`${name} · ${value}`}>
              <div className={kit.radiusBox} style={{ borderRadius: value }} />
            </StateDemo>
          ))}
        </Group>

        <KitSubtitle>Тени</KitSubtitle>
        <SimpleGrid cols={{ base: 2, sm: 3, lg: 5 }} spacing="lg">
          {Object.entries(shadows).map(([name, value]) => (
            <div key={name} className={kit.shadowBox} style={{ boxShadow: value }}>
              {name}
            </div>
          ))}
        </SimpleGrid>
      </KitSection>
    </>
  );
}
