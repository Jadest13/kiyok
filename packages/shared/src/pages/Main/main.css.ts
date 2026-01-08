import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  backgroundColor: '#f9fafb', // slate-50
  color: theme.colors.foreground,
  paddingBottom: '80px', // Space for FAB
});

// Header
export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0.75rem 1rem',
  backgroundColor: '#ffffff',
  borderBottom: '1px solid #e5e7eb',
  position: 'sticky',
  top: 0,
  zIndex: 100,
});

export const logo = style({
  fontSize: '1.25rem',
  fontWeight: '800',
  letterSpacing: '-0.02em',
});

export const iconButton = style({
  padding: '0.5rem',
  borderRadius: '50%',
  border: 'none',
  backgroundColor: 'transparent',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'background-color 0.2s',
  ':hover': {
    backgroundColor: '#f3f4f6',
  },
});

// Drawer
export const drawerOverlay = style({
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  zIndex: 1000,
  opacity: 0,
  visibility: 'hidden',
  transition: 'opacity 0.2s',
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
  width: '80%',
  maxWidth: '300px',
  backgroundColor: '#ffffff',
  zIndex: 1001,
  transform: 'translateX(-100%)',
  transition: 'transform 0.3s ease-out',
  padding: '1.5rem',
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
  padding: '0.875rem 1rem',
  borderRadius: '12px',
  fontSize: '1rem',
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'background-color 0.2s',
  ':hover': {
    backgroundColor: '#f3f4f6',
  },
});

// Title Section
export const titleSection = style({
  padding: '1.5rem 1rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const titleRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});

export const mainTitle = style({
  fontSize: '1.75rem',
  fontWeight: '800',
});

export const countBadge = style({
  fontSize: '0.875rem',
  color: '#6b7280',
  marginTop: '0.25rem',
});

// Filter popover
export const popover = style({
  position: 'absolute',
  top: '100%',
  right: 0,
  marginTop: '0.5rem',
  width: '240px',
  backgroundColor: '#ffffff',
  borderRadius: '16px',
  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  border: '1px solid #e1e8f0',
  padding: '1rem',
  zIndex: 50,
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const filterGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const filterLabel = style({
  fontSize: '0.75rem',
  fontWeight: '700',
  color: '#9ca3af',
  textTransform: 'uppercase',
});

export const filterSelect = style({
  width: '100%',
  padding: '0.5rem',
  borderRadius: '8px',
  border: '1px solid #e5e7eb',
  fontSize: '0.875rem',
});

// List
export const listContainer = style({
  padding: '0 1rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  '@media': {
    'screen and (min-width: 769px)': {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
    },
  },
});

// Card
export const card = style({
  backgroundColor: '#ffffff',
  borderRadius: '20px',
  padding: '1.25rem',
  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  border: '1px solid #f1f5f9',
  position: 'relative',
  cursor: 'pointer',
  transition: 'transform 0.2s, box-shadow 0.2s',
  ':hover': {
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  },
  ':active': {
    transform: 'scale(0.98)',
  },
});

export const cardHeader = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: '0.75rem',
});

export const cardTitle = style({
  fontSize: '1.125rem',
  fontWeight: '700',
  flex: 1,
  paddingRight: '1rem',
});

export const groupTag = style({
  display: 'inline-block',
  padding: '0.2rem 0.5rem',
  backgroundColor: '#f1f5f9',
  color: '#64748b',
  borderRadius: '6px',
  fontSize: '0.75rem',
  fontWeight: '600',
  marginTop: '0.25rem',
});

export const cardDate = style({
  fontSize: '0.75rem',
  color: '#94a3b8',
  marginTop: '0.5rem',
});

export const hiddenCard = style({
  opacity: 0.6,
  backgroundColor: '#f8fafc',
  borderStyle: 'dashed',
  borderColor: '#cbd5e1',
  ':hover': {
    opacity: 0.8,
  },
});

export const hiddenBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  padding: '0.2rem 0.5rem',
  backgroundColor: '#e2e8f0',
  color: '#475569',
  borderRadius: '6px',
  fontSize: '0.75rem',
  fontWeight: '600',
  marginTop: '0.25rem',
});

// Progress
export const progressSection = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.4rem',
  marginBottom: '1rem',
});

export const progressText = style({
  fontSize: '0.8rem',
  color: '#64748b',
  fontWeight: '500',
});

export const progressBarBg = style({
  height: '6px',
  backgroundColor: '#f1f5f9',
  borderRadius: '3px',
  overflow: 'hidden',
});

export const progressBarFill = style({
  height: '100%',
  backgroundColor: theme.colors.primary,
  borderRadius: '3px',
  transition: 'width 0.3s ease-out',
});

// Preview Items
export const previewList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.4rem',
  position: 'relative',
});

export const previewItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  color: '#475569',
});

export const previewFade = style({
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: '20px',
  background: 'linear-gradient(to top, #ffffff, rgba(255,255,255,0))',
  pointerEvents: 'none',
});

// More menu
export const moreMenuContainer = style({
  position: 'absolute',
  top: '2.5rem',
  right: '1rem',
  backgroundColor: '#ffffff',
  borderRadius: '12px',
  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
  border: '1px solid #e2e8f0',
  zIndex: 100,
  width: '120px',
  overflow: 'hidden',
});

export const moreMenuItem = style({
  padding: '0.75rem 1rem',
  fontSize: '0.875rem',
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'background-color 0.2s',
  ':hover': {
    backgroundColor: '#f1f5f9',
  },
});

export const deleteItem = style({
  color: '#ef4444',
  ':hover': {
    backgroundColor: '#fef2f2',
  },
});

// Modal
export const modalOverlay = style({
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
  padding: '1.75rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const modalActions = style({
  display: 'flex',
  gap: '0.75rem',
  marginTop: '0.5rem',
});

export const button = style({
  flex: 1,
  padding: '0.75rem',
  borderRadius: '12px',
  fontSize: '1rem',
  fontWeight: '600',
  border: 'none',
  cursor: 'pointer',
  transition: 'transform 0.1s, opacity 0.2s',
  ':active': {
    transform: 'scale(0.98)',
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

// FAB
export const fab = style({
  position: 'fixed',
  right: '1.5rem',
  bottom: '1.5rem',
  width: '56px',
  height: '56px',
  borderRadius: '28px',
  backgroundColor: theme.colors.primary,
  color: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.39)',
  border: 'none',
  cursor: 'pointer',
  zIndex: 100,
  transition: 'transform 0.2s, background-color 0.2s',
  ':hover': {
    transform: 'scale(1.1) rotate(90deg)',
    backgroundColor: '#1d4ed8',
  },
});

// Empty State
export const emptyState = style({
  padding: '4rem 2rem',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  gap: '1rem',
});

export const emptyIcon = style({
  width: '64px',
  height: '64px',
  color: '#e2e8f0',
  marginBottom: '0.5rem',
});
