'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ShoppingCartIcon, ArrowRightIcon, EyeIcon } from '@heroicons/react/24/outline';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useTranslations, useLocale } from 'next-intl';
import toast from 'react-hot-toast';

const productSlugs = [
  'desarrollo-de-producto-innovador',
  'transformacion-digital-integral',
  'auditoria-tecnica-completa',
];

const productPrices = [40439.0, 29479.0, 24479.0];
const productImages = [
  '/images/solucion-desarrollo-producto.jpg',
  '/images/solucion-transformacion-digital.jpg',
  '/images/solucion-auditoria-completa.jpg',
];
const productIds = ['prod-3', 'prod-2', 'prod-5'];

const ProductsSection = () => {
  const t = useTranslations('products');
  const pt = useTranslations('productDetail');
  const locale = useLocale();
  const { addToCart } = useCart();
  const { formatPrice, isLoading: currencyLoading } = useCurrency();
  const router = useRouter();

  const allProductNames = pt.raw('items') as Array<{ name: string }>;

  const featuredNames = [
    allProductNames[2]?.name || 'Desarrollo de Producto Innovador',
    allProductNames[1]?.name || 'Transformación Digital Integral',
    allProductNames[4]?.name || 'Auditoría Técnica Completa',
  ];

  const handleAddToCart = (index: number) => {
    const productName = featuredNames[index];
    const price = productPrices[index];

    addToCart({
      id: productIds[index],
      name: productName,
      price: price,
      slug: productSlugs[index],
      description: '',
    });
    toast.success(`${productName} ${locale === 'en' ? 'was added to your cart' : 'se agregó a tu carrito'}`, {
      icon: '🛒',
      style: { background: '#14123a', color: '#ffffff', border: '2px solid #6366f1', fontWeight: 'bold' },
    });
    setTimeout(() => router.push(`/${locale}/carrito`), 1000);
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="absolute left-0 top-24 h-72 w-72 rounded-full bg-aqua-100/60 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
              {t('badge')}
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {t('title')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{t('description')}</p>
          </div>
          <a
            href={`/${locale}/alternativas`}
            className="hidden items-center gap-2 rounded-full border border-brand-200 px-5 py-2.5 text-sm font-bold text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50 lg:inline-flex"
          >
            {t('cta')}
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {featuredNames.map((name, index) => (
            <article
              key={productIds[index]}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-brand-100 bg-white p-3 shadow-[0_20px_50px_-32px_rgba(49,46,129,0.45)] transition-all duration-500 hover:-translate-y-2 hover:border-brand-300 hover:shadow-[0_30px_60px_-30px_rgba(49,46,129,0.5)]"
            >
              <a href={`/${locale}/producto/${productSlugs[index]}`} className="relative block h-48 overflow-hidden rounded-[1.35rem]">
                <Image
                  src={productImages[index]}
                  alt={name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
                <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-700 backdrop-blur">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-full bg-aqua-500/95 px-5 py-2 text-sm font-bold text-white shadow-lg">
                    <EyeIcon className="h-4 w-4" />
                    {locale === 'en' ? 'View details' : 'Ver detalles'}
                  </span>
                </div>
              </a>

              <div className="flex grow flex-col px-4 pb-5 pt-5">
                <a href={`/${locale}/producto/${productSlugs[index]}`}>
                  <h3 className="font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-brand-700">
                    {name}
                  </h3>
                </a>

                <div className="mt-5 rounded-2xl bg-mist px-4 py-3 text-center">
                  <p className="font-display text-2xl font-bold text-brand-700">
                    {currencyLoading ? '...' : formatPrice(productPrices[index])}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{t('price')}</p>
                </div>

                <div className="mt-auto space-y-3 pt-5">
                  <button
                    onClick={() => handleAddToCart(index)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-aqua-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-600/30"
                  >
                    <ShoppingCartIcon className="h-5 w-5" />
                    <span>{t('addToCart')}</span>
                  </button>
                  <a
                    href={`/${locale}/producto/${productSlugs[index]}`}
                    className="block text-center text-sm font-bold text-brand-700 transition-colors hover:text-aqua-600"
                  >
                    {t('viewDetails')} →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center lg:hidden">
          <a
            href={`/${locale}/alternativas`}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white"
          >
            {t('cta')}
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
