'use client';
import React from 'react';
import Image from 'next/image';
import { ArrowRightIcon, CheckIcon } from '@heroicons/react/24/outline';
import { useTranslations, useLocale } from 'next-intl';

const AboutSection = () => {
  const t = useTranslations('about');
  const locale = useLocale();
  const points = t.raw('points') as string[];

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="absolute right-0 top-10 h-72 w-72 bg-dots opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Mosaico de imágenes */}
          <div className="relative mx-auto w-full max-w-xl pb-12 pr-4 sm:pb-14">
            <div className="relative h-72 overflow-hidden rounded-[2.25rem] border border-brand-100 shadow-2xl shadow-brand-900/15 sm:h-96">
              <Image src="/images/nosotros-equipo.jpg" alt="Especialistas de Plataformatec en reunión de trabajo" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-2 right-0 h-36 w-36 overflow-hidden rounded-3xl border-4 border-white shadow-xl shadow-brand-900/20 sm:h-44 sm:w-44">
              <Image src="/images/nosotros-analisis.jpg" alt="Análisis técnico especializado" fill sizes="176px" className="object-cover" />
            </div>

            <div className="absolute -left-3 top-10 hidden h-28 w-28 overflow-hidden rounded-2xl border-4 border-white shadow-xl shadow-brand-900/20 lg:block">
              <Image src="/images/nosotros-colaboracion.jpg" alt="Trabajo colaborativo" fill sizes="112px" className="object-cover" />
            </div>

            <div className="absolute -bottom-3 left-2 flex items-center gap-3 rounded-2xl border border-brand-100 bg-white/95 px-4 py-3 shadow-[0_20px_45px_-22px_rgba(49,46,129,0.55)] backdrop-blur sm:left-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-aqua-500 text-white">
                <CheckIcon className="h-5 w-5" />
              </span>
              <span className="max-w-[150px] text-xs font-bold leading-snug text-ink">{t('points.0')}</span>
            </div>
          </div>

          {/* Texto */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
              {t('badge')}
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {t('title')}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              {t('description')}
            </p>

            <ul className="mt-8 space-y-3">
              {points.map((point, index) => (
                <li key={index} className="flex items-start gap-3 text-sm font-semibold text-slate-700 sm:text-base">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-aqua-100 text-aqua-700">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <a
              href={`/${locale}/la-organizacion`}
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-base font-bold text-white shadow-lg shadow-ink/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-800"
            >
              <span>{t('cta')}</span>
              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
