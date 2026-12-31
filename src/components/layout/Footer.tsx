'use client';
import React from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';

const Footer = () => {
  const t = useTranslations('footer');
  const locale = useLocale();

  const companyLinks = [
    { href: '', label: t('home') },
    { href: '/la-organizacion', label: t('organization') },
    { href: '/opciones', label: t('options') },
    { href: '/alternativas', label: t('alternatives') },
    { href: '/soporte', label: t('support') },
  ];

  const legalLinks = [
    { href: '/politica-privacidad', label: t('privacy') },
    { href: '/terminos-y-condiciones', label: t('terms') },
    { href: '/politica-de-reembolso', label: t('refunds') },
  ];

  return (
    <footer className="relative overflow-hidden bg-ink text-slate-300">
      <div className="absolute inset-0 bg-grid-light opacity-60" />
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-600/25 blur-3xl" />
      <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-aqua-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Marca */}
          <div className="md:col-span-5">
            <a href={`/${locale}`} className="mb-5 inline-block">
              <Image
                src="/logo-light.svg"
                alt="Plataformatec"
                width={268}
                height={56}
                className="h-11 w-auto"
              />
            </a>
            <p className="mb-2 max-w-sm text-sm leading-relaxed text-slate-400">{t('address')}</p>
            <a href="tel:+5215556824394" className="block text-sm font-bold text-white transition-colors hover:text-aqua-300">
              {t('phone')}
            </a>
            <a href="mailto:cuentanos@plataformatec.com.mx" className="mt-1 block text-sm font-bold text-aqua-300 transition-colors hover:text-white">
              {t('email')}
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex h-11 items-center rounded-xl bg-white px-3 shadow-lg shadow-black/20">
                <Image src="/visa.svg" alt="Visa" width={60} height={32} className="h-7 w-auto object-contain" />
              </div>
              <div className="flex h-11 items-center rounded-xl bg-white px-3 shadow-lg shadow-black/20">
                <Image src="/mastercard.svg" alt="Mastercard" width={50} height={32} className="h-7 w-auto object-contain" />
              </div>
            </div>
          </div>

          {/* Compañía */}
          <div className="md:col-span-3">
            <h4 className="mb-5 font-display text-base font-bold uppercase tracking-[0.18em] text-white">
              {t('company')}
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${locale}${link.href}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-aqua-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-aqua-400" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-4">
            <h4 className="mb-5 font-display text-base font-bold uppercase tracking-[0.18em] text-white">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${locale}${link.href}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-aqua-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-brand-400" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>{t('copyright')}</p>
          <p className="font-semibold tracking-wide text-slate-500">plataformatec.com.mx</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
