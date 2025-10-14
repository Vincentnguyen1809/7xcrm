import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export async function Features({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'features' });
  const items = t.raw('items') as { name: string; description: string }[];

  return (
    <section id="features" className="py-24">
      <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.6fr_1fr] lg:items-start">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('title')}</h2>
          <p className="text-lg text-muted-foreground">{t('description')}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <Card key={item.name} className="h-full border-border/70 bg-card/60 backdrop-blur">
              <CardHeader>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-xl border border-dashed border-primary/30 bg-primary/5 p-4 text-sm text-muted-foreground">
                  {locale === 'vi'
                    ? 'Kịch bản và báo cáo có thể tùy chỉnh theo từng cấp bậc, hãng bảo hiểm và KPI.'
                    : 'Configure playbooks and dashboards per hierarchy level, carrier, and KPI.'}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
