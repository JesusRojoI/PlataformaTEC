'use client';
import React, { useState } from 'react';
import { PaperAirplaneIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { useTranslations, useLocale } from 'next-intl';

interface FormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const ContactForm = () => {
  const t = useTranslations('contact.form');
  const locale = useLocale();

  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t('errors.nameRequired');
    } else if (formData.name.trim().length < 3) {
      newErrors.name = t('errors.nameMin');
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t('errors.phoneRequired');
    } else if (!/^[\d\s\-\+\(\)]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = t('errors.phoneInvalid');
    }

    if (!formData.email.trim()) {
      newErrors.email = t('errors.emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = t('errors.emailInvalid');
    }

    if (!formData.message.trim()) {
      newErrors.message = t('errors.messageRequired');
    } else if (formData.message.trim().length < 10) {
      newErrors.message = t('errors.messageMin');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }

    if (isSuccess) {
      setIsSuccess(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error(t('errors.messageRequired'), {
        style: {
          background: '#fef2f2',
          color: '#991b1b',
          border: '1px solid #fca5a5',
          fontWeight: 'bold',
        },
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          locale,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setFormData({
          name: '',
          phone: '',
          email: '',
          message: '',
        });
        setErrors({});

        toast.success(t('success'), {
          duration: 5000,
          icon: '✅',
          style: {
            background: '#ecfdf5',
            color: '#065f46',
            border: '1px solid #6ee7b7',
            fontWeight: 'bold',
          },
        });

        setTimeout(() => {
          setIsSuccess(false);
        }, 5000);
      } else {
        toast.error(data.error || 'Error', {
          style: {
            background: '#fef2f2',
            color: '#991b1b',
            border: '1px solid #fca5a5',
            fontWeight: 'bold',
          },
        });
      }
    } catch (error) {
      toast.error(locale === 'en' ? 'Connection error' : 'Error de conexión', {
        style: {
          background: '#fef2f2',
          color: '#991b1b',
          border: '1px solid #fca5a5',
          fontWeight: 'bold',
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = (hasError?: string) =>
    `w-full rounded-xl border-2 bg-white px-4 py-3.5 text-sm font-medium text-ink placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-4 ${
      hasError
        ? 'border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-100'
        : 'border-brand-100 focus:border-brand-500 focus:ring-brand-100'
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-[2rem] border border-brand-100 bg-white p-7 shadow-[0_24px_60px_-36px_rgba(49,46,129,0.5)] sm:p-9 lg:p-10"
    >
      {isSuccess && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-[2rem] bg-white/95 backdrop-blur-sm">
          <div className="p-8 text-center">
            <CheckCircleIcon className="mx-auto mb-4 h-20 w-20 animate-bounce text-aqua-500" />
            <h4 className="mb-2 font-display text-2xl font-bold text-ink">{t('success')}</h4>
            <p className="font-medium text-slate-600">{t('successMessage')}</p>
          </div>
        </div>
      )}

      <div className="relative z-0">
        <div className="mb-8">
          <h3 className="flex items-center gap-3 font-display text-2xl font-bold text-ink sm:text-3xl">
            <span>{t('title')}</span>
            <span className="h-1 w-10 rounded-full bg-gradient-to-r from-brand-500 to-aqua-400" />
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{t('description')}</p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label htmlFor="name" className="mb-2 block text-sm font-bold text-ink">
              {t('name')} <span className="text-brand-600">*</span>
            </label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder={t('namePlaceholder')}
              value={formData.name}
              onChange={handleChange}
              className={fieldClass(errors.name)}
            />
            {errors.name && (
              <p className="mt-1.5 flex items-center gap-1 text-sm font-semibold text-red-600">
                <span>⚠</span>
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-bold text-ink">
              {t('phone')} <span className="text-brand-600">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              id="phone"
              placeholder={t('phonePlaceholder')}
              value={formData.phone}
              onChange={handleChange}
              className={fieldClass(errors.phone)}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1 text-sm font-semibold text-red-600">
                <span>⚠</span>
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-bold text-ink">
              {t('email')} <span className="text-brand-600">*</span>
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder={t('emailPlaceholder')}
              value={formData.email}
              onChange={handleChange}
              className={fieldClass(errors.email)}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1 text-sm font-semibold text-red-600">
                <span>⚠</span>
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="message" className="mb-2 block text-sm font-bold text-ink">
              {t('message')} <span className="text-brand-600">*</span>
            </label>
            <textarea
              name="message"
              id="message"
              rows={5}
              placeholder={t('messagePlaceholder')}
              value={formData.message}
              onChange={handleChange}
              className={`${fieldClass(errors.message)} resize-none`}
            />
            {errors.message && (
              <p className="mt-1.5 flex items-center gap-1 text-sm font-semibold text-red-600">
                <span>⚠</span>
                <span>{errors.message}</span>
              </p>
            )}
            <div className="mt-2 flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">{t('required')}</p>
              <p className="text-xs font-semibold text-slate-400">
                {formData.message.length} {t('characters')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-r from-brand-600 to-aqua-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-600/35 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <svg className="h-5 w-5 shrink-0 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>{t('sending')}</span>
              </>
            ) : (
              <>
                <PaperAirplaneIcon className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                <span>{t('submit')}</span>
              </>
            )}
          </button>

          <p className="max-w-xs text-center text-xs font-medium leading-relaxed text-slate-500 sm:text-right">
            {t('privacy')}
          </p>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
