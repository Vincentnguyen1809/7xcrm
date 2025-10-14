'use client';

import { useTranslations } from 'next-intl';
import FeatureCard from './FeatureCard';
import { 
  Users, 
  MessageSquare, 
  Megaphone, 
  Sparkles, 
  Workflow, 
  BarChart3 
} from 'lucide-react';

export default function FeatureGrid() {
  const t = useTranslations('home.features');

  const features = [
    {
      icon: Users,
      title: t('marketingCrm.title'),
      description: t('marketingCrm.description'),
      href: '/features/marketing-crm',
    },
    {
      icon: MessageSquare,
      title: t('chatInbox.title'),
      description: t('chatInbox.description'),
      href: '/features/chat-inbox',
    },
    {
      icon: Megaphone,
      title: t('adsManager.title'),
      description: t('adsManager.description'),
      href: '/features/ads-manager',
    },
    {
      icon: Sparkles,
      title: t('marketingAssistant.title'),
      description: t('marketingAssistant.description'),
      href: '/features/marketing-assistant',
    },
    {
      icon: Workflow,
      title: t('workflows.title'),
      description: t('workflows.description'),
      href: '/features/workflows',
    },
    {
      icon: BarChart3,
      title: t('analytics.title'),
      description: t('analytics.description'),
      href: '/features/analytics',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
