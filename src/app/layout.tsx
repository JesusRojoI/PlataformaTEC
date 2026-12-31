import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import { CartProvider } from '@/context/CartContext';
import { CurrencyProvider } from '@/context/CurrencyContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { GoogleTagManager } from "@next/third-parties/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://plataformatec.com.mx"),
  title: "Plataformatec | Ciencia y Tecnología Aplicada a tu Proyecto",
  description:
    "Convertimos retos complejos en resultados medibles con consultoría científica, software especializado y soluciones tecnológicas diseñadas para crecer contigo.",
  applicationName: "Plataformatec",
  icons: {
    icon: "/icon.svg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const messages = await getMessages();
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html lang="es" className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans bg-mist text-ink antialiased">
        <NextIntlClientProvider messages={messages}>
          <CurrencyProvider>
            <CartProvider>
              <Header />
              <main className="min-h-screen">
                {children}
              </main>
              <Footer />
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: '#14123a',
                    color: '#ffffff',
                    border: '1px solid #6366f1',
                    borderRadius: '14px',
                    fontWeight: 600,
                  },
                  success: {
                    iconTheme: {
                      primary: '#22d3ee',
                      secondary: '#14123a',
                    },
                  },
                  error: {
                    iconTheme: {
                      primary: '#f87171',
                      secondary: '#14123a',
                    },
                  },
                }}
              />
            </CartProvider>
          </CurrencyProvider>
        </NextIntlClientProvider>
      </body>
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
    </html>
  );
}
