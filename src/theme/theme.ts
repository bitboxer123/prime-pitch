import { createTheme } from '@mantine/core';
import { components } from './components';
import { palettes, radius, shadows, spacing, typography } from './tokens';

export const theme = createTheme({
  colors: palettes,
  primaryColor: 'brand',
  primaryShade: 6,
  autoContrast: true,
  luminanceThreshold: 0.2,

  fontFamily: typography.fontBody,
  fontFamilyMonospace: typography.fontMono,
  fontSizes: typography.sizes,
  lineHeights: typography.lineHeights,
  headings: {
    fontFamily: typography.fontDisplay,
    fontWeight: '700',
    sizes: typography.headings,
  },

  spacing,
  radius,
  defaultRadius: 'md',
  shadows,

  cursorType: 'pointer',
  focusRing: 'auto',

  components,
});
