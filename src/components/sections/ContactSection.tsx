'use client';
import React from 'react';
import { MapPinIcon, EnvelopeIcon, PhoneIcon, ClockIcon } from '@heroicons/react/24/outline';
import ContactForm from '@/components/forms/ContactForm';
import { useTranslations } from 'next-intl';

const ContactSection = () => {
  const t = useTranslations('contact');
  const infoT = useTranslations('contact.info');

  const contactInfo = [
    {
      icon: MapPinIcon,
      title: infoT('address'),
      lines: ['Avenida Insurgentes Sur, Nº933, Int 102, Piso 1', 'Colonia Nápoles, Alcaldía Benito Juárez', 'C.P. 03810, CDMX'],
    },
    {
      icon: EnvelopeIcon,
      title: infoT('email'),
      lines: ['cuentanos@plataformatec.com.mx'],
      href: 'mailto:cuentanos@plataformatec.com.mx',
    },
    {
      icon: PhoneIcon,
      title: infoT('phone'),
      lines: ['+52 1 55 5682 4394'],
      href: 'tel:+5215556824394',
    },
    {
      icon: ClockIcon,
      title: infoT('hours'),
      lines: [infoT('hoursValue'), infoT('saturday')],
    },
  ];

  return (
    <section id="contacto-seccion" className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-mist to-white py-20 lg:py-28">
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

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
          {/* Información */}
          <div className="lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-ink p-8 text-white shadow-2xl shadow-ink/25 sm:p-9">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/35 blur-3xl" />
              <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-aqua-500/25 blur-3xl" />

              <div className="relative">
                <h3 className="flex items-center gap-3 font-display text-2xl font-bold">
                  <span>{infoT('title')}</span>
                  <span className="h-1 w-10 rounded-full bg-gradient-to-r from-brand-400 to-aqua-400" />
                </h3>

                <div className="mt-9 space-y-7">
                  {contactInfo.map((item, index) => {
                    const Icon = item.icon;
                    const content = (
                      <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-aqua-300 backdrop-blur">
                          <Icon className="h-6 w-6" />
                        </span>
                        <div className="pt-0.5">
                          <p className="mb-1.5 text-sm font-bold uppercase tracking-wider text-aqua-300">{item.title}</p>
                          {item.lines.map((line, idx) => (
                            <p key={idx} className="text-sm leading-relaxed text-slate-300">
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    );

                    if (item.href) {
                      return (
                        <a
                          key={index}
                          href={item.href}
                          className="block rounded-2xl transition-all duration-300 hover:bg-white/5 hover:pl-2"
                        >
                          {content}
                        </a>
                      );
                    }
                    return <div key={index}>{content}</div>;
                  })}
                </div>

                <p className="mt-9 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-medium leading-relaxed text-slate-300">
                  {infoT('coverage')}
                </p>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
