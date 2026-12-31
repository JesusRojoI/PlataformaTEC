'use client';
import React from 'react';
import Image from 'next/image';
import { CheckCircleIcon, MapPinIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import ContactForm from '@/components/forms/ContactForm';
import PageHero from '@/components/layout/PageHero';
import { useTranslations, useLocale } from 'next-intl';

const OpcionesPage = () => {
  const t = useTranslations('services');
  const contactT = useTranslations('contact');
  const locale = useLocale();
  const servicios = t.raw('items') as Array<{
    title: string;
    description: string;
    beneficios: string[];
  }>;

  const imagenes = [
    '/images/servicio-consultoria-cientifica.jpg',
    '/images/servicio-cumplimiento-normativo.jpg',
    '/images/servicio-formacion-tecnica.jpg',
    '/images/servicio-software-cientifico.jpg',
    '/images/servicio-innovacion-tecnologica.jpg',
    '/images/servicio-gestion-calidad.jpg',
  ];
  const pageTitle = locale === 'en' ? 'Services' : 'Servicios';

  return (
    <main className="bg-mist">
      <PageHero title={pageTitle} homeLabel={locale === 'en' ? 'Home' : 'Inicio'} />

      {servicios.map((servicio, index) => {
        const esPar = index % 2 === 0;
        return (
          <section key={index} className={`relative overflow-hidden py-20 lg:py-24 ${esPar ? 'bg-white' : 'bg-mist'}`}>
            <div className={`absolute top-16 h-64 w-64 rounded-full blur-3xl ${esPar ? 'right-0 bg-brand-100/60' : 'left-0 bg-aqua-100/60'}`} />
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <div className={esPar ? 'lg:order-1' : 'lg:order-2'}>
                  <div className="relative h-80 overflow-hidden rounded-[2.25rem] border border-brand-100 shadow-2xl shadow-brand-900/15 lg:h-[26rem]">
                    <Image src={imagenes[index]} alt={servicio.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent" />
                    <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-aqua-500 font-display text-base font-bold text-white shadow-lg">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <div className={esPar ? 'lg:order-2' : 'lg:order-1'}>
                  <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                    {servicio.title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-slate-600">{servicio.description}</p>

                  <div className="mt-7 rounded-3xl border border-brand-100 bg-mist p-6">
                    <h3 className="mb-4 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-brand-700">
                      <span className="h-1 w-8 rounded-full bg-gradient-to-r from-brand-600 to-aqua-400" />
                      {locale === 'en' ? 'Benefits' : 'Beneficios'}
                    </h3>
                    <ul className="space-y-3">
                      {servicio.beneficios.map((beneficio, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-aqua-600" />
                          <span className="text-sm font-medium leading-relaxed text-slate-700">{beneficio}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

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
              <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-aqua-500 text-white"><MapPinIcon className="h-6 w-6" /></span>
              <p className="mb-2 font-display text-base font-bold text-ink">{contactT('info.address')}</p>
              <p className="text-sm leading-relaxed text-slate-600">Avenida Insurgentes Sur, Nº933, Int 102, Piso 1, Colonia Nápoles, Alcaldía Benito Juárez, C.P, 03810, CDMX</p>
            </div>
            <div className="rounded-2xl border border-brand-100 bg-mist p-6 text-center">
              <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-aqua-500 text-white"><EnvelopeIcon className="h-6 w-6" /></span>
              <p className="mb-2 font-display text-base font-bold text-ink">{contactT('info.email')}</p>
              <a href="mailto:cuentanos@plataformatec.com.mx" className="text-sm font-bold text-brand-700 transition-colors hover:text-aqua-600">cuentanos@plataformatec.com.mx</a>
            </div>
            <div className="rounded-2xl border border-brand-100 bg-mist p-6 text-center">
              <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-aqua-500 text-white"><PhoneIcon className="h-6 w-6" /></span>
              <p className="mb-2 font-display text-base font-bold text-ink">{contactT('info.phone')}</p>
              <a href="tel:+5215556824394" className="text-sm font-bold text-brand-700 transition-colors hover:text-aqua-600">+52 1 55 5682 4394</a>
            </div>
          </div>

          <div className="mx-auto max-w-2xl">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
};

export default OpcionesPage;
