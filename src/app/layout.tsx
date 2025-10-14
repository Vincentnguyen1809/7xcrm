import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { siteConfig } from '@/lib/site';
import '@/styles/globals.css';
import { inter, notoSans } from '@/lib/fonts';
import { defaultLocale, localeCookieName } from '@/i18n/routing';

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.shortName}`
  },
  description: siteConfig.description,
  keywords: [
    'life insurance CRM',
    'insurance distribution',
    'advisor onboarding',
    'commission tracking',
    'SevenX CRM'
  ],
  alternates: {
    canonical: siteConfig.url
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [{ url: siteConfig.ogImage }]
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage]
  }
};

export const viewport: Viewport = {
  themeColor: '#2563eb'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = cookies().get(localeCookieName)?.value ?? defaultLocale;
  return (
    <html lang={locale} suppressHydrationWarning className={`${inter.variable} ${notoSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
