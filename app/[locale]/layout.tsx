import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: '7xCRM - All-in-one CRM for Life Insurance',
  description: 'Built for agents and agencies who want to grow their business without the complexity. Manage leads, automate follow-ups, and close more deals—all in one place.',
  keywords: ['CRM', 'Life Insurance', 'Insurance CRM', 'Marketing Automation', 'Lead Management'],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0284c7',
};

export default async function LocaleLayout({
  children,
  params: {locale}
}: {
  children: React.ReactNode;
  params: {locale: string};
}) {
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head />
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
