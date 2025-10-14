import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/routing';
import { siteConfig } from '@/lib/site';
import { allGuides } from 'contentlayer/generated';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, '');

  const staticRoutes = locales.flatMap((locale) => [
    { url: `${baseUrl}/${locale}`, lastModified: new Date() },
    { url: `${baseUrl}/${locale}/contact`, lastModified: new Date() },
    { url: `${baseUrl}/${locale}/blog`, lastModified: new Date() }
  ]);

  const posts = allGuides.map((post) => ({
    url: `${baseUrl}${post.url}`,
    lastModified: new Date(post.date)
  }));

  return [...staticRoutes, ...posts];
}
