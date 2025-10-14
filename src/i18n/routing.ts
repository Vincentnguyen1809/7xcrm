export const locales = ['en', 'vi'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeCookieName = process.env.NEXT_LOCALE_COOKIE_NAME || 'NEXT_LOCALE';

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  vi: 'Tiếng Việt'
};
