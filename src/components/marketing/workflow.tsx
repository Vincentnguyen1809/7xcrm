import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Badge } from '@/components/ui/badge';

export async function Workflow({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'workflow' });
  const steps = t.raw('steps') as { name: string; description: string }[];

  return (
    <section id="workflow" className="bg-gradient-to-b from-background via-background to-muted/30 py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-4 uppercase">
            {locale === 'vi' ? 'Quy trình thống nhất' : 'Unified workflow'}
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('title')}</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {steps.map((step, index) => (
            <div key={step.name} className="rounded-3xl border border-border/60 bg-background/80 p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                  {(index + 1).toString().padStart(2, '0')}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{step.name}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
