import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Les adresses de l'ancienne maquette (.html) mènent aux nouvelles pages.
  async redirects() {
    return [{ source: '/index.html', destination: '/', permanent: false }];
  },
};

export default nextConfig;
