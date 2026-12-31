'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronDownIcon, ChevronUpIcon, MapPinIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import ContactForm from '@/components/forms/ContactForm';
import PageHero from '@/components/layout/PageHero';
import { useTranslations, useLocale } from 'next-intl';

const LaOrganizacionPage = () => {
  const t = useTranslations('organization');
  const contactT = useTranslations('contact');
  const locale = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const accordionItems = [
    { title: t('value.commitment'), content: t('value.commitmentContent') },
    { title: t('value.mission'), content: t('value.missionContent') },
    { title: t('value.team'), content: t('value.teamContent') },
  ];

  return (
    <>
      <PageHero title={t('title')} homeLabel={t('breadcrumb')} />

      {/* Sobre nosotros */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="absolute right-0 top-8 h-72 w-72 bg-dots opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
                {t('about.badge')}
              </p>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                {t('about.title')}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">{t('about.description1')}</p>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{t('about.description2')}</p>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{t('about.description3')}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <div className="relative h-64 overflow-hidden rounded-[2rem] border border-brand-100 shadow-2xl shadow-brand-900/15">
                  <Image src="/images/organizacion-equipo.jpg" alt="Equipo de Plataformatec" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                </div>
              </div>
              <div>
                <div className="relative h-48 overflow-hidden rounded-3xl border border-brand-100 shadow-xl shadow-brand-900/15">
                  <Image src="/images/organizacion-analisis.jpg" alt="Análisis técnico de Plataformatec" fill sizes="240px" className="object-cover" />
                </div>
              </div>
              <div>
                <div className="relative h-48 overflow-hidden rounded-3xl border border-brand-100 shadow-xl shadow-brand-900/15">
                  <Image src="/images/organizacion-consultoria.jpg" alt="Consultoría científica" fill sizes="240px" className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valor + acordeón */}
      <section className="relative overflow-hidden bg-mist py-20 lg:py-28">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-aqua-200/40 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
              {t('value.badge')}
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {t('value.title')}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t('value.description')}
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {accordionItems.map((item, index) => {
              const open = openIndex === index;
              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    open ? 'border-brand-300 shadow-[0_24px_50px_-30px_rgba(49,46,129,0.45)]' : 'border-brand-100'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-brand-50/50"
                    aria-expanded={open}
                  >
                    <span className="font-display text-lg font-bold text-ink md:text-xl">{item.title}</span>
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${open ? 'bg-gradient-to-br from-brand-600 to-aqua-500 text-white' : 'bg-brand-50 text-brand-700'}`}>
                      {open ? <ChevronUpIcon className="h-5 w-5" /> : <ChevronDownIcon className="h-5 w-5" />}
                    </span>
                  </button>
                  {open && (
                    <div className="px-6 pb-6">
                      <div className="h-px w-full bg-brand-100" />
                      <p className="pt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{item.content}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
              {contactT('badge')}
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {contactT('form.title')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{contactT('form.description')}</p>
          </div>

          <div className="mx-auto mb-14 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-brand-100 bg-mist p-6 text-center">
              <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-aqua-500 text-white">
                <MapPinIcon className="h-6 w-6" />
              </span>
              <p className="mb-2 font-display text-base font-bold text-ink">{contactT('info.address')}</p>
              <p className="text-sm leading-relaxed text-slate-600">
                Avenida Insurgentes Sur, Nº933, Int 102, Piso 1, Colonia Nápoles, Alcaldía Benito Juárez, C.P, 03810, CDMX
              </p>
            </div>
            <div className="rounded-2xl border border-brand-100 bg-mist p-6 text-center">
              <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-aqua-500 text-white">
                <EnvelopeIcon className="h-6 w-6" />
              </span>
              <p className="mb-2 font-display text-base font-bold text-ink">{contactT('info.email')}</p>
              <a href="mailto:cuentanos@plataformatec.com.mx" className="text-sm font-bold text-brand-700 transition-colors hover:text-aqua-600">
                cuentanos@plataformatec.com.mx
              </a>
            </div>
            <div className="rounded-2xl border border-brand-100 bg-mist p-6 text-center">
              <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-aqua-500 text-white">
                <PhoneIcon className="h-6 w-6" />
              </span>
              <p className="mb-2 font-display text-base font-bold text-ink">{contactT('info.phone')}</p>
              <a href="tel:+5215556824394" className="text-sm font-bold text-brand-700 transition-colors hover:text-aqua-600">
                +52 1 55 5682 4394
              </a>
            </div>
          </div>

          <div className="mx-auto max-w-2xl">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
};

export default LaOrganizacionPage;
