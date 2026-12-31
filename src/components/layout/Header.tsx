'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ShoppingBagIcon, PhoneIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useCart } from '@/context/CartContext';
import { useTranslations, useLocale } from 'next-intl';

const Header = () => {
  const t = useTranslations('header');
  const locale = useLocale();
  const pathname = usePathname();
  const { items } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const toggleLanguage = () => {
    const newLocale = locale === 'es' ? 'en' : 'es';
    const pathWithoutLocale = pathname.replace(/^\/(es|en)/, '');
    window.location.href = `/${newLocale}${pathWithoutLocale}`;
  };

  const navItems = [
    { href: '/la-organizacion', label: t('organization') },
    { href: '/opciones', label: t('options') },
    { href: '/alternativas', label: t('alternatives') },
    { href: '/soporte', label: t('support') },
  ];

  const isActive = (href: string) =>
    pathname === `/${locale}${href}` || pathname === `/${locale}${href}/`;

  return (
    <header className="sticky top-0 z-50">
      <div className="h-1 w-full bg-gradient-to-r from-brand-700 via-brand-500 to-aqua-400" />
      <div
        className={`border-b border-brand-100/80 bg-white/90 backdrop-blur-xl transition-shadow duration-300 ${
          isScrolled ? 'shadow-[0_12px_40px_-18px_rgba(49,46,129,0.45)]' : ''
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <a href={`/${locale}`} className="flex shrink-0 items-center" aria-label="Plataformatec">
            <Image
              src="/logo.svg"
              alt="Plataformatec"
              width={268}
              height={56}
              priority
              className="h-10 w-auto"
            />
          </a>

          {/* Navegación escritorio */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={`/${locale}${item.href}`}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                  isActive(item.href)
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-brand-50/70 hover:text-brand-700'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={toggleLanguage}
              className="ml-3 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-700 transition-all duration-300 hover:border-brand-400 hover:bg-brand-50"
              aria-label={locale === 'es' ? 'Switch to English' : 'Cambiar a español'}
            >
              <span className="text-base leading-none">{locale === 'es' ? '🇲🇽' : '🇺🇸'}</span>
              <span>{locale === 'es' ? 'ESP' : 'ENG'}</span>
            </button>
          </nav>

          {/* Acciones */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={`/${locale}/carrito`}
              className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${
                isActive('/carrito')
                  ? 'border-brand-300 bg-brand-50 text-brand-700'
                  : 'border-brand-100 bg-white text-ink hover:border-brand-300 hover:text-brand-700'
              }`}
              aria-label="Carrito"
            >
              <ShoppingBagIcon className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-aqua-500 px-1 text-[11px] font-bold text-white shadow-md">
                  {itemCount}
                </span>
              )}
            </a>

            <div className="hidden items-center gap-3 xl:flex">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-aqua-50 text-aqua-600">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">{t('callUs')}</p>
                <p className="text-sm font-bold text-ink">{t('phone')}</p>
              </div>
            </div>

            <button
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-100 bg-white text-ink transition-colors hover:border-brand-300 hover:text-brand-700 lg:hidden"
              aria-label={menuOpen ? t('closeMenu') : t('menu')}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        {menuOpen && (
          <div className="border-t border-brand-100 bg-white px-4 pb-6 pt-3 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={`/${locale}${item.href}`}
                  className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    isActive(item.href)
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-slate-700 hover:bg-brand-50/70 hover:text-brand-700'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-brand-100 pt-4">
              <a href={`tel:+5215556824394`} className="flex items-center gap-2 text-sm font-bold text-ink">
                <PhoneIcon className="h-5 w-5 text-aqua-600" />
                {t('phone')}
              </a>
              <button
                onClick={toggleLanguage}
                className="inline-flex items-center gap-2 rounded-full border border-brand-200 px-4 py-2 text-sm font-semibold text-brand-700"
              >
                <span>{locale === 'es' ? '🇲🇽' : '🇺🇸'}</span>
                <span>{locale === 'es' ? 'ESP' : 'ENG'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
