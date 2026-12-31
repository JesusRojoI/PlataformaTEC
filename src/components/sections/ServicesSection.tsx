'use client';
import React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  AcademicCapIcon,
  CommandLineIcon,
  LightBulbIcon,
  ChartBarSquareIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline';

const iconos = [
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  AcademicCapIcon,
  CommandLineIcon,
  LightBulbIcon,
  ChartBarSquareIcon,
];

const ServicesSection = () => {
  const t = useTranslations('services');
  const locale = useLocale();
  const servicios = t.raw('items') as Array<{ title: string; description: string }>;

  return (
    <section id="servicios" className="relative scroll-mt-24 overflow-hidden bg-mist py-20 lg:py-28">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
            {t('badge')}
          </p>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            {t('title')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{t('description')}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicios.map((servicio, index) => {
            const Icon = iconos[index];
            return (
              <article
                key={index}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-brand-100/80 bg-white p-7 shadow-[0_18px_40px_-30px_rgba(49,46,129,0.35)] transition-all duration-500 hover:-translate-y-2 hover:border-brand-300 hover:shadow-[0_28px_55px_-28px_rgba(49,46,129,0.45)]"
              >
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative mb-6 flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 via-brand-500 to-aqua-500 text-white shadow-lg shadow-brand-600/25 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3">
                    <Icon className="h-7 w-7" />
                  </span>
                  <span className="font-display text-4xl font-bold leading-none text-brand-100 transition-colors duration-500 group-hover:text-brand-200">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="relative font-display text-xl font-bold leading-snug text-ink">{servicio.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{servicio.description}</p>
                <div className="mt-6 h-1 w-10 rounded-full bg-gradient-to-r from-brand-500 to-aqua-400 transition-all duration-500 group-hover:w-20" />
              </article>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <a
            href={`/${locale}/opciones`}
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-base font-bold text-white shadow-lg shadow-ink/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-800"
          >
            <span>{t('cta')}</span>
            <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
