import { globalStyle } from '@vanilla-extract/css';

globalStyle(':root', {
  vars: {
    '--background': '#ffffff',
    '--foreground': '#171717',
  },
  fontFamily: '"Noto Sans", Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
  lineHeight: '1.5',
  fontWeight: '400',
});

globalStyle('body', {
  background: 'var(--background)',
  color: 'var(--foreground)',
  margin: 0,
});

globalStyle('@media (prefers-color-scheme: dark)', {
  vars: {
    '--background': '#0a0a0a',
    '--foreground': '#ededed',
  },
});
