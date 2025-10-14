'use client';

import { useTranslations } from 'next-intl';
import { X, CheckCircle } from 'lucide-react';

export default function ProblemSolution() {
  const t = useTranslations('home.problemSolution');

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* The Challenge */}
          <div className="rounded-2xl bg-red-50 p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              {t('challengeTitle')}
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <X className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">{t('problem1')}</p>
              </div>
              <div className="flex gap-4">
                <X className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">{t('problem2')}</p>
              </div>
              <div className="flex gap-4">
                <X className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">{t('problem3')}</p>
              </div>
            </div>
          </div>

          {/* The Solution */}
          <div className="rounded-2xl bg-green-50 p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              {t('solutionTitle')}
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">{t('solution1')}</p>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">{t('solution2')}</p>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-700">{t('solution3')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
