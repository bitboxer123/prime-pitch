import type { CSSVariablesResolver } from '@mantine/core';
import { toKebabCase } from '@/lib/strings';
import { colors, glow, layout, motion, typography } from './tokens';

const colorVariables = Object.fromEntries(
  Object.entries(colors).map(([name, value]) => [`--app-${toKebabCase(name)}`, value]),
);

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    ...colorVariables,
    '--app-glow-primary': glow.primary,
    '--app-glow-accent': glow.accent,
    '--app-motion-fast': motion.fast,
    '--app-motion-normal': motion.normal,
    '--app-score-sm': typography.scoreSizes.sm,
    '--app-score-md': typography.scoreSizes.md,
    '--app-score-lg': typography.scoreSizes.lg,
    '--app-header-height': layout.headerHeight,
    '--app-sidebar-width': layout.sidebarWidth,
  },
  light: {},
  dark: {
    '--mantine-color-body': colors.bg,
    '--mantine-color-error': colors.error,
    '--mantine-color-placeholder': colors.textSubtle,
    '--mantine-color-default-border': colors.border,
  },
});
