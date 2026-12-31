'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { TrashIcon, MinusIcon, PlusIcon, TagIcon, XCircleIcon } from '@heroicons/react/24/outline';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import PageHero from '@/components/layout/PageHero';
import { useTranslations, useLocale } from 'next-intl';
import { productos } from '@/data/productos';
import toast from 'react-hot-toast';

interface CuponGuardado {
  codigo: string;
  descuento: number;
}

const CarritoPage = () => {
  const t = useTranslations('cart');
  const pt = useTranslations('productDetail');
  const locale = useLocale();
  const { items, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { formatPrice } = useCurrency();
  const [codigoCupon, setCodigoCupon] = useState('');
  const [descuentoAplicado, setDescuentoAplicado] = useState(0);
  const [cuponUsado, setCuponUsado] = useState('');
  const router = useRouter();

  const productNames = pt.raw('items') as Array<{ name: string }>;

  const getTranslatedName = (itemId: string, fallbackName: string) => {
    if (itemId.startsWith('prod-1-')) return fallbackName;
    const productoData = productos.find((p) => p.id === itemId);
    if (productoData) return productNames[productoData.translationIndex]?.name || fallbackName;
    return fallbackName;
  };

  useEffect(() => {
    const cuponGuardado = localStorage.getItem('plataformatec-cupon');
    if (cuponGuardado) {
      try {
        const cupon: CuponGuardado = JSON.parse(cuponGuardado);
        setDescuentoAplicado(cupon.descuento);
        setCuponUsado(cupon.codigo);
      } catch {
        /* cupón inválido */
      }
    }
  }, []);

  const subtotal = getCartTotal();
  const iva = subtotal * 0.16;
  const descuento = (subtotal * descuentoAplicado) / 100;
  const total = subtotal + iva - descuento;

  const handleAplicarCupon = () => {
    if (cuponUsado) {
      toast.error(locale === 'en' ? 'You already have a coupon applied' : 'Ya tienes un cupón aplicado', {
        style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5', fontWeight: 'bold' },
      });
      return;
    }
    const cuponesGenerados = JSON.parse(localStorage.getItem('plataformatec-cupones-generados') || '[]');
    const cuponEncontrado = cuponesGenerados.find(
      (c: { codigo: string; usado: boolean }) => c.codigo.toLowerCase() === codigoCupon.trim().toLowerCase() && !c.usado
    );
    if (cuponEncontrado) {
      setDescuentoAplicado(cuponEncontrado.descuento);
      setCuponUsado(cuponEncontrado.codigo);
      const updated = cuponesGenerados.map((c: { codigo: string }) =>
        c.codigo === cuponEncontrado.codigo ? { ...c, usado: true } : c
      );
      localStorage.setItem('plataformatec-cupones-generados', JSON.stringify(updated));
      localStorage.setItem(
        'plataformatec-cupon',
        JSON.stringify({ codigo: cuponEncontrado.codigo, descuento: cuponEncontrado.descuento })
      );
      toast.success(
        locale === 'en'
          ? `Coupon applied! ${cuponEncontrado.descuento}% discount`
          : `¡Cupón aplicado! ${cuponEncontrado.descuento}% de descuento`,
        { style: { background: '#f0fdf4', color: '#166534', border: '1px solid #86efac', fontWeight: 'bold' } }
      );
    } else {
      toast.error(locale === 'en' ? 'Invalid coupon' : 'Cupón no válido', {
        style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5', fontWeight: 'bold' },
      });
    }
  };

  const handleEliminarCupon = () => {
    if (cuponUsado.startsWith('PLT-')) {
      const cuponesGenerados = JSON.parse(localStorage.getItem('plataformatec-cupones-generados') || '[]');
      const updated = cuponesGenerados.map((c: { codigo: string }) =>
        c.codigo === cuponUsado ? { ...c, usado: false } : c
      );
      localStorage.setItem('plataformatec-cupones-generados', JSON.stringify(updated));
    }
    setDescuentoAplicado(0);
    setCuponUsado('');
    setCodigoCupon('');
    localStorage.removeItem('plataformatec-cupon');
    toast.success(locale === 'en' ? 'Coupon removed' : 'Cupón eliminado', {
      style: { background: '#eef2ff', color: '#3730a3', border: '1px solid #c7d2fe', fontWeight: 'bold' },
    });
  };

  const handleCantidad = (productId: string, nuevaCantidad: number) => {
    if (productId.startsWith('prod-1-')) return;
    if (nuevaCantidad < 1) {
      removeFromCart(productId);
      toast.success(locale === 'en' ? 'Product removed' : 'Producto eliminado', {
        style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5', fontWeight: 'bold' },
      });
    } else {
      updateQuantity(productId, nuevaCantidad);
    }
  };

  const handleEliminarProducto = (productId: string, nombre: string) => {
    removeFromCart(productId);
    toast.success(`${nombre} ${locale === 'en' ? 'removed from cart' : 'eliminado del carrito'}`, {
      style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5', fontWeight: 'bold' },
    });
  };

  const handleVaciarCarrito = () => {
    clearCart();
    localStorage.removeItem('plataformatec-cupon');
    setDescuentoAplicado(0);
    setCuponUsado('');
    setCodigoCupon('');
    toast.success(locale === 'en' ? 'Cart emptied' : 'Carrito vaciado', {
      style: { background: '#eef2ff', color: '#3730a3', border: '1px solid #c7d2fe', fontWeight: 'bold' },
    });
  };

  const handleProcederPago = () => router.push(`/${locale}/finalizar-compra`);

  const getImagenProducto = (itemId: string) => {
    if (itemId.startsWith('prod-1-')) return productos.find((p) => p.id === 'prod-1')?.imagen || '/images/solucion-alternativa-personalizada.jpg';
    return productos.find((p) => p.id === itemId)?.imagen || '/images/solucion-alternativa-personalizada.jpg';
  };

  const inputClass =
    'flex-grow rounded-xl border-2 border-brand-100 bg-mist px-4 py-3 text-sm font-medium text-ink placeholder-slate-400 transition-all focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100';

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-mist">
        <PageHero title={t('title')} homeLabel={locale === 'en' ? 'Home' : 'Inicio'} />
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mx-auto max-w-lg rounded-[2rem] border border-brand-100 bg-white p-12 shadow-[0_30px_60px_-36px_rgba(49,46,129,0.5)]">
              <h2 className="mb-4 font-display text-2xl font-bold text-ink">{t('empty')}</h2>
              <p className="mb-8 text-slate-600">{t('emptyDescription')}</p>
              <a
                href={`/${locale}/alternativas`}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-aqua-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                {t('viewAlternatives')}
              </a>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-mist">
      <PageHero title={t('title')} homeLabel={locale === 'en' ? 'Home' : 'Inicio'} />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <div className="hidden grid-cols-12 gap-4 rounded-2xl border border-brand-100 bg-white p-4 text-xs font-bold uppercase tracking-wider text-slate-500 md:grid">
                <div className="col-span-1"></div>
                <div className="col-span-4">{t('product')}</div>
                <div className="col-span-2 text-center">{t('price')}</div>
                <div className="col-span-2 text-center">{t('quantity')}</div>
                <div className="col-span-2 text-right">{t('subtotal')}</div>
                <div className="col-span-1"></div>
              </div>

              {items.map((item) => {
                const displayName = getTranslatedName(item.id, item.name);
                const isCustom = item.id.startsWith('prod-1-');
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 items-center gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-[0_18px_40px_-32px_rgba(49,46,129,0.45)] md:grid-cols-12 md:p-6"
                  >
                    <div className="flex justify-center md:col-span-1">
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-50">
                        <Image
                          src={getImagenProducto(item.id)}
                          alt={displayName}
                          fill
                          sizes="80px"
                          className="object-cover"
                          unoptimized={getImagenProducto(item.id).startsWith('http')}
                        />
                      </div>
                    </div>

                    <div className="md:col-span-4">
                      <h3 className="font-display text-base font-bold text-ink md:text-lg">{displayName}</h3>
                      <p className="mt-1 text-sm font-bold text-brand-700 md:hidden">{formatPrice(item.price)}</p>
                    </div>

                    <div className="hidden text-center md:col-span-2 md:block">
                      <p className="font-bold text-ink">{formatPrice(item.price)}</p>
                    </div>

                    <div className="flex items-center justify-center gap-2 md:col-span-2">
                      {isCustom ? (
                        <span className="text-lg font-bold text-ink">1</span>
                      ) : (
                        <>
                          <button
                            onClick={() => handleCantidad(item.id, item.quantity - 1)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-colors hover:bg-brand-100"
                            aria-label="Disminuir cantidad"
                          >
                            <MinusIcon className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center text-lg font-bold text-ink">{item.quantity}</span>
                          <button
                            onClick={() => handleCantidad(item.id, item.quantity + 1)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-colors hover:bg-brand-100"
                            aria-label="Aumentar cantidad"
                          >
                            <PlusIcon className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>

                    <div className="text-right md:col-span-2">
                      <p className="text-lg font-bold text-ink">{formatPrice(item.price * item.quantity)}</p>
                    </div>

                    <div className="flex justify-end md:col-span-1">
                      <button
                        onClick={() => handleEliminarProducto(item.id, displayName)}
                        className="p-2 text-slate-400 transition-colors hover:text-red-500"
                        title={locale === 'en' ? 'Remove product' : 'Eliminar producto'}
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="flex items-center justify-between pt-4">
                <a href={`/${locale}/alternativas`} className="text-sm font-bold text-brand-700 underline-offset-4 transition-colors hover:text-aqua-600 hover:underline">
                  {t('continueShopping')}
                </a>
                <button onClick={handleVaciarCarrito} className="text-sm font-bold text-red-500 underline-offset-4 transition-colors hover:text-red-600 hover:underline">
                  {t('emptyCart')}
                </button>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-[2rem] border border-brand-100 bg-white p-6 shadow-[0_24px_55px_-36px_rgba(49,46,129,0.5)]">
                <h2 className="mb-6 font-display text-xl font-bold text-ink">{t('summary')}</h2>

                <div className="mb-6">
                  <label className="mb-2 block text-sm font-bold text-ink">{t('coupon')}</label>
                  {cuponUsado ? (
                    <div className="flex items-center justify-between rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3">
                      <div className="flex items-center gap-2">
                        <TagIcon className="h-5 w-5 text-emerald-600" />
                        <span className="text-sm font-bold text-emerald-700">{cuponUsado}</span>
                        <span className="text-sm font-semibold text-emerald-600">(-{descuentoAplicado}%)</span>
                      </div>
                      <button onClick={handleEliminarCupon} title={locale === 'en' ? 'Remove coupon' : 'Eliminar cupón'}>
                        <XCircleIcon className="h-5 w-5 text-emerald-600 transition-colors hover:text-red-500" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder={locale === 'en' ? 'Enter your coupon' : 'Ingresa tu cupón'}
                        value={codigoCupon}
                        onChange={(e) => setCodigoCupon(e.target.value)}
                        className={inputClass}
                      />
                      <button
                        onClick={handleAplicarCupon}
                        className="whitespace-nowrap rounded-xl bg-ink px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-800"
                      >
                        {t('apply')}
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-3 border-t border-brand-100 pt-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">{t('subtotal')}</span>
                    <span className="font-bold text-ink">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">{t('iva')}</span>
                    <span className="font-bold text-ink">{formatPrice(iva)}</span>
                  </div>
                  {descuentoAplicado > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span className="font-semibold">{t('discount')} ({descuentoAplicado}%)</span>
                      <span className="font-bold">-{formatPrice(descuento)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-brand-100 pt-3">
                    <span className="text-lg font-bold text-ink">{t('total')}</span>
                    <span className="font-display text-lg font-bold text-brand-700">{formatPrice(total)}</span>
                  </div>
                </div>

                <button
                  onClick={handleProcederPago}
                  className="mt-6 w-full rounded-xl bg-gradient-to-r from-brand-600 to-aqua-600 py-4 text-base font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-600/35"
                >
                  {t('checkout')}
                </button>

                <p className="mt-4 text-center text-xs font-medium text-slate-400">{t('taxNote')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CarritoPage;
