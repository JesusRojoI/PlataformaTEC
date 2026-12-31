'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { ShoppingCartIcon, ArrowLeftIcon, TagIcon, CheckBadgeIcon } from '@heroicons/react/24/outline';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import { productos } from '@/data/productos';
import { useTranslations, useLocale } from 'next-intl';
import toast from 'react-hot-toast';

const slugToTranslationKey: Record<string, number> = {
  'alternativa-personalizada': 0,
  'transformacion-digital-integral': 1,
  'desarrollo-de-producto-innovador': 2,
  'auditoria-tecnica-media': 3,
  'auditoria-tecnica-completa': 4,
  'consultoria-en-regulacion-y-cumplimiento': 5,
  'desarrollo-de-software-a-medida': 6,
  'desarrollo-de-software-basico': 7,
  'implementacion-de-sistema-de-media': 8,
  'implementacion-de-sistema-de-calidad-basica': 9,
  'capacitacion-tecnica-intensiva': 10,
  'desarrollo-de-prototipo-basico': 11,
  'consultoria-media': 12,
  'consultoria-basica': 13,
  'analisis-rapido': 14,
};

const ProductoPage = () => {
  const { slug } = useParams();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations('productDetail');
  const { addToCart } = useCart();
  const { formatPrice, isLoading: currencyLoading } = useCurrency();

  const producto = productos.find((p) => p.slug === slug);
  const translationIndex = slugToTranslationKey[slug as string] ?? 0;
  const productName = t(`items.${translationIndex}.name`);
  const productDescription = t(`items.${translationIndex}.description`);
  const productServices = t(`items.${translationIndex}.services`);

  const [folio, setFolio] = useState('');
  const [precioPersonalizado, setPrecioPersonalizado] = useState('');
  const [errors, setErrors] = useState<{ folio?: string; precio?: string }>({});

  const isPersonalizada = producto?.precio === 0;

  if (!producto) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-mist">
        <div className="text-center">
          <h1 className="mb-4 font-display text-4xl font-bold text-ink">
            {locale === 'en' ? 'Product not found' : 'Producto no encontrado'}
          </h1>
          <a href={`/${locale}/alternativas`} className="font-bold text-brand-700 hover:underline">
            {locale === 'en' ? 'Back to solutions' : 'Volver a soluciones'}
          </a>
        </div>
      </main>
    );
  }

  const validarFormulario = (): boolean => {
    const newErrors: { folio?: string; precio?: string } = {};

    if (!folio.trim()) {
      newErrors.folio = locale === 'en' ? 'Folio number is required' : 'El número de folio es requerido';
    }

    const precioNum = parseFloat(precioPersonalizado);
    if (!precioPersonalizado.trim() || isNaN(precioNum) || precioNum <= 0) {
      newErrors.precio = locale === 'en' ? 'Enter a valid positive amount' : 'Ingresa una cantidad positiva válida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddToCart = () => {
    if (isPersonalizada) {
      if (!validarFormulario()) {
        toast.error(
          locale === 'en' ? 'Please fill in all fields correctly' : 'Por favor completa todos los campos correctamente',
          { style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fca5a5', fontWeight: 'bold' } }
        );
        return;
      }

      const precioFinal = parseFloat(precioPersonalizado);
      addToCart({
        id: producto.id,
        name: `${productName} - ${folio}`,
        price: precioFinal,
        slug: producto.slug,
        description: producto.descripcion,
      });
      toast.success(`${productName} ${locale === 'en' ? 'added to cart' : 'agregado al carrito'}`, {
        icon: '🛒',
        style: { background: '#14123a', color: '#ffffff', border: '2px solid #6366f1', fontWeight: 'bold' },
      });
      setTimeout(() => router.push(`/${locale}/carrito`), 1000);
      return;
    }

    addToCart({
      id: producto.id,
      name: productName,
      price: producto.precio,
      slug: producto.slug,
      description: producto.descripcion,
    });
    toast.success(`${productName} ${locale === 'en' ? 'added to cart' : 'agregado al carrito'}`, {
      icon: '🛒',
      style: { background: '#14123a', color: '#ffffff', border: '2px solid #6366f1', fontWeight: 'bold' },
    });
    setTimeout(() => router.push(`/${locale}/carrito`), 1000);
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-xl border-2 bg-white px-4 py-3 text-sm font-medium text-ink placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-4 ${
      hasError
        ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
        : 'border-brand-100 focus:border-brand-500 focus:ring-brand-100'
    }`;

  return (
    <main className="min-h-screen bg-mist">
      <section className="relative overflow-hidden bg-ink py-10 text-white">
        <div className="absolute inset-0 bg-grid-light opacity-60" />
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-4 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-400">
            <a href={`/${locale}`} className="transition-colors hover:text-aqua-300">{locale === 'en' ? 'Home' : 'Inicio'}</a>
            <span className="text-aqua-400">/</span>
            <a href={`/${locale}/alternativas`} className="transition-colors hover:text-aqua-300">
              {locale === 'en' ? 'Solutions' : 'Soluciones'}
            </a>
            <span className="text-aqua-400">/</span>
            <span className="text-aqua-300">{productName}</span>
          </nav>
          <a href={`/${locale}/alternativas`} className="inline-flex items-center gap-2 font-semibold text-slate-300 transition-colors hover:text-white">
            <ArrowLeftIcon className="h-5 w-5" />
            <span>{locale === 'en' ? 'Back to solutions' : 'Volver a soluciones'}</span>
          </a>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative min-h-[320px] overflow-hidden rounded-[2.25rem] border border-brand-100 shadow-2xl shadow-brand-900/20 lg:min-h-[460px]">
              <Image
                src={producto.imagen}
                alt={productName}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                unoptimized={producto.imagen.startsWith('http')}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-700 backdrop-blur">
                SKU {producto.sku}
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <p className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
                <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" />
                {locale === 'en' ? 'Solution' : 'Solución'}
              </p>
              <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">{productName}</h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600">{productDescription}</p>

              <div className="mt-5 flex w-fit items-center gap-2 rounded-xl border border-brand-100 bg-white px-4 py-2">
                <TagIcon className="h-5 w-5 text-brand-600" />
                <p className="text-sm font-medium text-slate-600">
                  SKU: <span className="font-bold text-ink">{producto.sku}</span>
                </p>
              </div>

              {isPersonalizada && (
                <div className="mt-6 space-y-4 rounded-3xl border border-brand-100 bg-white p-6 shadow-[0_20px_45px_-32px_rgba(49,46,129,0.45)]">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-ink">
                      {locale === 'en' ? 'Folio Number' : 'No. de folio'} *
                    </label>
                    <input
                      type="text"
                      value={folio}
                      onChange={(e) => {
                        setFolio(e.target.value);
                        if (errors.folio) setErrors((prev) => ({ ...prev, folio: undefined }));
                      }}
                      placeholder={locale === 'en' ? 'Enter folio number' : 'Ingresa el número de folio'}
                      className={inputClass(Boolean(errors.folio))}
                    />
                    {errors.folio && <p className="mt-1.5 text-sm font-semibold text-red-600">{errors.folio}</p>}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-ink">
                      {locale === 'en' ? 'Total/Partial Payment' : 'Pago total/parcial'} *
                    </label>
                    <input
                      type="number"
                      value={precioPersonalizado}
                      onChange={(e) => {
                        setPrecioPersonalizado(e.target.value);
                        if (errors.precio) setErrors((prev) => ({ ...prev, precio: undefined }));
                      }}
                      placeholder={locale === 'en' ? 'Enter amount' : 'Ingresa la cantidad'}
                      step="0.01"
                      min="0.01"
                      className={inputClass(Boolean(errors.precio))}
                    />
                    {errors.precio && <p className="mt-1.5 text-sm font-semibold text-red-600">{errors.precio}</p>}
                  </div>

                  <p className="text-sm font-medium text-slate-500">
                    {locale === 'en' ? 'Mexican pesos plus 16% VAT' : 'pesos mexicanos más 16% de IVA'}
                  </p>
                </div>
              )}

              {!isPersonalizada && (
                <div className="mt-6">
                  <p className="font-display text-4xl font-bold text-brand-700">
                    {currencyLoading ? '...' : formatPrice(producto.precio)}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-500">{locale === 'en' ? '+ VAT' : '+ IVA'}</p>
                </div>
              )}

              <button
                onClick={handleAddToCart}
                className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-brand-600 to-aqua-600 py-4 font-bold text-white shadow-xl shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-brand-600/35"
              >
                <ShoppingCartIcon className="h-6 w-6" />
                <span className="text-lg">{locale === 'en' ? 'Add to Cart' : 'Agregar al carrito'}</span>
              </button>

              {isPersonalizada && (
                <div className="mt-6 rounded-3xl border border-brand-100 bg-white p-6 shadow-[0_20px_45px_-32px_rgba(49,46,129,0.45)]">
                  <p className="mb-3 text-sm leading-relaxed text-slate-600">
                    {locale === 'en'
                      ? "None of our current programs fit what you need? Don't worry, we create a tailor-made solution for you."
                      : '¿Ninguno de nuestros programas actuales se ajusta a lo que necesitas? No te preocupes, creamos una solución hecha a tu medida.'}
                  </p>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li>{locale === 'en' ? '🔹 Request your personalized quote according to your requirements.' : '🔹 Solicita tu cotización personalizada según tus requerimientos.'}</li>
                    <li>{locale === 'en' ? '🔹 Once approved, we will assign you a folio number so you can make your payment easily and securely.' : '🔹 Una vez aprobada, te asignaremos un número de folio para que realices tu pago de forma fácil y segura.'}</li>
                    <li>{locale === 'en' ? '🔹 This way you will have exactly what you are looking for, with the flexibility to pay only for what you need.' : '🔹 Así tendrás exactamente lo que buscas, con la flexibilidad de pagar solo por lo que necesitas.'}</li>
                  </ul>
                  <p className="mt-3 text-sm font-semibold text-ink">
                    {locale === 'en' ? '📩 Contact us today and receive your personalized proposal.' : '📩 Contáctanos hoy y recibe tu propuesta personalizada.'}
                  </p>
                </div>
              )}

              <div className="mt-6 rounded-3xl border border-brand-100 bg-white p-6 shadow-[0_20px_45px_-32px_rgba(49,46,129,0.45)]">
                <h3 className="mb-3 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-brand-700">
                  <CheckBadgeIcon className="h-5 w-5 text-aqua-600" />
                  {locale === 'en' ? 'Services Included' : 'Servicios incluidos'}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{productServices}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductoPage;
