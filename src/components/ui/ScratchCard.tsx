'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { XMarkIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

interface ScratchCardProps {
  isOpen: boolean;
  onClose: () => void;
}

const ScratchCard: React.FC<ScratchCardProps> = ({ isOpen, onClose }) => {
  const t = useTranslations('scratch');
  const locale = useLocale();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [cupon, setCupon] = useState('');
  const [copied, setCopied] = useState(false);

  // Generar cupón único al abrir
  useEffect(() => {
    if (isOpen) {
      const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
      setCupon(`PLT-${randomPart}`);
      setEmail('');
      setEmailSubmitted(false);
      setEmailError('');
      setRevealed(false);
      setCopied(false);
    }
  }, [isOpen]);

  // Inicializar canvas para rascar
  useEffect(() => {
    if (!emailSubmitted || !canvasRef.current || revealed) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Fondo gris para rascar
    ctx.globalCompositeOperation = 'source-over';
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#c7d2fe');
    gradient.addColorStop(0.5, '#a5b4fc');
    gradient.addColorStop(1, '#67e8f9');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Texto decorativo
    ctx.fillStyle = '#312e81';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t('scratchHere'), canvas.width / 2, canvas.height / 2 + 6);

    let drawn = 0;
    const totalPixels = canvas.width * canvas.height;
    const threshold = totalPixels * 0.65;

    const scratch = (x: number, y: number) => {
      if (!ctx || revealed) return;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 25, 0, Math.PI * 2);
      ctx.fill();
      drawn += Math.PI * 25 * 25;

      if (drawn >= threshold) {
        setRevealed(true);
        const codigoLimpio = cupon.trim();
        const cuponesGuardados = JSON.parse(localStorage.getItem('plataformatec-cupones-generados') || '[]');
        const existe = cuponesGuardados.find((c: { codigo: string }) => c.codigo === codigoLimpio);
        if (!existe) {
          cuponesGuardados.push({ codigo: codigoLimpio, descuento: 10, usado: false });
          localStorage.setItem('plataformatec-cupones-generados', JSON.stringify(cuponesGuardados));
        }
      }
    };

    const getPos = (e: MouseEvent | TouchEvent) => {
      const bounds = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - bounds.left,
        y: clientY - bounds.top,
      };
    };

    const handleStart = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      isDrawingRef.current = true;
      const pos = getPos(e);
      scratch(pos.x, pos.y);
    };

    const handleMove = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      if (!isDrawingRef.current) return;
      const pos = getPos(e);
      scratch(pos.x, pos.y);
    };

    const handleEnd = () => {
      isDrawingRef.current = false;
    };

    canvas.addEventListener('mousedown', handleStart);
    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseup', handleEnd);
    canvas.addEventListener('mouseleave', handleEnd);
    canvas.addEventListener('touchstart', handleStart, { passive: false });
    canvas.addEventListener('touchmove', handleMove, { passive: false });
    canvas.addEventListener('touchend', handleEnd);

    return () => {
      canvas.removeEventListener('mousedown', handleStart);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseup', handleEnd);
      canvas.removeEventListener('mouseleave', handleEnd);
      canvas.removeEventListener('touchstart', handleStart);
      canvas.removeEventListener('touchmove', handleMove);
      canvas.removeEventListener('touchend', handleEnd);
    };
  }, [emailSubmitted, revealed, locale, cupon, t]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError(locale === 'en' ? 'Enter a valid email' : 'Ingresa un email válido');
      return;
    }
    setEmailError('');
    setEmailSubmitted(true);
    localStorage.setItem('plataformatec-scratch-email', email);
  };

  const handleCopyCupon = () => {
    navigator.clipboard.writeText(cupon).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleClaimAndClose = () => {
    const codigoLimpio = cupon.trim();
    localStorage.setItem('plataformatec-cupon', JSON.stringify({ codigo: codigoLimpio, descuento: 10 }));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-[2rem] border border-brand-100 bg-white p-6 shadow-2xl sm:p-7">
        <div className="absolute inset-x-0 top-0 h-1.5 rounded-t-[2rem] bg-gradient-to-r from-brand-600 via-brand-500 to-aqua-400" />
        <button
          onClick={onClose}
          className="absolute right-4 top-5 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-brand-50 hover:text-brand-700"
          aria-label={locale === 'en' ? 'Close' : 'Cerrar'}
        >
          <XMarkIcon className="h-6 w-6" />
        </button>

        <h2 className="mt-3 text-center font-display text-2xl font-bold text-ink">
          {t('title')}
        </h2>
        <p className="mb-6 mt-2 text-center text-sm font-medium text-slate-500">
          {t('subtitle')}
        </p>

        {!emailSubmitted ? (
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-bold text-ink">
                {t('emailLabel')}
              </label>
              <div className="relative">
                <EnvelopeIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                  placeholder={t('emailPlaceholder')}
                  className={`w-full rounded-xl border-2 bg-white py-3 pl-10 pr-4 font-medium text-ink placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-4 ${
                    emailError
                      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                      : 'border-brand-100 focus:border-brand-500 focus:ring-brand-100'
                  }`}
                />
              </div>
              {emailError && (
                <p className="mt-1.5 text-sm font-semibold text-red-600">{emailError}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-brand-600 to-aqua-600 py-3.5 font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              {t('startButton')}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="relative flex min-h-[130px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-500 to-aqua-500 p-6 text-center">
              <div className={`transition-opacity duration-300 ${revealed ? 'opacity-100' : 'opacity-0'}`}>
                <p className="mb-1 text-sm font-semibold text-white/85">{t('yourCoupon')}</p>
                <p className="font-display text-3xl font-bold tracking-wider text-white">{cupon}</p>
                <p className="mt-1 text-lg font-bold text-aqua-100">10% OFF</p>
              </div>

              {!revealed && (
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 h-full w-full cursor-pointer touch-none rounded-2xl"
                />
              )}
            </div>

            {revealed && (
              <div className="space-y-3">
                <button
                  onClick={handleCopyCupon}
                  className="w-full rounded-xl bg-ink py-3 font-bold text-white shadow-lg transition-all duration-300 hover:bg-brand-900"
                >
                  {copied ? t('copied') : t('copyButton')}
                </button>
                <button
                  onClick={handleClaimAndClose}
                  className="w-full rounded-xl bg-gradient-to-r from-brand-600 to-aqua-600 py-3 font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  {t('claimButton')}
                </button>
              </div>
            )}

            {!revealed && (
              <p className="text-center text-xs font-medium text-slate-500">{t('scratchHint')}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScratchCard;
