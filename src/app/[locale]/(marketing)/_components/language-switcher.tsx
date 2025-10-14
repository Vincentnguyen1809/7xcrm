'use client';

import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { localeLabels, locales, localeCookieName, type Locale } from '@/i18n/routing';

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter();
  const pathname = usePathname();
  const [current, setCurrent] = React.useState<Locale>(locale);

  React.useEffect(() => {
    setCurrent(locale);
  }, [locale]);

  function buildPath(targetLocale: Locale) {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split('/');
    segments[1] = targetLocale;
    return segments.join('/') || `/${targetLocale}`;
  }

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.target.value as Locale;
    document.cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=${60 * 60 * 24 * 365}`;
    router.push(buildPath(nextLocale));
  }

  return (
    <label className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
      <span className="sr-only">Language</span>
      <select
        value={current}
        onChange={handleChange}
        className="h-9 rounded-md border border-input bg-transparent px-2 text-xs font-medium uppercase tracking-wide"
        aria-label="Language"
      >
        {locales.map((loc) => (
          <option key={loc} value={loc}>
            {localeLabels[loc]}
          </option>
        ))}
      </select>
    </label>
  );
}
