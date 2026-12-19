import type { NextConfig } from 'next';

const ONE_YEAR_IMMUTABLE = 'public, max-age=31536000, immutable';
const ONE_WEEK = 'public, max-age=604800';

const SECURITY_HEADERS = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
];

const config: NextConfig = {
  cacheComponents: true,

  images: {
    formats: ['image/webp'],
  },

  outputFileTracingRoot: new URL('../../', import.meta.url).pathname,

  async headers() {
    return [
      {
        source: '/:path*',
        headers: SECURITY_HEADERS,
      },
      {
        source: '/icon.svg',
        headers: [{ key: 'Cache-Control', value: ONE_WEEK }],
      },
      {
        source: '/api/file/:path*',
        headers: [{ key: 'Cache-Control', value: ONE_YEAR_IMMUTABLE }],
      },
    ];
  },
};

export default config;
