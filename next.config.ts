import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  productionBrowserSourceMaps: false,
  serviceWorker: {
    disable: true,
  },
};

export default nextConfig;
