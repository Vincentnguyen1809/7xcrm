import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/i18n/routing';

export async function CallToAction({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'cta' });

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-background to-background p-10 text-center shadow-lg">
          <h2 className="text-3xl font-semibold sm:text-4xl">{t('title')}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{t('description')}</p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <Link href={`/${locale}/contact`}>{t('button')}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
