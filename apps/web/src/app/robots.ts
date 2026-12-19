import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/constants/site-url';

const UNCRAWLABLE_PATHS = ['/api/', '/*/catalogue?', '/*/read'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: UNCRAWLABLE_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
