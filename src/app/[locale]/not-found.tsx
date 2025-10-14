import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

export default async function NotFound({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: 'notFound' });

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="space-y-3">
        <h1 className="text-5xl font-semibold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground">{t('description')}</p>
      </div>
      <Link href={`/${locale}`} className="text-sm font-semibold text-primary">
        {t('cta')}
      </Link>
    </div>
  );
}
