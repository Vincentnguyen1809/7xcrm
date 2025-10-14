'use client';

import { useTranslations } from 'next-intl';

export default function Integrations() {
  const t = useTranslations('home.integrations');

  const integrations = [
    { name: 'Zapier', comingSoon: false },
    { name: 'Salesforce', comingSoon: false },
    { name: 'HubSpot', comingSoon: false },
    { name: 'Gmail', comingSoon: false },
    { name: 'Outlook', comingSoon: false },
    { name: 'Slack', comingSoon: false },
    { name: 'QuickBooks', comingSoon: true },
    { name: 'Calendly', comingSoon: false },
    { name: 'Zoom', comingSoon: false },
    { name: 'DocuSign', comingSoon: true },
    { name: 'Mailchimp', comingSoon: false },
    { name: 'Stripe', comingSoon: true },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {integrations.map((integration) => (
            <div
              key={integration.name}
              className="relative flex items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <span className="text-sm font-semibold text-gray-700 text-center">
                {integration.name}
              </span>
              {integration.comingSoon && (
                <span className="absolute top-2 right-2 text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded">
                  {t('comingSoon')}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
