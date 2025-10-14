import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { siteConfig } from '@/lib/site';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from './language-switcher';
import { type Locale } from '@/i18n/routing';
import { MobileNav } from './mobile-nav';

export async function Header({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'navigation' });

  const navItems: { href: string; label: string }[] = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}#features`, label: t('features') },
    { href: `/${locale}#workflow`, label: t('workflow') },
    { href: `/${locale}/blog`, label: t('blog') },
    { href: `/${locale}/contact`, label: t('contact') }
  ];

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border/50 bg-background/80 backdrop-blur">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link href={`/${locale}`} className="flex items-center gap-2 text-lg font-semibold">
          <span className="rounded-md bg-primary/10 px-2 py-1 text-primary">{siteConfig.shortName}</span>
          <span>{siteConfig.name}</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium sm:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <MobileNav items={navItems} placeholder={locale === 'vi' ? 'Danh mục' : 'Menu'} />
        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} />
          <Button asChild size="sm">
            <Link href={`/${locale}/contact`}>{t('contact')}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
