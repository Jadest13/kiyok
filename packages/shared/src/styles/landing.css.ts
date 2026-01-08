import { style, globalStyle } from '@vanilla-extract/css';

export const container = style({
  width: '100%',
  minHeight: '100vh',
  backgroundColor: '#ffffff',
  color: '#1a1a1a',
  overflowX: 'hidden',
});

export const nav = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1.5rem 2rem',
  boxSizing: 'border-box',
  maxWidth: '1200px',
  margin: '0 auto',
  width: '100%',
  '@media': {
    'screen and (max-width: 768px)': {
      padding: '1rem 1.5rem',
    }
  }
});

export const logo = style({
  fontSize: '1.5rem',
  fontWeight: '800',
  color: '#000',
  textDecoration: 'none',
  letterSpacing: '-0.02em',
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: '1.25rem',
    }
  }
});

export const navButton = style({
  padding: '0.6rem 1.2rem',
  backgroundColor: '#000',
  color: '#fff',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '0.9rem',
  fontWeight: '600',
  transition: 'transform 0.2s, opacity 0.2s',
  ':hover': {
    opacity: 0.9,
    transform: 'translateY(-1px)',
  },
  '@media': {
    'screen and (max-width: 768px)': {
      padding: '0.5rem 1rem',
      fontSize: '0.85rem',
    }
  }
});

export const heroSection = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  padding: '8rem 2rem 6rem',
  maxWidth: '800px',
  margin: '0 auto',
  '@media': {
    'screen and (max-width: 768px)': {
      padding: '5rem 1.5rem 4rem',
    }
  }
});

export const heroTitle = style({
  fontSize: '4.5rem',
  fontWeight: '800',
  lineHeight: '1.1',
  marginBottom: '1.5rem',
  letterSpacing: '-0.04em',
  background: 'linear-gradient(135deg, #000 0%, #444 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: '2.75rem',
      lineHeight: '1.2',
    }
  }
});

export const heroSubtitle = style({
  fontSize: '1.25rem',
  color: '#666',
  marginBottom: '2.5rem',
  maxWidth: '600px',
  lineHeight: '1.6',
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: '1.1rem',
      marginBottom: '2rem',
    }
  }
});

export const ctaButton = style({
  padding: '1rem 2rem',
  backgroundColor: '#2563eb',
  color: '#fff',
  borderRadius: '50px',
  textDecoration: 'none',
  fontSize: '1.1rem',
  fontWeight: '600',
  boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.4)',
  transition: 'all 0.2s ease',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  ':hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 20px 25px -5px rgba(37, 99, 235, 0.5)',
    backgroundColor: '#1d4ed8',
  },
  '@media': {
    'screen and (max-width: 768px)': {
      padding: '0.9rem 1.8rem',
      fontSize: '1rem',
    }
  }
});

export const section = style({
  padding: '6rem 2rem',
  maxWidth: '1200px',
  margin: '0 auto',
  '@media': {
    'screen and (max-width: 768px)': {
      padding: '4rem 1.5rem',
    }
  }
});

export const sectionTitle = style({
  fontSize: '2.5rem',
  fontWeight: '700',
  marginBottom: '3rem',
  textAlign: 'center',
  letterSpacing: '-0.02em',
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: '2rem',
      marginBottom: '2rem',
    }
  }
});

export const featureGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '2rem',
  '@media': {
    'screen and (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: '1.5rem',
    }
  }
});

export const featureCard = style({
  padding: '2rem',
  borderRadius: '24px',
  backgroundColor: '#f8fafc',
  border: '1px solid #e2e8f0',
  transition: 'all 0.3s ease',
  ':hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 20px 40px -5px rgba(0, 0, 0, 0.05)',
    borderColor: '#cbd5e1',
  },
  '@media': {
    'screen and (max-width: 768px)': {
      padding: '1.5rem',
    }
  },
  selectors: {
    '&:hover': {
      backgroundColor: '#1d4ed8',
    color: '#FFFFFF',
    }
  }
});

export const featureIcon = style({
  width: '48px',
  height: '48px',
  marginBottom: '1.5rem',
  color: '#2563eb',
  '@media': {
    'screen and (max-width: 768px)': {
      width: '40px',
      height: '40px',
      marginBottom: '1rem',
    }
  },
});

export const featureTitle = style({
  fontSize: '1.25rem',
  fontWeight: '700',
  marginBottom: '0.75rem',
  color: '#1e293b',
});

export const featureDesc = style({
  color: '#64748b',
  lineHeight: '1.6',
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: '0.95rem',
    }
  }
});

export const footer = style({
  padding: '4rem 2rem',
  textAlign: 'center',
  color: '#94a3b8',
  borderTop: '1px solid #f1f5f9',
  marginTop: '4rem',
  '@media': {
    'screen and (max-width: 768px)': {
      padding: '3rem 1.5rem',
      fontSize: '0.85rem',
    }
  }
});

globalStyle('html, body', {
  margin: 0,
  padding: 0,
});
