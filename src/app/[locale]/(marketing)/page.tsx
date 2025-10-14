import { Hero } from '@/components/marketing/hero';
import { LogoCloud } from '@/components/marketing/logo-cloud';
import { Features } from '@/components/marketing/features';
import { Workflow } from '@/components/marketing/workflow';
import { BlogPreview } from '@/components/marketing/blog-preview';
import { CallToAction } from '@/components/marketing/call-to-action';
import type { Locale } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n/routing';

export default function MarketingHome({ params }: { params: { locale: Locale } }) {
  const { locale } = params;

  if (!locales.includes(locale)) {
    notFound();
  }

  return (
    <div className="space-y-0">
      {/* @ts-expect-error Async Server Component */}
      <Hero locale={locale} />
      {/* @ts-expect-error Async Server Component */}
      <LogoCloud locale={locale} />
      {/* @ts-expect-error Async Server Component */}
      <Features locale={locale} />
      {/* @ts-expect-error Async Server Component */}
      <Workflow locale={locale} />
      {/* @ts-expect-error Async Server Component */}
      <BlogPreview locale={locale} />
      {/* @ts-expect-error Async Server Component */}
      <CallToAction locale={locale} />
    </div>
  );
}
