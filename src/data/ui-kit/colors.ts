import type { ColorName, PaletteName } from '@/theme';

export const colorGroups: { title: string; items: { name: ColorName; label: string }[] }[] = [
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

export const paletteLabels: Record<PaletteName, string> = {
  brand: 'Неоновый лайм · бренд',
  hot: 'Неоновый розовый · акцент',
  success: 'Мятный · успех',
  warning: 'Янтарный · предупреждение',
  danger: 'Коралловый · ошибка',
  info: 'Ледяной голубой · инфо',
  gold: 'Золото · премиум',
  dark: 'Ночь · фоны и текст',
};
