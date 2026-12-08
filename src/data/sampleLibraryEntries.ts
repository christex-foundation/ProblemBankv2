import type { UrgencyKey } from '@/lib/enums';

export type Origin = 'research' | 'community';

export interface SampleBuilder {
  id: string;
  userId: string;
  name: string;
  githubUrl: string | null;
  repoUrl: string | null;
  registeredAt: string;
}

export interface SampleLibraryEntry {
  id: string;
  slug: string;
  title: string;
  /** HTML, Tiptap-shaped. Rendered with dangerouslySetInnerHTML. */
  problemStatement: string;
  sector: string;
  urgency: UrgencyKey;
  origin: Origin;
  publishedAt: string;
  kitUrl: string | null;
  demoUrl: string | null;
  /** External infographic embed (data visualization). */
  infographicUrl: string | null;
  builders: SampleBuilder[];
}

export const SAMPLE_LIBRARY_ENTRIES: SampleLibraryEntry[] = [
  {
    id: 'lib-gig-economy-feasibility',
    slug: 'gig-economy-feasibility',
    title: 'Gig Economy Feasibility Report',
    problemStatement: `
      <p>Commissioned by the Ministry of Communication, Technology &amp; Innovation (MoCTI)
      under the Sierra Leone Digital Transformation Project (SLDTP), this national feasibility
      study combines 700+ regional surveys, 50+ key informant interviews, NatCA 2019–2023 telecom
      records, and 16-country West African data benchmarks to test whether digital gig work can
      create inclusive livelihoods for youth, women, and persons with disabilities.</p>
    `,
    sector: 'Economy',
    urgency: 'high',
    origin: 'research',
    publishedAt: '2025-04-30',
    kitUrl: null,
    demoUrl: null,
    infographicUrl: null,
    builders: [],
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
    builders: [],
  },
];
