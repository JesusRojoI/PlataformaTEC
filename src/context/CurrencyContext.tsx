'use client';
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { getTipoCambioDolar } from '@/lib/banxico';

interface CurrencyContextType {
  currency: 'MXN' | 'USD';
  exchangeRate: number;
  isLoading: boolean;
  rateError: boolean;
  convertPrice: (amountInMXN: number) => number;
  formatPrice: (amountInMXN: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const CACHE_DURATION = 60 * 1000; // 1 minuto
const CACHE_KEY = 'banxico_exchange_rate';

function readCachedRate(): { rate: number; timestamp: number } | null {
  try {
    const cachedData = localStorage.getItem(CACHE_KEY);
    if (!cachedData) return null;
    const parsed = JSON.parse(cachedData);
    const rate = Number(parsed?.rate);
    const timestamp = Number(parsed?.timestamp);
    if (!Number.isFinite(rate) || rate <= 0 || !Number.isFinite(timestamp)) return null;
    return { rate, timestamp };
  } catch {
    return null;
  }
}

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const locale = useLocale();
  const [exchangeRate, setExchangeRate] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [rateError, setRateError] = useState<boolean>(false);

  const currency: 'MXN' | 'USD' = locale === 'en' ? 'USD' : 'MXN';

  useEffect(() => {
    let cancelled = false;

    const fetchRate = async () => {
      const cached = readCachedRate();
      if (cached && Date.now() - cached.timestamp <= CACHE_DURATION) {
        if (!cancelled) {
          setExchangeRate(cached.rate);
          setRateError(false);
          setIsLoading(false);
        }
        return;
      }

      try {
        const { tipoDeCambio } = await getTipoCambioDolar();
        if (!Number.isFinite(tipoDeCambio) || tipoDeCambio <= 0) {
          throw new Error('Tipo de cambio inválido');
        }
        if (!cancelled) {
          setExchangeRate(tipoDeCambio);
          setRateError(false);
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({
              rate: tipoDeCambio,
              timestamp: Date.now(),
            }));
          } catch {
            /* almacenamiento no disponible */
          }
        }
      } catch (error) {
        console.error('Error al obtener tipo de cambio:', error);
        if (!cancelled) {
          if (cached) {
            setExchangeRate(cached.rate);
            setRateError(false);
          } else {
            setExchangeRate(0);
            setRateError(true);
          }
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchRate();
    // Refrescar periódicamente mientras la pestaña esté abierta
    const interval = setInterval(() => {
      if (!document.hidden) fetchRate();
    }, CACHE_DURATION);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const convertPrice = (amountInMXN: number): number => {
    if (currency === 'USD' && exchangeRate > 1) {
      return amountInMXN / exchangeRate;
    }
    return amountInMXN;
  };

  const formatPrice = (amountInMXN: number): string => {
    // Nunca mostrar un importe en MXN etiquetado como USD si no hay tasa válida
    if (currency === 'USD' && exchangeRate <= 1) return '—';
    const finalAmount = convertPrice(amountInMXN);
    const isUsd = currency === 'USD';
    const formattedNumber = new Intl.NumberFormat(isUsd ? 'en-US' : 'es-MX', {
      style: 'currency',
      currency: isUsd ? 'USD' : 'MXN',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(finalAmount);
    return `${formattedNumber} ${currency}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, exchangeRate, isLoading, rateError, convertPrice, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency debe ser usado dentro de un CurrencyProvider');
  }
  return context;
};
