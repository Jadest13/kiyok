import { style } from '@vanilla-extract/css';
import { theme } from './theme';

export const container = style({
  padding: '4rem 2rem',
  maxWidth: '1000px',
  margin: '0 auto',
});

export const title = style({
  fontSize: theme.font.size['4xl'],
  fontWeight: theme.font.weight.bold,
  marginBottom: '3rem',
  borderBottom: `1px solid ${theme.colors.muted}`,
  paddingBottom: '1rem',
});

export const section = style({
  marginBottom: '4rem',
});

export const sectionTitle = style({
  fontSize: theme.font.size['xl'],
  fontWeight: theme.font.weight.semibold,
  marginBottom: '1.5rem',
  color: theme.colors.muted,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
});

export const grid = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
});

export const item = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const label = style({
  fontSize: theme.font.size.xs,
  color: theme.colors.muted,
  fontWeight: theme.font.weight.medium,
});

export const sampleText = style({
  color: theme.colors.foreground,
});
