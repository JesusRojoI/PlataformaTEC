'use client';
import React from 'react';
import PageHero from '@/components/layout/PageHero';
import { useTranslations, useLocale } from 'next-intl';

const TerminosCondicionesPage = () => {
  const t = useTranslations('terms');
  const locale = useLocale();

  return (
    <main className="min-h-screen bg-mist">
      <PageHero title={t('title')} homeLabel={locale === 'en' ? 'Home' : 'Inicio'} />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 rounded-[2rem] border border-brand-100 bg-white p-7 shadow-[0_28px_60px_-40px_rgba(49,46,129,0.5)] sm:p-10 md:p-12">
            {t.raw('sections')?.map((section: { title: string; subsections?: Array<{ heading: string; content: string }> }, i: number) => (
              <div key={i} className={i > 0 ? 'border-t border-brand-50 pt-8' : ''}>
                <h2 className="mb-4 font-display text-2xl font-bold text-ink">{section.title}</h2>
                <div className="space-y-4">
                  {section.subsections?.map((sub, j) => (
                    <div key={j}>
                      {sub.heading && <h3 className="mb-2 font-display text-base font-bold text-brand-700">{sub.heading}</h3>}
                      <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{sub.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default TerminosCondicionesPage;
