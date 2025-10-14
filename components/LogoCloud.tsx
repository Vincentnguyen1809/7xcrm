'use client';

import { useTranslations } from 'next-intl';

export default function LogoCloud() {
  const t = useTranslations('home.logoCloud');

  // Placeholder carrier/partner names
  const logos = [
    'MetLife',
    'Prudential',
    'AIG',
    'New York Life',
    'Northwestern Mutual',
    'MassMutual',
    'Guardian Life',
    'Principal',
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-12">
          {logos.map((logo) => (
            <div
              key={logo}
              className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <span className="text-lg font-semibold text-gray-400 hover:text-gray-600 transition-colors">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
