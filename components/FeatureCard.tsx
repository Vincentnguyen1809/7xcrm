'use client';

import { ArrowRight, LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export default function FeatureCard({ icon: Icon, title, description, href }: FeatureCardProps) {
  return (
    <a
      href={href}
      className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
    >
      <div className="flex flex-col h-full">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-primary-100 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
          <Icon className="h-8 w-8" />
        </div>
        
        <h3 className="mb-3 text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
          {title}
        </h3>
        
        <p className="mb-6 text-gray-600 flex-grow">
          {description}
        </p>
        
        <div className="flex items-center text-primary-600 font-semibold group-hover:gap-2 transition-all">
          <span>Learn more</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </a>
  );
}
