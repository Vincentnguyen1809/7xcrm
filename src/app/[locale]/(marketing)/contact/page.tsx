import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n/routing';
import { ContactForm } from '../_components/contact-form';

export default async function ContactPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'contact' });

  return (
    <div className="bg-gradient-to-b from-background via-background to-muted/20 py-24">
      <div className="container mx-auto grid max-w-5xl gap-12 px-4 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div className="space-y-6">
          <h1 className="text-4xl font-semibold tracking-tight">{t('title')}</h1>
          <p className="text-lg text-muted-foreground">{t('description')}</p>
          <div className="rounded-3xl border border-primary/20 bg-primary/5 p-6 text-sm text-muted-foreground">
            <p className="font-medium text-primary">
              {locale === 'vi'
                ? 'Ưu tiên lịch demo cho đội nhóm từ 10 tư vấn viên trở lên.'
                : 'Priority demos for teams with 10+ advisors.'}
            </p>
            <p className="mt-3">
              {locale === 'vi'
                ? 'Chúng tôi sẽ chuẩn bị dữ liệu và use case theo mô hình phân tầng của đại lý bạn.'
                : 'We tailor each session with data models and use cases that mirror your hierarchy and carrier mix.'}
            </p>
          </div>
        </div>
        <ContactForm
          labels={{
            name: t('form.name'),
            email: t('form.email'),
            company: t('form.company'),
            phone: t('form.phone'),
            message: t('form.message'),
            honeypot: t('form.honeypot'),
            submit: t('form.submit'),
            success: t('form.success'),
            error: t('form.error'),
            invalidCaptcha: t('form.invalidCaptcha'),
            spam: t('form.spam'),
            rateLimited: t('form.rateLimited')
          }}
        />
      </div>
    </div>
  );
}
