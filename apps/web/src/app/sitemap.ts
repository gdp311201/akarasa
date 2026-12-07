import type { MetadataRoute } from 'next';
import { site, navigation } from '@akarasa/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { url: '/', priority: 1, changeFrequency: 'weekly' as const },
    { url: '/katalog', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/harga', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/tentang', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kontak', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/login', priority: 0.4, changeFrequency: 'yearly' as const },
  ];

  return routes.map((r) => ({
    url: `${site.url}${r.url}`,
    lastModified: new Date(),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
