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
  source?: string;
  publishedAt: string;
  kitUrl: string | null;
  demoUrl: string | null;
  /** External infographic embed (data visualization). */
  infographicUrl: string | null;
}

// The Library shelf uses this order for its numbered cards.
export const SAMPLE_LIBRARY_ENTRIES: SampleLibraryEntry[] = [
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
    id: 'lib-ai-readiness-diagnostic',
    slug: 'ai-readiness-diagnostic',
    title: 'AI Readiness Diagnostic',
    problemStatement: '<p>Where Sierra Leone stands on AI adoption and what needs to change to put it to work.</p>',
    sector: 'Infrastructure',
    urgency: 'critical',
    origin: 'research',
    source: 'World Bank',
    publishedAt: '2026-12-16',
    kitUrl: null,
    demoUrl: null,
    infographicUrl: null,
  },
];
