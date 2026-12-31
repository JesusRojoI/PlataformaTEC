import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Deshabilitar el logo de Next.js en la terminal
  poweredByHeader: false,
  devIndicators: false,
};

export default withNextIntl(nextConfig);