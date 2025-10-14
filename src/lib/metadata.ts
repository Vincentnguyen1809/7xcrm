import type { MetadataRoute } from 'next';
import { siteConfig } from './site';

export function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/'],
      disallow: ['/api/']
    },
    sitemap: `${siteConfig.url}/sitemap.xml`
  };
}

export function manifest() {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2563eb'
  };
}
