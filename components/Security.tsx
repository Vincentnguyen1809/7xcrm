'use client';

import { useTranslations } from 'next-intl';
import { Shield, Lock, Database, RefreshCw } from 'lucide-react';

export default function Security() {
  const t = useTranslations('home.security');

  const features = [
    { icon: Shield, text: t('soc2') },
    { icon: Lock, text: t('gdpr') },
    { icon: Database, text: t('encryption') },
    { icon: RefreshCw, text: t('backup') },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 mb-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.text}
                className="flex flex-col items-center p-6 bg-gray-50 rounded-lg"
              >
                <Icon className="h-10 w-10 text-primary-600 mb-3" />
                <span className="text-sm font-semibold text-gray-700 text-center">
                  {feature.text}
                </span>
              </div>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-blue-50 border-l-4 border-primary-600 p-6 rounded">
            <p className="text-sm text-gray-700 leading-relaxed">
              {t('disclaimer')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
