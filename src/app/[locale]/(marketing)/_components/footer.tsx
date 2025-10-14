import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { type Locale } from '@/i18n/routing';

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'footer' });

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-muted/20">
      <div className="container mx-auto flex flex-col gap-4 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>{t('copyright', { year })}</p>
        <div className="flex gap-6">
          <Link href={`/${locale}/privacy`} className="hover:text-foreground">
            {t('privacy')}
          </Link>
          <Link href={`/${locale}/terms`} className="hover:text-foreground">
            {t('terms')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
