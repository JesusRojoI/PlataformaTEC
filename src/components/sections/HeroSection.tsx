'use client';
import React from 'react';
import Image from 'next/image';
import { ArrowRightIcon, CheckCircleIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { useTranslations, useLocale } from 'next-intl';

const HeroSection = () => {
  const t = useTranslations('hero');
  const locale = useLocale();
  const title = t('title');
  const highlight = t('titleHighlight');
  const parts = title.split(highlight);
  const pillars = t.raw('pillars') as string[];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-aqua-50">
      <div className="absolute inset-0 bg-grid opacity-70" />
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-aqua-300/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-24 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-32 lg:pt-20">
        {/* Texto */}
        <div className="animate-fade-up lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-700 shadow-sm backdrop-blur">
            <SparklesIcon className="h-4 w-4 text-aqua-500" />
            {t('badge')}
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.55rem]">
            {parts.length > 1 ? (
              <>
                {parts[0]}
                <span className="text-gradient">{highlight}</span>
                {parts[1]}
              </>
            ) : (
              title
            )}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {t('description')}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`/${locale}/la-organizacion`}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-aqua-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-600/35"
            >
              <span>{t('cta')}</span>
              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-200 bg-white/80 px-7 py-4 text-base font-bold text-brand-800 backdrop-blur transition-all duration-300 hover:border-brand-400 hover:bg-white"
            >
              {t('secondaryCta')}
            </a>
          </div>

          <ul className="mt-9 grid gap-3 sm:grid-cols-1">
            {pillars.map((pillar, index) => (
              <li key={index} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aqua-100 text-aqua-700">
                  <CheckCircleIcon className="h-4 w-4" />
                </span>
                {pillar}
              </li>
            ))}
          </ul>
        </div>

        {/* Composición visual */}
        <div className="relative animate-fade-up animation-delay-150 lg:col-span-6">
          <div className="absolute -right-6 -top-8 hidden h-32 w-32 rounded-3xl bg-gradient-to-br from-brand-500/20 to-aqua-400/30 blur-2xl sm:block" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] border border-white/70 shadow-2xl shadow-brand-900/20">
            <Image
              src="/images/hero-ciencia-tecnologia.jpg"
              alt="Soluciones tecnológicas de Plataformatec"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/55 via-ink/10 to-transparent" />
            <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-700 shadow-md backdrop-blur">
              {t('floatBadge')}
            </div>
          </div>

          <div className="absolute -left-3 -top-7 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_24px_50px_-20px_rgba(49,46,129,0.5)] backdrop-blur sm:flex lg:-left-8 animate-floaty">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-aqua-500 text-white">
              <SparklesIcon className="h-6 w-6" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold text-ink">{t('floatTitle')}</p>
              <p className="text-xs font-medium text-slate-500">{t('floatText')}</p>
            </div>
          </div>

          <div className="absolute -bottom-8 right-4 hidden h-32 w-44 overflow-hidden rounded-2xl border-4 border-white shadow-xl shadow-brand-900/25 sm:block lg:right-0 animate-floaty-slow">
            <Image
              src="/images/hero-especialistas.jpg"
              alt="Especialistas de Plataformatec"
              fill
              sizes="176px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/45 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
