import { globalStyle, style } from '@vanilla-extract/css';
import { theme } from './theme';

export const dashboardContainer = style({
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  backgroundColor: '#f8fafc',
});

export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 1.5rem',
  backgroundColor: '#ffffff',
  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  position: 'sticky',
  top: 0,
  zIndex: 10,
});

export const headerTitle = style({
  fontSize: '1.25rem',
  fontWeight: '700',
  color: theme.colors.foreground,
});

export const menuButton = style({
  padding: '0.5rem',
  backgroundColor: 'transparent',
  border: 'none',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '8px',
  ':hover': {
    backgroundColor: '#f1f5f9',
  },
});

export const drawerOverlay = style({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  zIndex: 100,
  opacity: 0,
  visibility: 'hidden',
  transition: 'opacity 0.2s, visibility 0.2s',
  selectors: {
    '&.open': {
      opacity: 1,
      visibility: 'visible',
    },
  },
});

export const drawer = style({
  position: 'fixed',
  top: 0,
  left: 0,
  bottom: 0,
  width: '280px',
  backgroundColor: '#ffffff',
  zIndex: 101,
  transform: 'translateX(-100%)',
  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  padding: '2rem 1rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  selectors: {
    '&.open': {
      transform: 'translateX(0)',
    },
  },
});

export const drawerItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  padding: '0.75rem 1rem',
  borderRadius: '8px',
  color: theme.colors.foreground,
  textDecoration: 'none',
  fontSize: '1rem',
  fontWeight: '500',
  backgroundColor: 'transparent',
  border: 'none',
  cursor: 'pointer',
  width: '100%',
  textAlign: 'left',
  transition: 'background-color 0.2s',
  ':hover': {
    backgroundColor: '#f1f5f9',
  },
});

export const content = style({
  flex: 1,
  padding: '2rem 1.5rem',
  maxWidth: '1024px',
  margin: '0 auto',
  width: '100%',
  boxSizing: 'border-box',
  '@media': {
    'screen and (max-width: 768px)': {
      padding: '1.5rem 1rem',
    },
  },
});

export const sectionHeader = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '2rem',
});

export const sectionTitle = style({
  fontSize: '1.5rem',
  fontWeight: '700',
});

export const addButton = style({
  padding: '0.625rem 1.25rem',
  backgroundColor: theme.colors.primary,
  color: '#ffffff',
  borderRadius: '8px',
  fontWeight: '600',
  border: 'none',
  cursor: 'pointer',
  transition: 'opacity 0.2s, transform 0.2s',
  ':hover': {
    opacity: 0.9,
    transform: 'translateY(-1px)',
  },
  ':active': {
    transform: 'translateY(0)',
  },
});

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: '1.5rem',
  '@media': {
    'screen and (max-width: 640px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const card = style({
  backgroundColor: '#ffffff',
  borderRadius: '16px',
  padding: '1.5rem',
  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  border: '1px solid #e2e8f0',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  transition: 'transform 0.2s, box-shadow 0.2s',
  ':hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  },
});

export const cardTitle = style({
  fontSize: '1.125rem',
  fontWeight: '600',
  margin: 0,
});

export const cardFooter = style({
  marginTop: 'auto',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingTop: '1rem',
  borderTop: '1px solid #f1f5f9',
});

export const cardDate = style({
  fontSize: '0.875rem',
  color: '#64748b',
});

export const cardActions = style({
  display: 'flex',
  gap: '0.5rem',
});

export const iconButton = style({
  padding: '0.4rem',
  backgroundColor: '#f1f5f9',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  color: '#64748b',
  transition: 'all 0.2s',
  ':hover': {
    backgroundColor: '#e2e8f0',
    color: theme.colors.foreground,
  },
});

export const deleteButton = style({
  selectors: {
    '&:hover': {
      backgroundColor: '#fee2e2',
      color: '#ef4444',
    },
  },
});

export const emptyState = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '4rem 2rem',
  backgroundColor: '#ffffff',
  borderRadius: '24px',
  border: '2px dashed #e2e8f0',
  textAlign: 'center',
});

export const modalOverlay = style({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
  padding: '1.5rem',
});

export const modalContent = style({
  backgroundColor: '#ffffff',
  borderRadius: '20px',
  width: '100%',
  maxWidth: '500px',
  maxHeight: '90vh',
  overflowY: 'auto',
  padding: '2rem',
  position: 'relative',
  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
});

export const formField = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  marginBottom: '1.5rem',
});

export const input = style({
  padding: '0.75rem 1rem',
  borderRadius: '10px',
  border: '1px solid #e2e8f0',
  fontSize: '1rem',
  transition: 'border-color 0.2s',
  ':focus': {
    outline: 'none',
    borderColor: theme.colors.primary,
    boxShadow: `0 0 0 3px ${theme.colors.primary}20`,
  },
});

export const itemInputRow = style({
  display: 'flex',
  gap: '0.5rem',
  alignItems: 'center',
  marginBottom: '0.5rem',
});

export const dialogActions = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '0.75rem',
  marginTop: '2rem',
});

export const secondaryButton = style({
  padding: '0.625rem 1.25rem',
  backgroundColor: '#f1f5f9',
  color: theme.colors.foreground,
  borderRadius: '8px',
  fontWeight: '600',
  border: 'none',
  cursor: 'pointer',
  transition: 'background-color 0.2s',
  ':hover': {
    backgroundColor: '#e2e8f0',
  },
});
