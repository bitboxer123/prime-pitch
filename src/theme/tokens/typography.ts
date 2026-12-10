export const typography = {
  fontBody: 'var(--font-body), system-ui, -apple-system, "Segoe UI", sans-serif',
  fontDisplay: 'var(--font-display), var(--font-body), system-ui, sans-serif',
  fontMono: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',

  sizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
  },
  lineHeights: {
    xs: '1.4',
    sm: '1.45',
    md: '1.55',
    lg: '1.6',
    xl: '1.65',
  },
  headings: {
    h1: { fontSize: '2.25rem', lineHeight: '1.15' },
    h2: { fontSize: '1.75rem', lineHeight: '1.2' },
    h3: { fontSize: '1.375rem', lineHeight: '1.25' },
    h4: { fontSize: '1.125rem', lineHeight: '1.3' },
    h5: { fontSize: '1rem', lineHeight: '1.4' },
    h6: { fontSize: '0.875rem', lineHeight: '1.4' },
  },
  scoreSizes: { sm: '1.25rem', md: '1.75rem', lg: '2.75rem' },
} as const;
