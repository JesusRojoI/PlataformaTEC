'use client';
import React from 'react';
import PageHero from '@/components/layout/PageHero';
import { useTranslations, useLocale } from 'next-intl';

const PoliticaReembolsoPage = () => {
  const t = useTranslations('refunds');
  const locale = useLocale();

  return (
    <main className="min-h-screen bg-mist">
      <PageHero title={t('title')} homeLabel={locale === 'en' ? 'Home' : 'Inicio'} />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 rounded-[2rem] border border-brand-100 bg-white p-7 shadow-[0_28px_60px_-40px_rgba(49,46,129,0.5)] sm:p-10 md:p-12">
            {t.raw('sections')?.map((section: { title: string; content?: string; items?: string[]; numberedItems?: string[] }, i: number) => (
              <div key={i} className={i > 0 ? 'border-t border-brand-50 pt-8' : ''}>
                <h2 className="mb-4 font-display text-2xl font-bold text-ink">{section.title}</h2>
                {section.content && <p className="mb-4 text-sm leading-relaxed text-slate-600 sm:text-base">{section.content}</p>}
                {section.items && (
                  <ul className="ml-1 space-y-2">
                    {section.items.map((item: string, j: number) => (
                      <li key={j} className="flex items-start text-sm leading-relaxed text-slate-600 sm:text-base">
                        <span className="mr-2 font-bold text-aqua-500">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {section.numberedItems && (
                  <ol className="ml-5 list-decimal space-y-2 marker:font-bold marker:text-brand-600">
                    {section.numberedItems.map((item: string, j: number) => (
                      <li key={j} className="text-sm leading-relaxed text-slate-600 sm:text-base">{item}</li>
                    ))}
                  </ol>
                )}
              </div>
            ))}

            <div className="rounded-2xl border border-aqua-200 bg-aqua-50 p-6 text-center">
              <p className="mb-2 font-semibold text-ink">{t('guarantee')}</p>
              <p className="text-sm text-slate-600">{t('address')}</p>
              <p className="text-sm text-slate-600">{t('phone')}</p>
              <a href="mailto:cuentanos@plataformatec.com.mx" className="text-sm font-bold text-brand-700 underline-offset-4 hover:underline">
                cuentanos@plataformatec.com.mx
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PoliticaReembolsoPage;
