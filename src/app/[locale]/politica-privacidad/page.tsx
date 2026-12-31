'use client';
import React from 'react';
import PageHero from '@/components/layout/PageHero';
import { useTranslations, useLocale } from 'next-intl';

const PoliticaPrivacidadPage = () => {
  const t = useTranslations('privacy');
  const locale = useLocale();

  return (
    <main className="min-h-screen bg-mist">
      <PageHero title={t('title')} homeLabel={locale === 'en' ? 'Home' : 'Inicio'} />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 rounded-[2rem] border border-brand-100 bg-white p-7 shadow-[0_28px_60px_-40px_rgba(49,46,129,0.5)] sm:p-10 md:p-12">
            <div>
              <h2 className="mb-4 font-display text-2xl font-bold text-ink">{t('sections.0.title')}</h2>
              <p className="mb-4 text-sm leading-relaxed text-slate-600 sm:text-base">{t('sections.0.content1')}</p>
              <p className="mb-4 text-sm font-semibold text-ink sm:text-base">{t('sections.0.content2')}</p>
              <div className="space-y-2 rounded-2xl border border-brand-100 bg-mist p-5">
                {t.raw('sections.0.contact')?.map((line: string, i: number) => (
                  <p key={i} className="text-sm leading-relaxed text-slate-600">{line}</p>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{t('sections.0.content3')}</p>
            </div>

            {[1, 2, 3].map((sectionIndex) => (
              <div key={sectionIndex} className="border-t border-brand-50 pt-8">
                <h2 className="mb-4 font-display text-2xl font-bold text-ink">{t(`sections.${sectionIndex}.title`)}</h2>
                <div className="space-y-5">
                  {t.raw(`sections.${sectionIndex}.subsections`)?.map((sub: { heading: string; content: string }, i: number) => (
                    <div key={i}>
                      <h3 className="mb-2 font-display text-base font-bold text-brand-700">{sub.heading}</h3>
                      <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{sub.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="border-t border-brand-50 pt-8">
              <h2 className="mb-4 font-display text-2xl font-bold text-ink">{t('sections.4.title')}</h2>
              <div className="space-y-5">
                {t.raw('sections.4.rights')?.map((right: { heading: string; content: string }, i: number) => (
                  <div key={i}>
                    <h3 className="mb-2 font-display text-base font-bold text-brand-700">{right.heading}</h3>
                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{right.content}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 space-y-4 rounded-2xl border border-brand-100 bg-mist p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-brand-700">{t('sections.4.procedure.title')}</h3>
                {t.raw('sections.4.procedure.steps')?.map((step: { label: string; items?: string[] }, i: number) => (
                  <div key={i}>
                    <p className="text-sm font-semibold text-ink">{step.label}</p>
                    {step.items?.map((item: string, j: number) => (
                      <p key={j} className="ml-3 text-sm leading-relaxed text-slate-600">• {item}</p>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-aqua-200 bg-aqua-50 p-6 text-center">
              <h2 className="mb-3 font-display text-xl font-bold text-ink">{t('sections.5.title')}</h2>
              <p className="mb-2 text-sm text-slate-600 sm:text-base">{t('sections.5.content')}</p>
              <a href="mailto:cuentanos@plataformatec.com.mx" className="font-bold text-brand-700 underline-offset-4 hover:underline">
                cuentanos@plataformatec.com.mx
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PoliticaPrivacidadPage;
