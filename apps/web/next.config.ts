import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'assets.akarasa.id' },
      { protocol: 'https', hostname: 'wp.envelope.id' },
      { protocol: 'https', hostname: 'asset.envelope.id' },
      { protocol: 'https', hostname: 's3.envelope.id' },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', '@akarasa/ui'],
  },
  transpilePackages: [
    '@akarasa/config',
    '@akarasa/db',
    '@akarasa/engine',
    '@akarasa/invitations',
    '@akarasa/types',
    '@akarasa/ui',
  ],
  async headers() {
    return [
      {
        source: '/i/:slug*',
        headers: [
          { key: 'X-Robots-Tag', value: 'index, follow' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      {
        source: '/api/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
    ];
  },
};

export default nextConfig;
