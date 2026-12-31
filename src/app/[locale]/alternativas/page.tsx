'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ShoppingCartIcon, EyeIcon } from '@heroicons/react/24/outline';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import { productos, ProductoData } from '@/data/productos';
import ContactForm from '@/components/forms/ContactForm';
import PageHero from '@/components/layout/PageHero';
import { useTranslations, useLocale } from 'next-intl';
import toast from 'react-hot-toast';

const AlternativasPage = () => {
  const t = useTranslations('products');
  const pt = useTranslations('productDetail');
  const contactT = useTranslations('contact');
  const locale = useLocale();
  const { addToCart } = useCart();
  const { formatPrice, isLoading: currencyLoading } = useCurrency();
  const router = useRouter();

  const productNames = pt.raw('items') as Array<{ name: string }>;
  const pageTitle = locale === 'en' ? 'Solutions' : 'Soluciones';

  const handleAddToCart = (producto: ProductoData) => {
    const translatedName = productNames[producto.translationIndex]?.name || producto.nombre;

    if (producto.precio === 0) {
      document.getElementById('contacto-seccion')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    addToCart({
      id: producto.id,
      name: translatedName,
      price: producto.precio,
      slug: producto.slug,
      description: producto.descripcion,
    });
    toast.success(`${translatedName} ${locale === 'en' ? 'added to cart' : 'agregado al carrito'}`, {
      icon: '🛒',
      style: { background: '#14123a', color: '#ffffff', border: '2px solid #6366f1', fontWeight: 'bold' },
    });
    setTimeout(() => router.push(`/${locale}/carrito`), 1000);
  };

  return (
    <main className="bg-mist">
      <PageHero title={pageTitle} homeLabel={locale === 'en' ? 'Home' : 'Inicio'} />

      <section className="relative overflow-hidden py-20 lg:py-24">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
              {locale === 'en' ? 'ALL SOLUTIONS' : 'TODAS LAS SOLUCIONES'}
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">{t('title')}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{t('description')}</p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {productos.map((producto) => {
              const translatedName = productNames[producto.translationIndex]?.name || producto.nombre;
              return (
                <article
                  key={producto.id}
                  className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-brand-100 bg-white p-3 shadow-[0_20px_50px_-32px_rgba(49,46,129,0.45)] transition-all duration-500 hover:-translate-y-2 hover:border-brand-300 hover:shadow-[0_30px_60px_-30px_rgba(49,46,129,0.5)]"
                >
                  <a href={`/${locale}/producto/${producto.slug}`} className="relative block h-48 overflow-hidden rounded-[1.35rem]">
                    <Image
                      src={producto.imagen}
                      alt={translatedName}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      unoptimized={producto.imagen.startsWith('http')}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full bg-aqua-500/95 px-5 py-2 text-sm font-bold text-white shadow-lg">
                        <EyeIcon className="h-4 w-4" />
                        {locale === 'en' ? 'View details' : 'Ver detalles'}
                      </span>
                    </div>
                  </a>

                  <div className="flex grow flex-col px-4 pb-5 pt-5">
                    <a href={`/${locale}/producto/${producto.slug}`}>
                      <h3 className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand-700">{translatedName}</h3>
                    </a>

                    <div className="mt-4 rounded-2xl bg-mist px-4 py-3 text-center">
                      <p className="font-display text-2xl font-bold text-brand-700">
                        {producto.precio === 0
                          ? locale === 'en' ? 'Custom' : 'Personalizada'
                          : currencyLoading ? '...' : formatPrice(producto.precio)}
                      </p>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{t('price')}</p>
                    </div>

                    <div className="mt-auto space-y-3 pt-5">
                      <button
                        onClick={() => handleAddToCart(producto)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-aqua-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-600/30"
                      >
                        <ShoppingCartIcon className="h-5 w-5" />
                        <span>
                          {producto.precio === 0
                            ? locale === 'en' ? 'Request a quote' : 'Solicitar cotización'
                            : t('addToCart')}
                        </span>
                      </button>
                      <a href={`/${locale}/producto/${producto.slug}`} className="block text-center text-sm font-bold text-brand-700 transition-colors hover:text-aqua-600">
                        {t('viewDetails')} →
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contacto-seccion" className="scroll-mt-24 bg-gradient-to-b from-mist to-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
              {contactT('badge')}
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">{contactT('form.title')}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{contactT('form.description')}</p>
          </div>
          <div className="mx-auto max-w-2xl">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
};

export default AlternativasPage;
