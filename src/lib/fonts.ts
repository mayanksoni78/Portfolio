import localFont from 'next/font/local';

export const changaOne = localFont({
  src: '../fonts/changa-one-latin-400.woff2',
  variable: '--font-heading',
  display: 'swap',
  weight: '400',
  style: 'normal',
});

export const inter = localFont({
  src: '../fonts/inter-latin-variable.woff2',
  variable: '--font-body',
  display: 'swap',
  weight: '100 900',
  style: 'normal',
});
