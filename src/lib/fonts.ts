import { Inter, Noto_Sans } from 'next/font/google';

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

export const notoSans = Noto_Sans({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-noto',
  display: 'swap'
});
