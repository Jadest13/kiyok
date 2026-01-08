import { style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme';

export const pageContainer = style({
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  backgroundColor: '#ffffff',
  color: theme.colors.foreground,
});

export const content = style({
  flex: 1,
  padding: '1.5rem 1rem',
  maxWidth: '600px',
  margin: '0 auto',
  width: '100%',
  boxSizing: 'border-box',
});

export const section = style({
  marginBottom: '2rem',
});

export const label = style({
  display: 'block',
  fontSize: '0.875rem',
  fontWeight: '700',
  color: '#64748b',
  marginBottom: '0.5rem',
  textTransform: 'uppercase',
  letterSpacing: '0.025em',
});

export const input = style({
  width: '100%',
  padding: '0.75rem 1rem',
  borderRadius: '12px',
  border: '1px solid #e2e8f0',
  fontSize: '1rem',
  transition: 'all 0.2s',
  boxSizing: 'border-box',
  ':focus': {
    outline: 'none',
    borderColor: theme.colors.primary,
    boxShadow: `0 0 0 3px ${theme.colors.primary}20`,
  },
});

export const itemRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  marginBottom: '0.75rem',
});

export const checkbox = style({
  width: '20px',
  height: '20px',
  cursor: 'pointer',
});

export const footer = style({
  position: 'sticky',
  bottom: 0,
  padding: '1rem',
  backgroundColor: '#ffffff',
  borderTop: '1px solid #f1f5f9',
  display: 'flex',
  gap: '0.75rem',
  zIndex: 10,
});

export const button = style({
  flex: 1,
  padding: '0.875rem',
  borderRadius: '14px',
  fontSize: '1rem',
  fontWeight: '600',
  border: 'none',
  cursor: 'pointer',
  transition: 'transform 0.1s, opacity 0.2s',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  ':active': {
    transform: 'scale(0.98)',
  },
  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});

export const primaryButton = style({
  backgroundColor: theme.colors.primary,
  color: '#ffffff',
});

export const secondaryButton = style({
  backgroundColor: '#f1f5f9',
  color: '#475569',
});

export const ghostButton = style({
  backgroundColor: 'transparent',
  color: '#64748b',
  padding: '0.5rem',
  ':hover': {
    backgroundColor: '#f1f5f9',
  },
});

// Autocomplete
export const autocompleteContainer = style({
  position: 'relative',
});

export const autocompleteList = style({
  position: 'absolute',
  top: '100%',
  left: 0,
  right: 0,
  backgroundColor: '#ffffff',
  borderRadius: '12px',
  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
  border: '1px solid #e2e8f0',
  maxHeight: '200px',
  overflowY: 'auto',
  zIndex: 100,
  marginTop: '0.25rem',
});

export const autocompleteItem = style({
  padding: '0.75rem 1rem',
  cursor: 'pointer',
  fontSize: '0.875rem',
  ':hover': {
    backgroundColor: '#f8fafc',
  },
  selectors: {
    '&.selected': {
      backgroundColor: '#f1f5f9',
    },
  },
});

// Modal Overlay
export const modalOverlay = style({
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 2000,
  padding: '1.5rem',
});

export const modal = style({
  backgroundColor: '#ffffff',
  borderRadius: '24px',
  width: '100%',
  maxWidth: '400px',
  padding: '2rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
});

// Progress Bar
export const progressBarBg = style({
  width: '100%',
  height: '8px',
  backgroundColor: '#f1f5f9',
  borderRadius: '4px',
  overflow: 'hidden',
});

export const progressBarFill = style({
  height: '100%',
  backgroundColor: theme.colors.primary,
  transition: 'width 0.3s ease',
});
