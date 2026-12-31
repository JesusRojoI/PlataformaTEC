'use client';
import React, { useEffect, useState } from 'react';
import { CheckCircleIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import PageHero from '@/components/layout/PageHero';
import { useTranslations, useLocale } from 'next-intl';

interface OrdenData {
  orderId: string;
  transactionId: string;
  customerName: string;
  customerEmail: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  subtotal: number;
  iva: number;
  descuento: number;
  descuentoPorcentaje: number;
  total: number;
  last4: string;
  direccion: string;
  ciudad: string;
  estado: string;
  cp: string;
  fecha: string;
  currency?: string;
  exchangeRate?: number;
}

const CompraExitosaPage = () => {
  const t = useTranslations('success');
  const ct = useTranslations('cart');
  const locale = useLocale();
  const [orden, setOrden] = useState<OrdenData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ordenGuardada = localStorage.getItem('plataformatec-ultima-orden');
    if (ordenGuardada) {
      try {
        const data: OrdenData = JSON.parse(ordenGuardada);
        setOrden(data);
      } catch {
        /* orden inválida */
      }
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-mist">
        <p className="font-display text-xl font-bold text-ink">...</p>
      </main>
    );
  }

  if (!orden) {
    return (
      <main className="min-h-screen bg-mist">
        <PageHero title={t('title')} homeLabel={locale === 'en' ? 'Home' : 'Inicio'} />
        <div className="mx-auto max-w-lg px-4 py-20 text-center">
          <h1 className="mb-4 font-display text-3xl font-bold text-ink sm:text-4xl">
            {locale === 'en' ? 'Order not found' : 'No se encontró la orden'}
          </h1>
          <p className="mb-8 text-slate-600">
            {locale === 'en'
              ? 'You may have already viewed this page or there is no recent purchase.'
              : 'Es posible que ya hayas visto esta página o que no haya una compra reciente.'}
          </p>
          <a
            href={`/${locale}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-aqua-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            {t('backHome')}
          </a>
        </div>
      </main>
    );
  }

  const showCurrency = orden.currency || 'MXN';
  // Los importes guardados están en MXN; en pedidos USD se convierten con la tasa aplicada al pagar
  const exchangeRate =
    showCurrency === 'USD' && orden.exchangeRate && orden.exchangeRate > 1
      ? orden.exchangeRate
      : 1;
  const formatOrderMoney = (amountInMXN: number): string => {
    return new Intl.NumberFormat(showCurrency === 'USD' ? 'en-US' : 'es-MX', {
      style: 'currency',
      currency: showCurrency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amountInMXN / exchangeRate);
  };

  return (
    <main className="min-h-screen bg-mist">
      <section className="relative overflow-hidden bg-ink py-16 text-white">
        <div className="absolute inset-0 bg-grid-light opacity-70" />
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-aqua-500/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-aqua-500 shadow-xl shadow-emerald-500/30">
            <CheckCircleIcon className="h-11 w-11 text-white" />
          </span>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{t('title')}</h1>
          <p className="mt-4 text-lg font-medium text-emerald-100">
            {t('thanks')}, {orden.customerName}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 rounded-[2rem] border border-brand-100 bg-white p-7 shadow-[0_24px_55px_-38px_rgba(49,46,129,0.5)] sm:p-8">
            <h2 className="mb-6 font-display text-xl font-bold text-ink">{t('orderDetails')}</h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{t('orderId')}</p>
                <p className="mt-1 font-display text-lg font-bold text-ink">{orden.orderId}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{t('transactionId')}</p>
                <p className="mt-1 break-all font-display text-lg font-bold text-ink">{orden.transactionId}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{t('date')}</p>
                <p className="mt-1 font-semibold text-ink">
                  {new Date(orden.fecha).toLocaleDateString(locale === 'en' ? 'en-US' : 'es-MX', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{t('card')}</p>
                <p className="mt-1 font-semibold text-ink">**** **** **** {orden.last4}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{t('address')}</p>
                <p className="mt-1 font-semibold text-ink">
                  {orden.direccion}, {orden.ciudad}, {orden.estado}, CP {orden.cp}
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6 rounded-[2rem] border border-brand-100 bg-white p-7 shadow-[0_24px_55px_-38px_rgba(49,46,129,0.5)] sm:p-8">
            <h2 className="mb-5 font-display text-xl font-bold text-ink">{t('products')}</h2>
            <div className="space-y-3">
              {orden.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between gap-4 border-b border-brand-50 py-3 last:border-0">
                  <div>
                    <p className="font-bold text-ink">{item.name}</p>
                    <p className="text-sm text-slate-500">{t('quantity')}: {item.quantity}</p>
                  </div>
                  <p className="shrink-0 font-bold text-ink">
                    {formatOrderMoney(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6 rounded-[2rem] border border-brand-100 bg-white p-7 shadow-[0_24px_55px_-38px_rgba(49,46,129,0.5)] sm:p-8">
            <h2 className="mb-5 font-display text-xl font-bold text-ink">{t('paymentSummary')}</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-600">{ct('subtotal')}</span>
                <span className="font-bold text-ink">{formatOrderMoney(orden.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">{ct('iva')}</span>
                <span className="font-bold text-ink">{formatOrderMoney(orden.iva)}</span>
              </div>
              {orden.descuento > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span className="font-semibold">{ct('discount')} ({orden.descuentoPorcentaje}%)</span>
                  <span className="font-bold">-{formatOrderMoney(orden.descuento)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-brand-100 pt-3">
                <span className="text-lg font-bold text-ink">{ct('total')}</span>
                <span className="font-display text-lg font-bold text-brand-700">{formatOrderMoney(orden.total)}</span>
              </div>
            </div>
          </div>

          <div className="mb-8 rounded-2xl border border-aqua-200 bg-aqua-50 p-6 text-center">
            <p className="font-medium text-aqua-800">
              {t('emailSent')} <span className="font-bold">{orden.customerEmail}</span>
            </p>
            <p className="mt-1 text-sm text-aqua-700">{t('checkSpam')}</p>
          </div>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={`/${locale}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-base font-bold text-white shadow-lg shadow-ink/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-800"
            >
              {t('backHome')}
            </a>
            <a
              href={`/${locale}/alternativas`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-aqua-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <ShoppingBagIcon className="h-5 w-5" />
              <span>{t('continueShopping')}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CompraExitosaPage;
