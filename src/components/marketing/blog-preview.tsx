import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { allGuides } from 'contentlayer/generated';
import { formatDate } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';

export async function BlogPreview({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'blog' });
  const posts = allGuides
    .filter((guide) => guide.locale === locale)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('title')}</h2>
          <Link href={`/${locale}/blog`} className="text-sm font-semibold text-primary hover:text-primary/80">
            {t('readMore')} →
          </Link>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post._id} className="flex h-full flex-col justify-between rounded-2xl border border-border/60 bg-card/60 p-6">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {formatDate(post.date, locale)}
                </p>
                <h3 className="text-xl font-semibold leading-tight">{post.title}</h3>
                <p className="text-sm text-muted-foreground">{post.description}</p>
              </div>
              <Link href={post.url} className="mt-6 inline-flex items-center text-sm font-semibold text-primary">
                {t('readMore')} →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
