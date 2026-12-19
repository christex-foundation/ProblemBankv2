import type { Metadata } from 'next';

export const SITE_NAME = 'Problem Bank';
export const SITE_TITLE = 'Problem Bank — Researched problems in Sierra Leone';
export const SITE_DESCRIPTION =
  "Christex Foundation's library of researched problems in Sierra Leone. Each entry sets out the problem and the evidence behind it.";

export interface SocialImage {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: 'image/png';
}

export const SITE_OG_IMAGE: SocialImage = {
  url: '/og/site.png',
  width: 1200,
  height: 630,
  alt: 'Problem Bank — Christex Foundation library of researched problems in Sierra Leone',
  type: 'image/png',
};

export const LIBRARY_OG_IMAGE: SocialImage = {
  url: '/og/library.png',
  width: 1200,
  height: 630,
  alt: 'The Library — Problem Bank index of researched problems and upcoming reports in Sierra Leone',
  type: 'image/png',
};

export const SUGGEST_OG_IMAGE: SocialImage = {
  url: '/og/suggest.png',
  width: 1200,
  height: 630,
  alt: 'Suggest a topic — Tell Christex Foundation what Problem Bank should research next',
  type: 'image/png',
};

export const REPORT_OG_IMAGES = {
  'digital-identity': {
    url: '/og/digital-identity.png',
    width: 1200,
    height: 630,
    alt: 'Sierra Leone ID4D Diagnostic — World Bank assessment of civil registration and digital identity on Problem Bank',
    type: 'image/png',
  },
  'gig-economy-feasibility': {
    url: '/og/gig-economy-feasibility.png',
    width: 1200,
    height: 630,
    alt: 'Gig Economy Feasibility Report — National readiness study for Sierra Leone on Problem Bank',
    type: 'image/png',
  },
  'community-needs-assessment': {
    url: '/og/community-needs-assessment.png',
    width: 1200,
    height: 630,
    alt: 'Community Survey 2026 — 609 Freetown residents on living conditions and priorities',
    type: 'image/png',
  },
} as const satisfies Record<string, SocialImage>;

interface BuildPageMetadataOptions {
  /** Page title; string uses root template (`%s · Problem Bank`), object allows `{ absolute }`. */
  title: Metadata['title'];
  /** Explicit social card title (avoids template double-suffixing in og:title / twitter:title). */
  socialTitle: string;
  description: string;
  path: string;
  image?: SocialImage;
  type?: 'website' | 'article';
  publishedTime?: string;
  section?: string;
  robots?: Metadata['robots'];
}

export function buildPageMetadata({
  title,
  socialTitle,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
  section,
  robots,
}: BuildPageMetadataOptions): Metadata {
  const openGraphBase = {
    siteName: SITE_NAME,
    locale: 'en_GB',
    title: socialTitle,
    description,
    url: path,
    ...(image ? { images: [image] } : {}),
  };

  const openGraph: Metadata['openGraph'] =
    type === 'article'
      ? {
          ...openGraphBase,
          type: 'article',
          ...(publishedTime ? { publishedTime } : {}),
          ...(section ? { section } : {}),
        }
      : {
          ...openGraphBase,
          type: 'website',
        };

  return {
    title,
    description,
    alternates: { canonical: path },
    ...(robots ? { robots } : {}),
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
