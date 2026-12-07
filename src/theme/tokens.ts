/**
 * ДИЗАЙН-ТОКЕНЫ — единственное место, где хранятся все визуальные значения сайта.
 *
 * Правило проекта: в компонентах НЕ пишем цвета, размеры и отступы "руками".
 * Если нужен цвет или отступ — берём его отсюда (через тему Mantine
 * или через CSS-переменные --app-*, которые создаются из этого файла).
 *
 * ПАЛИТРА "НЕОНОВЫЙ ЛЮКС"
 * Основа — 4 цвета: #EFF8FF (лёд), #BBEF1F (неоновый лайм), #0D0303 (ночь), #FF0055 (неоновый розовый).
 * Дополнена цветами для состояний (успех, предупреждение, ошибка, инфо) и премиальным золотом.
 */
import type { MantineColorsTuple } from '@mantine/core';

/* ------------------------------------------------------------------ */
/* 1. ПАЛИТРЫ. Каждая палитра — 10 оттенков от самого светлого [0]     */
/*    до самого тёмного [9]. Основной оттенок — [6].                   */
/* ------------------------------------------------------------------ */

/** НЕОНОВЫЙ ЛАЙМ #BBEF1F — главный цвет бренда: кнопки, активные вкладки, фокус, домашняя команда. */
const brand: MantineColorsTuple = [
  '#F7FDE4',
  '#EEFBC6',
  '#E0F78F',
  '#D2F45C',
  '#C7F23A',
  '#C1F02A',
  '#BBEF1F',
  '#A3D20F',
  '#8DB704',
  '#729400',
];

/** НЕОНОВЫЙ РОЗОВЫЙ #FF0055 — "горячий" акцент: live-матчи, гостевая команда, яркие цифры. */
const hot: MantineColorsTuple = [
  '#FFE5EE',
  '#FFCCDC',
  '#FF99B9',
  '#FF6696',
  '#FF3D7A',
  '#FF1F66',
  '#FF0055',
  '#E0004B',
  '#C20041',
  '#A30037',
];

/** Успех — мятный (победа, "сохранено"). Отличается по оттенку от лайма, чтобы не путать с брендом. */
const success: MantineColorsTuple = [
  '#E3FBF3',
  '#C6F6E7',
  '#8EEDD0',
  '#57E3B8',
  '#3DDCAD',
  '#2DD7A6',
  '#22D3A0',
  '#14B98A',
  '#0AA078',
  '#008463',
];

/** Предупреждение — янтарный (внимание, перенесённый матч). */
const warning: MantineColorsTuple = [
  '#FFF6E3',
  '#FFEDC6',
  '#FFDB8E',
  '#FFC957',
  '#FFBD3A',
  '#FFB52A',
  '#FFB020',
  '#E59A0E',
  '#C98605',
  '#AD7100',
];

/** Ошибка — коралловый красный. Теплее розового, чтобы ошибка не путалась с live-акцентом. */
const danger: MantineColorsTuple = [
  '#FFECEA',
  '#FFD6D2',
  '#FFADA6',
  '#FF8379',
  '#FF6457',
  '#FF5246',
  '#FF4538',
  '#E5362A',
  '#C92B20',
  '#AD2016',
];

/** Информация — ледяной голубой, родственный цвету #EFF8FF. */
const info: MantineColorsTuple = [
  '#E6F7FF',
  '#CCEFFF',
  '#99DFFF',
  '#70D2FF',
  '#5DCAFF',
  '#53C6FF',
  '#4DC3FF',
  '#2FA8E6',
  '#1E93CC',
  '#0E7DB0',
];

/** Премиальное золото — лидер таблицы, трофеи, "премиум"-отметки. Использовать точечно. */
const gold: MantineColorsTuple = [
  '#FCF7E8',
  '#F8EECF',
  '#F1DD9F',
  '#EDD083',
  '#EBCA76',
  '#EAC66F',
  '#E9C46A',
  '#CFAA4F',
  '#B59140',
  '#987830',
];

/**
 * Тёмная палитра на основе "ночи" #0D0303 — из неё Mantine берёт фоны, текст и границы.
 * [0] основной текст (лёд), [2] второстепенный текст, [4] границы,
 * [6] поля ввода, [7] карточки, [8] фон страницы.
 */
const dark: MantineColorsTuple = [
  '#EFF8FF',
  '#CBC9CE',
  '#9C969B',
  '#847C81',
  '#2E2326',
  '#261B1E',
  '#1E1517',
  '#160E10',
  '#0D0303',
  '#070101',
];

export const palettes = { brand, hot, success, warning, danger, info, gold, dark };

/** Подписи к палитрам — для страницы UI Kit. */
export const paletteLabels: Record<keyof typeof palettes, string> = {
  brand: 'Неоновый лайм · бренд',
  hot: 'Неоновый розовый · акцент',
  success: 'Мятный · успех',
  warning: 'Янтарный · предупреждение',
  danger: 'Коралловый · ошибка',
  info: 'Ледяной голубой · инфо',
  gold: 'Золото · премиум',
  dark: 'Ночь · фоны и текст',
};

/* ------------------------------------------------------------------ */
/* 2. СМЫСЛОВЫЕ ЦВЕТА. Компоненты используют именно их, а не HEX-коды. */
/* ------------------------------------------------------------------ */
export const colors = {
  // Фон и поверхности (от "ночи" #0D0303)
  bg: dark[8], // фон всей страницы
  surface: dark[7], // карточки и панели
  surfaceRaised: dark[6], // элементы внутри карточек, поля ввода
  surfaceHover: dark[5], // фон при наведении

  // Текст (от "льда" #EFF8FF)
  text: dark[0], // основной текст
  textMuted: dark[2], // подписи, второстепенный текст
  textSubtle: dark[3], // плейсхолдеры, самые тихие подписи

  // Границы
  border: dark[4],
  borderStrong: '#3D2F33',

  // Бренд — неоновый лайм
  primary: brand[6],
  primaryHover: brand[4],
  primarySoft: 'rgba(187, 239, 31, 0.14)', // мягкая подложка под лайм

  // Акцент — неоновый розовый
  accent: hot[6],
  accentSoft: 'rgba(255, 0, 85, 0.16)',

  // Премиальное золото
  gold: gold[6],
  goldSoft: 'rgba(233, 196, 106, 0.16)',

  // Состояния
  success: success[6],
  warning: warning[6],
  error: danger[6],
  errorSoft: 'rgba(255, 69, 56, 0.18)',
  info: info[6],
  infoSoft: 'rgba(77, 195, 255, 0.16)',
  live: hot[6], // точка "идёт матч"
} as const;

/** Подписи к цветам — нужны только для страницы UI Kit. */
export const colorGroups: { title: string; items: { name: keyof typeof colors; label: string }[] }[] = [
  {
    title: 'Основа палитры',
    items: [
      { name: 'text', label: 'Лёд · текст' },
      { name: 'primary', label: 'Неоновый лайм · бренд' },
      { name: 'bg', label: 'Ночь · фон' },
      { name: 'accent', label: 'Неоновый розовый · акцент' },
    ],
  },
  {
    title: 'Фон и поверхности',
    items: [
      { name: 'surface', label: 'Карточка' },
      { name: 'surfaceRaised', label: 'Поле / вложенный блок' },
      { name: 'surfaceHover', label: 'Наведение' },
      { name: 'border', label: 'Граница' },
    ],
  },
  {
    title: 'Текст и дополнительные акценты',
    items: [
      { name: 'textMuted', label: 'Второстепенный текст' },
      { name: 'textSubtle', label: 'Плейсхолдер' },
      { name: 'primaryHover', label: 'Лайм: наведение' },
      { name: 'gold', label: 'Золото · лидер' },
    ],
  },
  {
    title: 'Состояния',
    items: [
      { name: 'success', label: 'Успех' },
      { name: 'warning', label: 'Предупреждение' },
      { name: 'error', label: 'Ошибка' },
      { name: 'info', label: 'Информация' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 3. ТИПОГРАФИКА                                                      */
/* ------------------------------------------------------------------ */
export const typography = {
  // Шрифты подключаются в layout.tsx и попадают сюда через CSS-переменные
  fontBody: 'var(--font-body), system-ui, -apple-system, "Segoe UI", sans-serif',
  fontDisplay: 'var(--font-display), var(--font-body), system-ui, sans-serif',
  fontMono: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',

  sizes: {
    xs: '0.75rem', // 12px — мелкие подписи
    sm: '0.875rem', // 14px — таблицы, вторичный текст
    md: '1rem', // 16px — основной текст
    lg: '1.125rem', // 18px
    xl: '1.25rem', // 20px
  },
  lineHeights: {
    xs: '1.4',
    sm: '1.45',
    md: '1.55',
    lg: '1.6',
    xl: '1.65',
  },
  headings: {
    h1: { fontSize: '2.25rem', lineHeight: '1.15' }, // 36px
    h2: { fontSize: '1.75rem', lineHeight: '1.2' }, // 28px
    h3: { fontSize: '1.375rem', lineHeight: '1.25' }, // 22px
    h4: { fontSize: '1.125rem', lineHeight: '1.3' }, // 18px
    h5: { fontSize: '1rem', lineHeight: '1.4' },
    h6: { fontSize: '0.875rem', lineHeight: '1.4' },
  },
  /** Размер цифр счёта в разных вариантах карточки. */
  scoreSizes: { sm: '1.25rem', md: '1.75rem', lg: '2.75rem' },
} as const;

/* ------------------------------------------------------------------ */
/* 4. ОТСТУПЫ, СКРУГЛЕНИЯ, ТЕНИ, АНИМАЦИИ                              */
/* ------------------------------------------------------------------ */
export const spacing = {
  xs: '0.5rem', // 8px
  sm: '0.75rem', // 12px
  md: '1rem', // 16px
  lg: '1.5rem', // 24px
  xl: '2rem', // 32px
} as const;

export const radius = {
  xs: '0.25rem', // 4px
  sm: '0.375rem', // 6px
  md: '0.625rem', // 10px — кнопки, поля
  lg: '0.875rem', // 14px — карточки
  xl: '1.25rem', // 20px
} as const;

export const shadows = {
  xs: '0 1px 2px rgba(0, 0, 0, 0.35)',
  sm: '0 2px 6px rgba(0, 0, 0, 0.35)',
  md: '0 8px 20px rgba(0, 0, 0, 0.40)',
  lg: '0 16px 36px rgba(0, 0, 0, 0.45)',
  xl: '0 24px 56px rgba(0, 0, 0, 0.50)',
} as const;

/** Свечение вокруг активных элементов (фокус, выбранная карточка). */
export const glow = {
  primary: `0 0 0 3px ${colors.primarySoft}`,
  accent: `0 0 0 3px ${colors.accentSoft}`,
} as const;

export const motion = {
  fast: '120ms ease',
  normal: '180ms ease',
} as const;
