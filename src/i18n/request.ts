import { getRequestConfig } from 'next-intl/server';
import Negotiator from 'negotiator';
import { match as matchLocale } from '@formatjs/intl-localematcher';
import { cookies, headers } from 'next/headers';
import { defaultLocale, locales, localeCookieName } from './routing';

export default getRequestConfig(async ({ locale }) => {
  let resolvedLocale = locale;

  if (!resolvedLocale) {
    const cookieLocale = cookies().get(localeCookieName)?.value;
    if (cookieLocale && locales.includes(cookieLocale as typeof locales[number])) {
      resolvedLocale = cookieLocale;
    }
  }

  if (!resolvedLocale) {
    const negotiatorHeaders: Record<string, string> = {};
    headers().forEach((value, key) => {
      negotiatorHeaders[key] = value;
    });
    const languages = new Negotiator({ headers: negotiatorHeaders }).languages();
    resolvedLocale = matchLocale(languages, locales, defaultLocale);
  }

  if (!resolvedLocale || !locales.includes(resolvedLocale as typeof locales[number])) {
    resolvedLocale = defaultLocale;
  }

  const messages = (await import(`./messages/${resolvedLocale}.json`)).default;

  return {
    locale: resolvedLocale,
    messages
  };
});

export function setLocaleCookie(locale: string) {
  cookies().set(localeCookieName, locale, { path: '/', maxAge: 60 * 60 * 24 * 365 });
}

export function getLocaleCookieName() {
  return localeCookieName;
}
