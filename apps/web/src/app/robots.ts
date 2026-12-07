import type { MetadataRoute } from 'next';
import { site } from '@akarasa/config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/app/', '/api/', '/i/by-domain'],
    },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
