'use client';
import React from 'react';
import { MapPinIcon, PhoneIcon, EnvelopeIcon, ClockIcon } from '@heroicons/react/24/outline';
import ContactForm from '@/components/forms/ContactForm';
import PageHero from '@/components/layout/PageHero';
import { useTranslations, useLocale } from 'next-intl';

const SoportePage = () => {
  const t = useTranslations('contact');
  const locale = useLocale();
  const pageTitle = locale === 'en' ? 'Support' : 'Soporte';

  const cards = [
    {
      icon: MapPinIcon,
      title: t('info.address'),
      content: (
        <p className="text-sm leading-relaxed text-slate-600">
          Avenida Insurgentes Sur, Nº933, Int 102, Piso 1, Colonia Nápoles, Alcaldía Benito Juárez, C.P, 03810, CDMX
        </p>
      ),
    },
    {
      icon: PhoneIcon,
      title: t('info.phone'),
      content: (
        <a href="tel:+5215556824394" className="text-sm font-bold text-brand-700 transition-colors hover:text-aqua-600">
          +52 1 55 5682 4394
        </a>
      ),
    },
    {
      icon: EnvelopeIcon,
      title: locale === 'en' ? 'Support Email' : 'Correo de atención',
      content: (
        <a href="mailto:cuentanos@plataformatec.com.mx" className="break-all text-sm font-bold text-brand-700 transition-colors hover:text-aqua-600">
          cuentanos@plataformatec.com.mx
        </a>
      ),
    },
    {
      icon: ClockIcon,
      title: t('info.hours'),
      content: (
        <p className="text-sm leading-relaxed text-slate-600">
          {t('info.hoursValue')}
          <br />
          {t('info.saturday')}
        </p>
      ),
    },
  ];

  return (
    <main className="bg-mist">
      <PageHero title={pageTitle} homeLabel={locale === 'en' ? 'Home' : 'Inicio'} />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div key={index} className="rounded-3xl border border-brand-100 bg-white p-7 text-center shadow-[0_20px_45px_-32px_rgba(49,46,129,0.45)]">
                  <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-aqua-500 text-white shadow-lg shadow-brand-600/25">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mb-2 font-display text-lg font-bold text-ink">{card.title}</h3>
                  {card.content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <div className="mb-10 text-center">
              <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
                {t('form.title')}
              </p>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{t('form.title')}</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{t('form.description')}</p>
              <p className="mt-2 text-sm text-slate-500">
                {locale === 'en'
                  ? 'Complete the form and one of our advisors will contact you to design the perfect strategy for your company.'
                  : 'Completa el formulario y uno de nuestros asesores se pondrá en contacto contigo para diseñar la estrategia perfecta para tu empresa.'}
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-center font-display text-2xl font-bold text-ink sm:text-3xl">
              {locale === 'en' ? 'Our Location' : 'Nuestra Ubicación'}
            </h2>
            <div className="overflow-hidden rounded-[2rem] border border-brand-100 bg-white p-2 shadow-2xl shadow-brand-900/15">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=-99.185%2C19.395%2C-99.175%2C19.405&layer=mapnik&marker=19.400%2C-99.180"
                width="100%"
                height="400"
                style={{ border: 'none' }}
                loading="lazy"
                title="Ubicación de Plataformatec"
                className="rounded-[1.6rem]"
              />
            </div>
            <p className="mt-3 text-center text-xs font-medium text-slate-500">
              Avenida Insurgentes Sur, Nº933, Colonia Nápoles, CDMX
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SoportePage;
