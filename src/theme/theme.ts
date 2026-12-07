/**
 * ТЕМА MANTINE.
 * Здесь токены из tokens.ts "скармливаются" UI-библиотеке Mantine,
 * чтобы все её компоненты (кнопки, поля, таблицы...) выглядели в нашем стиле.
 */
import {
  ActionIcon,
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  Modal,
  Notification,
  Pagination,
  SegmentedControl,
  Select,
  Table,
  Tabs,
  TextInput,
  Tooltip,
  createTheme,
  type CSSVariablesResolver,
} from '@mantine/core';
import { colors, glow, motion, palettes, radius, shadows, spacing, typography } from './tokens';
import classes from './overrides.module.css';

export const theme = createTheme({
  // Цвета
  colors: palettes,
  primaryColor: 'brand',
  primaryShade: 6,
  autoContrast: true, // на неоновых кнопках текст автоматически станет тёмным (как в палитре-примере)
  luminanceThreshold: 0.2,

  // Шрифты и размеры текста
  fontFamily: typography.fontBody,
  fontFamilyMonospace: typography.fontMono,
  fontSizes: typography.sizes,
  lineHeights: typography.lineHeights,
  headings: {
    fontFamily: typography.fontDisplay,
    fontWeight: '700',
    sizes: typography.headings,
  },

  // Отступы, скругления, тени
  spacing,
  radius,
  defaultRadius: 'md',
  shadows,

  // Состояния: курсор-рука на всех кликабельных элементах и рамка фокуса с клавиатуры
  cursorType: 'pointer',
  focusRing: 'auto',

  // Настройки отдельных компонентов библиотеки
  components: {
    Button: Button.extend({
      classNames: { root: classes.button },
    }),
    Card: Card.extend({
      defaultProps: { radius: 'lg', withBorder: true, padding: 'lg', bg: 'var(--app-surface)' },
      classNames: { root: classes.card },
    }),
    TextInput: TextInput.extend({
      classNames: { input: classes.input, label: classes.label },
    }),
    Select: Select.extend({
      classNames: {
        input: classes.input,
        label: classes.label,
        dropdown: classes.dropdown,
        option: classes.option,
      },
    }),
    Badge: Badge.extend({
      defaultProps: { radius: 'sm', variant: 'light' },
      classNames: { root: classes.badge },
    }),
    Table: Table.extend({
      defaultProps: { verticalSpacing: 'sm', horizontalSpacing: 'sm' },
      classNames: { th: classes.th, tr: classes.tr },
    }),
    Tabs: Tabs.extend({
      classNames: { list: classes.tabList, tab: classes.tab },
    }),
    Alert: Alert.extend({
      defaultProps: { radius: 'md', variant: 'light' },
      classNames: { root: classes.alert, title: classes.alertTitle },
    }),
    Tooltip: Tooltip.extend({
      defaultProps: { withArrow: true, color: 'dark.5' },
      classNames: { tooltip: classes.tooltip },
    }),
    ActionIcon: ActionIcon.extend({
      defaultProps: { radius: 'md' },
      classNames: { root: classes.button },
    }),
    Checkbox: Checkbox.extend({
      defaultProps: { radius: 'sm' },
    }),
    Chip: Chip.extend({
      defaultProps: { variant: 'outline', radius: 'xl' },
      classNames: { label: classes.chipLabel },
    }),
    SegmentedControl: SegmentedControl.extend({
      defaultProps: { radius: 'md' },
      classNames: {
        root: classes.segmentedRoot,
        indicator: classes.segmentedIndicator,
        label: classes.segmentedLabel,
      },
    }),
    Pagination: Pagination.extend({
      defaultProps: { radius: 'md' },
    }),
    Modal: Modal.extend({
      defaultProps: { centered: true, radius: 'lg', overlayProps: { backgroundOpacity: 0.65, blur: 4 } },
      classNames: { content: classes.modalContent, header: classes.modalHeader, title: classes.modalTitle },
    }),
    Notification: Notification.extend({
      defaultProps: { radius: 'md' },
      classNames: { root: classes.notification },
    }),
  },
});

/** camelCase -> kebab-case: surfaceRaised -> surface-raised */
const toKebab = (value: string) => value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/**
 * Превращаем токены в CSS-переменные (--app-bg, --app-primary, ...),
 * чтобы их можно было использовать в обычных .css файлах.
 */
export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    ...Object.fromEntries(Object.entries(colors).map(([name, value]) => [`--app-${toKebab(name)}`, value])),
    '--app-glow-primary': glow.primary,
    '--app-glow-accent': glow.accent,
    '--app-motion-fast': motion.fast,
    '--app-motion-normal': motion.normal,
    '--app-score-sm': typography.scoreSizes.sm,
    '--app-score-md': typography.scoreSizes.md,
    '--app-score-lg': typography.scoreSizes.lg,
  },
  light: {},
  dark: {
    // Фон страницы чуть темнее карточек, чтобы карточки "поднимались" над ним
    '--mantine-color-body': colors.bg,
    '--mantine-color-error': colors.error,
    '--mantine-color-placeholder': colors.textSubtle,
    '--mantine-color-default-border': colors.border,
  },
});
