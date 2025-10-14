import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';

const logos = ['AstraLife', 'InfinityCare', 'SunPeak', 'BlueShield', 'Lotus Mutual', 'PrimeSure'];

export async function LogoCloud({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'logos' });

  return (
    <section className="border-y border-border/50 bg-muted/40 py-12">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
          {t('title')}
        </p>
        <div className="mt-8 grid grid-cols-2 gap-6 text-center text-lg font-semibold text-muted-foreground sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((logo) => (
            <span key={logo} className="rounded-xl bg-background/60 px-4 py-3 shadow-sm">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
