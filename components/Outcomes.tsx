'use client';

import { useTranslations } from 'next-intl';
import { TrendingUp, Clock, Target } from 'lucide-react';

export default function Outcomes() {
  const t = useTranslations('home.outcomes');

  const outcomes = [
    {
      icon: TrendingUp,
      title: t('revenue.title'),
      description: t('revenue.description'),
    },
    {
      icon: Clock,
      title: t('efficiency.title'),
      description: t('efficiency.description'),
    },
    {
      icon: Target,
      title: t('focus.title'),
      description: t('focus.description'),
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {outcomes.map((outcome) => {
            const Icon = outcome.icon;
            return (
              <div key={outcome.title} className="text-center">
                <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                  <Icon className="h-10 w-10" />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-gray-900">
                  {outcome.title}
                </h3>
                <p className="text-lg text-gray-600">
                  {outcome.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
