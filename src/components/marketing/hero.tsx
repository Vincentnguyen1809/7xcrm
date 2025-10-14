import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Locale } from '@/i18n/routing';

interface HeroProps {
  locale: Locale;
}

export async function Hero({ locale }: HeroProps) {
  const t = await getTranslations({ locale, namespace: 'hero' });

  return (
    <section className="relative overflow-hidden pb-24 pt-16" id="hero">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <Badge variant="secondary" className="uppercase">
            {t('eyebrow')}
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{t('title')}</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">{t('subtitle')}</p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href={`/${locale}/contact`}>{t('primaryCta')}</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={`/${locale}#workflow`}>{t('secondaryCta')}</Link>
            </Button>
          </div>
          <dl className="grid grid-cols-2 gap-6 pt-4 sm:grid-cols-4">
            {[
              { label: 'Active advisors', value: '8,500+' },
              { label: 'Carrier integrations', value: '35' },
              { label: 'Avg. faster onboarding', value: '4x' },
              { label: 'Support satisfaction', value: '98%' }
            ].map((item) => (
              <div key={item.label}>
                <dt className="text-xs uppercase text-muted-foreground">{item.label}</dt>
                <dd className="text-2xl font-semibold text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-6 shadow-xl dark:from-slate-900 dark:via-slate-950 dark:to-blue-950">
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Advisor pipeline</p>
                <p className="text-3xl font-semibold">+62% QoQ</p>
              </div>
              <Image
                src="/images/dashboard-insight.svg"
                alt="SevenX CRM dashboard"
                width={720}
                height={480}
                className="rounded-2xl border border-white/60 shadow-md"
              />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-white/70 p-4 shadow-sm backdrop-blur dark:bg-white/5">
                  <p className="text-xs uppercase text-muted-foreground">Compliance tasks</p>
                  <p className="text-lg font-semibold">12 due soon</p>
                </div>
                <div className="rounded-2xl bg-white/70 p-4 shadow-sm backdrop-blur dark:bg-white/5">
                  <p className="text-xs uppercase text-muted-foreground">Renewal risk</p>
                  <p className="text-lg font-semibold text-rose-500">-18%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[40rem] bg-[radial-gradient(circle_at_top,#60a5fa_0%,rgba(96,165,250,0)_60%)] opacity-50" />
    </section>
  );
}
