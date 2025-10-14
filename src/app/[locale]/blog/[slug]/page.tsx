import { notFound } from 'next/navigation';
import { allGuides } from 'contentlayer/generated';
import { useMDXComponent } from 'next-contentlayer/hooks';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import type { HTMLAttributes } from 'react';
import { formatDate, cn } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';
import { locales } from '@/i18n/routing';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { locale: Locale; slug: string } }): Promise<Metadata> {
  const { locale, slug } = params;
  const post = allGuides.find((guide) => guide.slug === slug && guide.locale === locale);
  if (!post) {
    return {};
  }
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      locale,
      url: post.url
    }
  };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return allGuides.map((guide) => ({ locale: guide.locale, slug: guide.slug }));
}

const components = {
  h2: (props: HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className={cn('mt-12 scroll-m-20 text-3xl font-semibold tracking-tight', props.className)} {...props} />
  ),
  h3: (props: HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className={cn('mt-8 scroll-m-20 text-2xl font-semibold tracking-tight', props.className)} {...props} />
  ),
  p: (props: HTMLAttributes<HTMLParagraphElement>) => (
    <p className={cn('leading-7 text-muted-foreground [&:not(:first-child)]:mt-6', props.className)} {...props} />
  ),
  ul: (props: HTMLAttributes<HTMLUListElement>) => (
    <ul className={cn('ml-6 list-disc text-muted-foreground [&>li]:mt-2', props.className)} {...props} />
  )
};

export default async function BlogPost({ params }: { params: { locale: Locale; slug: string } }) {
  const { locale, slug } = params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const post = allGuides.find((guide) => guide.slug === slug && guide.locale === locale);

  if (!post) {
    notFound();
  }

  const MDXContent = useMDXComponent(post.body.code);
  const t = await getTranslations({ locale, namespace: 'blog' });

  return (
    <article className="bg-gradient-to-b from-background to-muted/10 py-24">
      <div className="container mx-auto max-w-3xl px-4">
        <Link href={`/${locale}/blog`} className="text-sm font-semibold text-primary">
          ← {t('back')}
        </Link>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight">{post.title}</h1>
        <p className="mt-4 text-sm uppercase tracking-widest text-muted-foreground">
          {formatDate(post.date, locale)} · {post.author}
        </p>
        <div className="prose prose-slate mt-12 max-w-none dark:prose-invert">
          <MDXContent components={components} />
        </div>
      </div>
    </article>
  );
}
