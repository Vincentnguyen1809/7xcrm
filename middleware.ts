import type { NextRequest } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { defaultLocale, locales } from './src/i18n/routing';

const intlMiddleware = createIntlMiddleware({
  locales,
  defaultLocale,
  localeDetection: true
});

const securityHeaders: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'accelerometer=(), camera=(), microphone=(), geolocation=()'
};

export function middleware(request: NextRequest) {
  const response = intlMiddleware(request);
  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  return response;
}

export const config = {
  matcher: ['/((?!api/og|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)']
};
