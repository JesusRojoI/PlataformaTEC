'use client';
import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { TagIcon, XCircleIcon, LockClosedIcon, CreditCardIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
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

const estadosMexico = [
  { code: 'AGU', es: 'Aguascalientes', en: 'Aguascalientes' },
  { code: 'BCN', es: 'Baja California', en: 'Baja California' },
  { code: 'BCS', es: 'Baja California Sur', en: 'Baja California Sur' },
  { code: 'CAM', es: 'Campeche', en: 'Campeche' },
  { code: 'CHP', es: 'Chiapas', en: 'Chiapas' },
  { code: 'CHH', es: 'Chihuahua', en: 'Chihuahua' },
  { code: 'CMX', es: 'Ciudad de México', en: 'Mexico City' },
  { code: 'COA', es: 'Coahuila', en: 'Coahuila' },
  { code: 'COL', es: 'Colima', en: 'Colima' },
  { code: 'DUR', es: 'Durango', en: 'Durango' },
  { code: 'GUA', es: 'Guanajuato', en: 'Guanajuato' },
  { code: 'GRO', es: 'Guerrero', en: 'Guerrero' },
  { code: 'HID', es: 'Hidalgo', en: 'Hidalgo' },
  { code: 'JAL', es: 'Jalisco', en: 'Jalisco' },
  { code: 'MEX', es: 'Estado de México', en: 'State of Mexico' },
  { code: 'MIC', es: 'Michoacán', en: 'Michoacán' },
  { code: 'MOR', es: 'Morelos', en: 'Morelos' },
  { code: 'NAY', es: 'Nayarit', en: 'Nayarit' },
  { code: 'NLE', es: 'Nuevo León', en: 'Nuevo León' },
  { code: 'OAX', es: 'Oaxaca', en: 'Oaxaca' },
  { code: 'PUE', es: 'Puebla', en: 'Puebla' },
  { code: 'QUE', es: 'Querétaro', en: 'Querétaro' },
  { code: 'ROO', es: 'Quintana Roo', en: 'Quintana Roo' },
  { code: 'SLP', es: 'San Luis Potosí', en: 'San Luis Potosí' },
  { code: 'SIN', es: 'Sinaloa', en: 'Sinaloa' },
  { code: 'SON', es: 'Sonora', en: 'Sonora' },
  { code: 'TAB', es: 'Tabasco', en: 'Tabasco' },
  { code: 'TAM', es: 'Tamaulipas', en: 'Tamaulipas' },
  { code: 'TLA', es: 'Tlaxcala', en: 'Tlaxcala' },
  { code: 'VER', es: 'Veracruz', en: 'Veracruz' },
  { code: 'YUC', es: 'Yucatán', en: 'Yucatán' },
  { code: 'ZAC', es: 'Zacatecas', en: 'Zacatecas' },
];

const FinalizarCompraPage = () => {
  const t = useTranslations('checkout');
  const ct = useTranslations('cart');
  const pt = useTranslations('productDetail');
  const locale = useLocale();
  const { items, getCartTotal, clearCart } = useCart();
  const { currency, exchangeRate, rateError, convertPrice, formatPrice } = useCurrency();
  const router = useRouter();
  const countries = useMemo(() => {
    const displayNames = new Intl.DisplayNames([locale], { type: 'region' });
    const options: Array<{ code: string; name: string }> = [];

    for (let first = 65; first <= 90; first += 1) {
      for (let second = 65; second <= 90; second += 1) {
        const code = String.fromCharCode(first, second);
        const name = displayNames.of(code);
        if (name && name !== code) options.push({ code, name });
      }
    }

    return options.sort((a, b) => a.name.localeCompare(b.name, locale));
  }, [locale]);
  const [mostrarCupon, setMostrarCupon] = useState(false);
  const [codigoCupon, setCodigoCupon] = useState('');
  const [descuentoAplicado, setDescuentoAplicado] = useState(0);
  const [cuponUsado, setCuponUsado] = useState('');
  const [cuponPrevio, setCuponPrevio] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const productNames = pt.raw('items') as Array<{ name: string }>;

  const getTranslatedName = (itemId: string, fallbackName: string) => {
    if (itemId.startsWith('prod-1-')) return fallbackName;
    const productoData = productos.find((p) => p.id === itemId);
    if (productoData) return productNames[productoData.translationIndex]?.name || fallbackName;
    return fallbackName;
  };

  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [pais, setPais] = useState('MX');
  const [direccion, setDireccion] = useState('');
  const [colonia, setColonia] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [estado, setEstado] = useState('CMX');
  const [cp, setCp] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [indicaciones, setIndicaciones] = useState('');
  const [nombreTarjeta, setNombreTarjeta] = useState('');
  const [numeroTarjeta, setNumeroTarjeta] = useState('');
  const [fechaExpiracion, setFechaExpiracion] = useState('');
  const [cvv, setCvv] = useState('');
  const nombreEstado = estadosMexico.find(({ code }) => code === estado);
  const estadoTraducido = nombreEstado ? nombreEstado[locale === 'en' ? 'en' : 'es'] : '';

  useEffect(() => {
    const cuponGuardado = localStorage.getItem('plataformatec-cupon');
    if (cuponGuardado) {
      try {
        const cupon: CuponGuardado = JSON.parse(cuponGuardado);
        setDescuentoAplicado(cupon.descuento);
        setCuponUsado(cupon.codigo);
        setCuponPrevio(true);
      } catch {
        /* cupón inválido */
      }
    }
  }, []);

  const subtotal = getCartTotal();
  const iva = subtotal * 0.16;
  const descuento = (subtotal * descuentoAplicado) / 100;
  const total = subtotal + iva - descuento;

  const validarFormulario = (): string | null => {
    if (!nombre.trim()) return locale === 'en' ? 'First name is required' : 'El nombre es requerido';
    if (!apellidos.trim()) return locale === 'en' ? 'Last name is required' : 'Los apellidos son requeridos';
    if (!direccion.trim()) return locale === 'en' ? 'Address is required' : 'La dirección es requerida';
    if (!ciudad.trim()) return locale === 'en' ? 'City is required' : 'La ciudad es requerida';
    if (!cp.trim()) return locale === 'en' ? 'ZIP code is required' : 'El código postal es requerido';
    if (!/^\d{5}$/.test(cp.trim())) return locale === 'en' ? 'ZIP code must be 5 digits' : 'El código postal debe tener 5 dígitos';
    if (!email.trim()) return locale === 'en' ? 'Email is required' : 'El email es requerido';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return locale === 'en' ? 'Enter a valid email' : 'Ingresa un email válido';
    if (!nombreTarjeta.trim()) return locale === 'en' ? 'Cardholder name is required' : 'El nombre del titular es requerido';
    if (!numeroTarjeta.trim()) return locale === 'en' ? 'Card number is required' : 'El número de tarjeta es requerido';
    if (!/^\d{16}$/.test(numeroTarjeta.replace(/\s/g, ''))) return locale === 'en' ? 'Card number must be 16 digits' : 'El número de tarjeta debe tener 16 dígitos';
    if (!fechaExpiracion.trim()) return locale === 'en' ? 'Expiration date is required' : 'La fecha de expiración es requerida';
    if (!/^\d{2}\/\d{2}$/.test(fechaExpiracion.trim())) return locale === 'en' ? 'Invalid date format (MM/YY)' : 'Formato de fecha inválido (MM/YY)';
    if (!cvv.trim()) return locale === 'en' ? 'CVV is required' : 'El CVV es requerido';
    if (!/^\d{3,4}$/.test(cvv.trim())) return locale === 'en' ? 'CVV must be 3 or 4 digits' : 'El CVV debe tener 3 o 4 dígitos';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validarFormulario();
    if (error) {
      toast.error(error, {
        style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5', fontWeight: 'bold' },
      });
      return;
    }
    if (currency === 'USD' && (rateError || exchangeRate <= 1)) {
      toast.error(
        locale === 'en'
          ? 'The exchange rate is currently unavailable. Please try again in a moment.'
          : 'El tipo de cambio no está disponible en este momento. Intenta de nuevo en unos instantes.',
        { style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5', fontWeight: 'bold' } }
      );
      return;
    }
    setIsSubmitting(true);
    const orderId = `PLT-${Date.now().toString(36).toUpperCase()}`;

    const amountToCharge = Number(convertPrice(total).toFixed(2));
    const currencyCode = currency === 'USD' ? '840' : '484';

    try {
      const response = await fetch('/api/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amountToCharge,
          orderId,
          firstName: nombre,
          lastName: apellidos,
          customerName: `${nombre} ${apellidos}`,
          customerEmail: email,
          cardData: { nombreTarjeta, numeroTarjeta: numeroTarjeta.replace(/\s/g, ''), fechaExpiracion, cvv },
          shippingData: {
            direccion: `${direccion}${colonia ? ', ' + colonia : ''}`,
            ciudad,
            estado: estadoTraducido,
            cp,
            telefono,
            country: pais,
          },
          indicaciones,
          items: items.map((item) => ({
            name: getTranslatedName(item.id, item.name),
            quantity: item.quantity,
            price: item.price,
          })),
          descuentoAplicado,
          descuentoPorcentaje: descuentoAplicado,
          locale,
          currency,
          currencyCode,
          exchangeRate: currency === 'USD' ? exchangeRate : 1,
        }),
      });
      const data = await response.json();
      if (data.success) {
        const ordenData = {
          orderId,
          transactionId: data.data.transactionId,
          customerName: `${nombre} ${apellidos}`,
          customerEmail: email,
          items: items.map((item) => ({
            name: getTranslatedName(item.id, item.name),
            quantity: item.quantity,
            price: item.price,
          })),
          subtotal,
          iva,
          descuento,
          descuentoPorcentaje: descuentoAplicado,
          total,
          last4: data.data.last4,
          direccion: `${direccion}${colonia ? ', ' + colonia : ''}`,
          ciudad,
          estado: estadoTraducido,
          cp,
          fecha: new Date().toISOString(),
          currency,
          exchangeRate,
        };
        localStorage.setItem('plataformatec-ultima-orden', JSON.stringify(ordenData));
        localStorage.removeItem('plataformatec-cupon');
        clearCart();
        toast.success(locale === 'en' ? 'Payment processed successfully!' : '¡Pago procesado con éxito!', {
          icon: '🎉',
          duration: 3000,
          style: { background: '#f0fdf4', color: '#166534', border: '1px solid #86efac', fontWeight: 'bold' },
        });
        setTimeout(() => router.push(`/${locale}/compra-exitosa`), 1500);
      } else {
        toast.error(data.error || (locale === 'en' ? 'Payment error' : 'Error al procesar el pago'), {
          style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5', fontWeight: 'bold' },
        });
      }
    } catch {
      toast.error(locale === 'en' ? 'Connection error' : 'Error de conexión', {
        style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5', fontWeight: 'bold' },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAplicarCupon = () => {
    if (cuponUsado) {
      toast.error(locale === 'en' ? 'You already have a coupon applied' : 'Ya tienes un cupón aplicado', {
        style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5', fontWeight: 'bold' },
      });
      return;
    }
    const cuponesGenerados = JSON.parse(localStorage.getItem('plataformatec-cupones-generados') || '[]');
    const cuponEncontrado = cuponesGenerados.find(
      (c: { codigo: string; usado: boolean; descuento: number }) =>
        c.codigo.toLowerCase() === codigoCupon.trim().toLowerCase() && !c.usado
    );
    if (cuponEncontrado) {
      setDescuentoAplicado(cuponEncontrado.descuento);
      setCuponUsado(cuponEncontrado.codigo);
      setCuponPrevio(true);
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
    setCuponPrevio(false);
    localStorage.removeItem('plataformatec-cupon');
    toast.success(locale === 'en' ? 'Coupon removed' : 'Cupón eliminado', {
      style: { background: '#eef2ff', color: '#3730a3', border: '1px solid #c7d2fe', fontWeight: 'bold' },
    });
  };

  const fieldClass =
    'w-full rounded-xl border-2 border-brand-100 bg-mist px-4 py-3 text-sm font-medium text-ink placeholder-slate-400 transition-all duration-300 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100';
  const labelClass = 'mb-2 block text-sm font-bold text-ink';

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-mist">
        <PageHero title={t('title')} homeLabel={locale === 'en' ? 'Home' : 'Inicio'} />
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mx-auto max-w-lg rounded-[2rem] border border-brand-100 bg-white p-12 shadow-[0_30px_60px_-36px_rgba(49,46,129,0.5)]">
              <h2 className="mb-4 font-display text-2xl font-bold text-ink">
                {locale === 'en' ? 'Your cart is empty' : 'Tu carrito está vacío'}
              </h2>
              <p className="mb-8 text-slate-600">
                {locale === 'en' ? 'Add products before checkout' : 'Agrega productos antes de finalizar la compra'}
              </p>
              <a
                href={`/${locale}/alternativas`}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-aqua-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                {locale === 'en' ? 'View solutions' : 'Ver soluciones'}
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
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                {!cuponPrevio && (
                  <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-[0_18px_40px_-32px_rgba(49,46,129,0.45)]">
                    <button
                      type="button"
                      onClick={() => setMostrarCupon(!mostrarCupon)}
                      className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition-colors hover:text-aqua-600"
                    >
                      <TagIcon className="h-5 w-5" />
                      {t('haveCoupon')}
                    </button>
                    {mostrarCupon && (
                      <div className="mt-4">
                        <label className="mb-2 block text-sm font-bold text-ink">{t('coupon')}</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder={t('addCoupon')}
                            value={codigoCupon}
                            onChange={(e) => setCodigoCupon(e.target.value)}
                            className={fieldClass}
                          />
                          <button
                            type="button"
                            onClick={handleAplicarCupon}
                            className="whitespace-nowrap rounded-xl bg-ink px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-800"
                          >
                            {t('addCoupon')}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {cuponPrevio && cuponUsado && (
                  <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <TagIcon className="h-6 w-6 text-emerald-600" />
                        <div>
                          <p className="text-sm font-bold text-emerald-800">{t('couponApplied')}</p>
                          <p className="text-sm font-semibold text-emerald-700">{cuponUsado} (-{descuentoAplicado}%)</p>
                        </div>
                      </div>
                      <button type="button" onClick={handleEliminarCupon} className="text-emerald-600 transition-colors hover:text-red-500">
                        <XCircleIcon className="h-6 w-6" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="rounded-[2rem] border border-brand-100 bg-white p-7 shadow-[0_24px_55px_-38px_rgba(49,46,129,0.5)] sm:p-8">
                  <h2 className="mb-6 flex items-center gap-3 font-display text-xl font-bold text-ink">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-aqua-500 text-white">
                      <CreditCardIcon className="h-5 w-5" />
                    </span>
                    {t('billing')}
                  </h2>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className={labelClass}>{t('firstName')} *</label>
                      <input type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)} className={fieldClass} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('lastName')} *</label>
                      <input type="text" required value={apellidos} onChange={(e) => setApellidos(e.target.value)} className={fieldClass} />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass}>{t('country')} *</label>
                      <select required value={pais} onChange={(e) => setPais(e.target.value)} className={fieldClass}>
                        {countries.map(({ code, name }) => (
                          <option key={code} value={code}>{name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass}>{t('street')} *</label>
                      <input type="text" required placeholder={t('streetPlaceholder')} value={direccion} onChange={(e) => setDireccion(e.target.value)} className={fieldClass} />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass}>{t('colonia')}</label>
                      <input type="text" placeholder={t('coloniaPlaceholder')} value={colonia} onChange={(e) => setColonia(e.target.value)} className={fieldClass} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('city')} *</label>
                      <input type="text" required value={ciudad} onChange={(e) => setCiudad(e.target.value)} className={fieldClass} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('state')} *</label>
                      <select required value={estado} onChange={(e) => setEstado(e.target.value)} className={fieldClass}>
                        {estadosMexico.map(({ code, es, en }) => (
                          <option key={code} value={code}>{locale === 'en' ? en : es}</option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass}>{t('cp')} *</label>
                      <input type="text" required value={cp} onChange={(e) => setCp(e.target.value)} maxLength={5} className={fieldClass} />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass}>{t('phone')}</label>
                      <input type="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} className={fieldClass} />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass}>{t('email')} *</label>
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass}>{t('additional')}</label>
                      <label className="mb-2 block text-xs font-semibold text-slate-500">{t('additionalLabel')}</label>
                      <textarea
                        rows={3}
                        placeholder={t('additionalPlaceholder')}
                        value={indicaciones}
                        onChange={(e) => setIndicaciones(e.target.value)}
                        className={`${fieldClass} resize-none`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-6 rounded-[2rem] border border-brand-100 bg-white p-6 shadow-[0_24px_55px_-36px_rgba(49,46,129,0.5)]">
                  <div>
                    <h2 className="mb-4 font-display text-xl font-bold text-ink">{t('order')}</h2>
                    <div className="space-y-3">
                      {items.map((item) => {
                        const displayName = getTranslatedName(item.id, item.name);
                        return (
                          <div key={item.id} className="flex justify-between gap-3 text-sm">
                            <span className="text-slate-600">
                              {displayName} <span className="font-bold text-aqua-600">× {item.quantity}</span>
                            </span>
                            <span className="shrink-0 font-bold text-ink">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-aqua-200 bg-aqua-50 p-4">
                    <p className="mb-1 flex items-center gap-2 text-sm font-bold text-ink">
                      <ArrowPathIcon className="h-4 w-4 text-aqua-600" />
                      {locale === 'en' ? 'Exchange Rate' : 'Tipo de Cambio'}
                    </p>
                    {rateError ? (
                      <p className="font-display text-sm font-bold text-red-600">
                        {locale === 'en'
                          ? 'Exchange rate temporarily unavailable'
                          : 'Tipo de cambio temporalmente no disponible'}
                      </p>
                    ) : (
                      <p className="font-display text-lg font-bold text-aqua-700">1 USD = ${exchangeRate.toFixed(4)} MXN</p>
                    )}
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {locale === 'en' ? 'Source: Banxico' : 'Fuente: Banxico'}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-brand-100 pt-4">
                    <div className="flex justify-between">
                      <span className="text-slate-600">{ct('subtotal')}</span>
                      <span className="font-bold text-ink">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">{ct('iva')}</span>
                      <span className="font-bold text-ink">{formatPrice(iva)}</span>
                    </div>
                    {descuentoAplicado > 0 && (
                      <div className="flex justify-between text-emerald-600">
                        <span className="font-semibold">{ct('discount')} ({descuentoAplicado}%)</span>
                        <span className="font-bold">-{formatPrice(descuento)}</span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-brand-100 pt-3">
                      <span className="text-lg font-bold text-ink">{ct('total')}</span>
                      <span className="font-display text-lg font-bold text-brand-700">{formatPrice(total)}</span>
                    </div>
                  </div>

                  <div className="border-t border-brand-100 pt-4">
                    <h3 className="mb-3 flex items-center gap-2 font-display text-base font-bold text-ink">
                      <LockClosedIcon className="h-5 w-5 text-emerald-500" />
                      <span>{t('payment')}</span>
                    </h3>
                    <p className="mb-4 text-sm font-medium text-slate-500">{t('cardType')}</p>
                    <div className="space-y-4">
                      <div>
                        <label className={labelClass}>{t('cardName')}</label>
                        <input type="text" placeholder={t('cardNamePlaceholder')} value={nombreTarjeta} onChange={(e) => setNombreTarjeta(e.target.value)} className={fieldClass} />
                      </div>
                      <div>
                        <label className={labelClass}>{t('cardNumber')}</label>
                        <input
                          type="text"
                          placeholder="**** **** **** ****"
                          value={numeroTarjeta}
                          onChange={(e) => {
                            const raw = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
                            const limited = raw.slice(0, 16);
                            const formatted = limited.replace(/(\d{4})(?=\d)/g, '$1 ');
                            setNumeroTarjeta(formatted);
                          }}
                          maxLength={19}
                          className={fieldClass}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>{t('cardExpiry')}</label>
                          <input type="text" placeholder={t('cardExpiryPlaceholder')} value={fechaExpiracion} onChange={(e) => setFechaExpiracion(e.target.value)} maxLength={5} className={fieldClass} />
                        </div>
                        <div>
                          <label className={labelClass}>{t('cvv')}</label>
                          <input type="password" placeholder={t('cvvPlaceholder')} value={cvv} onChange={(e) => setCvv(e.target.value)} maxLength={4} className={fieldClass} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-brand-100 pt-4">
                    <p className="mb-3 text-center text-xs font-semibold text-slate-500">{t('securePayment')}</p>
                    <div className="flex items-center justify-center gap-3">
                      <Image src="/visa.svg" alt="Visa" width={48} height={26} className="h-6 w-auto object-contain" />
                      <Image src="/mastercard.svg" alt="Mastercard" width={42} height={26} className="h-6 w-auto object-contain" />
                      <Image src="/octano_logo.png" alt="Octano Payments" width={110} height={32} className="h-7 w-auto object-contain" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-gradient-to-r from-brand-600 to-aqua-600 py-4 text-lg font-bold text-white shadow-xl shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-brand-600/35 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="h-5 w-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                        </svg>
                        <span>{t('processing')}</span>
                      </span>
                    ) : (
                      t('placeOrder')
                    )}
                  </button>

                  <p className="text-center text-xs leading-relaxed text-slate-400">{t('privacy')}</p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};

export default FinalizarCompraPage;
