import type { MantineColorsTuple } from '@mantine/core';

// Палитра «Неоновый люкс»: лёд #EFF8FF, лайм #BBEF1F, ночь #0D0303, розовый #FF0055.
// В каждой палитре 10 оттенков, основной — [6].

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
// [0] текст, [2] вторичный текст, [4] границы, [6] поля, [7] карточки, [8] фон страницы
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

export type PaletteName = keyof typeof palettes;
