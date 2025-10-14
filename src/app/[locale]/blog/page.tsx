import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allGuides } from 'contentlayer/generated';
import { getTranslations } from 'next-intl/server';
import { formatDate } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';
import { locales } from '@/i18n/routing';

export default async function BlogIndex({ params }: { params: { locale: Locale } }) {
  const { locale } = params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'blog' });

  const posts = allGuides
    .filter((guide) => guide.locale === locale)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-gradient-to-b from-background to-muted/10 py-24">
      <div className="container mx-auto max-w-5xl px-4">
        <h1 className="text-4xl font-semibold tracking-tight">{t('title')}</h1>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post._id} className="flex flex-col justify-between rounded-3xl border border-border/60 bg-background/90 p-8 shadow">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {formatDate(post.date, locale)}
                </p>
                <h2 className="text-2xl font-semibold leading-tight">{post.title}</h2>
                <p className="text-sm text-muted-foreground">{post.description}</p>
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <Link href={post.url} className="mt-8 inline-flex items-center text-sm font-semibold text-primary">
                {t('readMore')} →
              </Link>
            </article>
          ))}
          {posts.length === 0 && (
            <p className="text-muted-foreground">
              {locale === 'vi' ? 'Bài viết mới sẽ được cập nhật sớm.' : 'New articles are coming soon.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
