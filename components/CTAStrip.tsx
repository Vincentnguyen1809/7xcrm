'use client';

import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';

export default function CTAStrip() {
  const t = useTranslations('home.finalCta');

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-r from-primary-600 to-primary-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8">
            {t('subtitle')}
          </p>
          
          <div className="flex flex-col items-center gap-4">
            <a
              href="#demo"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-primary-600 shadow-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600 transition-all duration-200 hover:scale-105"
            >
              {t('cta')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            
            <p className="text-sm text-primary-100">
              {t('note')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
