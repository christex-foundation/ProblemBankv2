import type { Sector, UrgencyKey } from '@/lib/enums';

export type Origin = 'research' | 'community';

export interface SampleLibraryEntry {
  id: string;
  slug: string;
  title: string;
  /** Curated HTML. Rendered with dangerouslySetInnerHTML. */
  problemStatement: string;
  sector: Sector;
  urgency: UrgencyKey;
  origin: Origin;
  publishedAt: string;
  kitUrl: string | null;
  demoUrl: string | null;
  /** External infographic embed (data visualization). */
  infographicUrl: string | null;
}

export const SAMPLE_LIBRARY_ENTRIES: SampleLibraryEntry[] = [
  {
    id: 'lib-digital-identity',
    slug: 'digital-identity',
    title: 'Sierra Leone ID4D Diagnostic',
    problemStatement: `
      <p>The World Bank’s October 2025 Identification for Development (ID4D) Diagnostic
      evaluates Sierra Leone’s civil registration and digital identity ecosystem across all
      16 districts. While 6.42 million citizens hold a National Identification Number (73%),
      only 455,591 (5%) hold a valid post-2023 National ID card, 527,061 records are
      duplicates, and only 3 of 23 global legal safeguards are fully reflected in the 2016 Act.</p>
    `,
    sector: 'Infrastructure',
    urgency: 'critical',
    origin: 'research',
    publishedAt: '2025-10-01',
    kitUrl: null,
    demoUrl: null,
    infographicUrl: null,
  },
  {
    id: 'lib-gig-economy-feasibility',
    slug: 'gig-economy-feasibility',
    title: 'Gig Economy Feasibility Report',
    problemStatement: `
      <p>The Ministry of Communication, Technology &amp; Innovation (MoCTI), Government of
      Sierra Leone, tests whether digital gig work can employ youth, women, and persons with
      disabilities under SLDTP. This April 2025 study combines 700+ surveys, 50+ interviews,
      NatCA 2019–2023 records, and 16-country data benchmarks.</p>
    `,
    sector: 'Economy',
    urgency: 'high',
    origin: 'research',
    publishedAt: '2025-04-30',
    kitUrl: null,
    demoUrl: null,
    infographicUrl: null,
  },
  {
    id: 'lib-community-needs-assessment',
    slug: 'community-needs-assessment',
    title: 'Community Survey 2026',
    problemStatement: `
      <p>An early release of a community needs assessment: 609 people across
      four marginalised Freetown communities, plus Fourah Bay College, on the
      problems they face and the help they want. Water and sanitation dominate
      everywhere, while the support people ask for is economic, skills and
      jobs. Kroobay is hardest hit, and trust in outside help is thin, and it
      was earned.</p>
    `,
    sector: 'Infrastructure',
    urgency: 'critical',
    origin: 'research',
    publishedAt: '2026-05-20',
    kitUrl: null,
    demoUrl: null,
    infographicUrl: null,
  },
];
