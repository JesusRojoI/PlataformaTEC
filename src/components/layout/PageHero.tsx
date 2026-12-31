'use client';
import React from 'react';
import { useLocale } from 'next-intl';

interface PageHeroProps {
  title: string;
  homeLabel: string;
  sectionLabel?: string;
  children?: React.ReactNode;
}

const PageHero = ({ title, homeLabel, sectionLabel, children }: PageHeroProps) => {
  const locale = useLocale();

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 bg-grid-light opacity-70" />
      <div className="absolute -right-20 -top-28 h-96 w-96 rounded-full bg-brand-600/40 blur-3xl" />
      <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-aqua-500/25 blur-3xl" />
      <div className="absolute left-0 top-1/2 h-40 w-1 -translate-y-1/2 bg-gradient-to-b from-brand-400 to-aqua-400" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 sm:text-sm">
          <a href={`/${locale}`} className="transition-colors hover:text-aqua-300">
            {homeLabel}
          </a>
          <span className="text-aqua-400">/</span>
          <span className="text-aqua-300">{sectionLabel || title}</span>
        </nav>
        <h1 className="max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
};

export default PageHero;
