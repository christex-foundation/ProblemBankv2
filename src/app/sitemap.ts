import type { MetadataRoute } from 'next';
import { getSupabase } from '@/lib/supabase';
import type { LibraryEntryRow } from '@/types/database';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://build.christex.foundation';

  let entries: Pick<LibraryEntryRow, 'slug' | 'updatedAt'>[] = [];
  try {
    const { data } = (await getSupabase()
      .from('LibraryEntry')
      .select('slug, updatedAt')
      .not('publishedAt', 'is', null)) as {
      data: Pick<LibraryEntryRow, 'slug' | 'updatedAt'>[] | null;
    };
    entries = data ?? [];
  } catch {
    // DB not reachable — return static-only sitemap.
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/library`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/library/gig-economy-feasibility`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/library/community-needs-assessment`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/feed`, changeFrequency: 'hourly', priority: 0.8 },
  ];

  const staticUrls = new Set(staticRoutes.map((r) => r.url));
  const entryRoutes: MetadataRoute.Sitemap = entries
    .filter((e) => !staticUrls.has(`${baseUrl}/library/${e.slug}`))
    .map((e) => ({
      url: `${baseUrl}/library/${e.slug}`,
      lastModified: new Date(e.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.9,
    }));

  return [...staticRoutes, ...entryRoutes];
}
