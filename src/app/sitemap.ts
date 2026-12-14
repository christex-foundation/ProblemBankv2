import type { MetadataRoute } from 'next';
import { getLibraryEntries } from '@/lib/library';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://build.christex.foundation';

  const entries = await getLibraryEntries();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/library`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/library/upcoming`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const entryRoutes: MetadataRoute.Sitemap = entries.map((e) => ({
    url: `${baseUrl}/library/${e.slug}`,
    lastModified: new Date(e.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...entryRoutes];
}
