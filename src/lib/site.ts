export const PRODUCTION_ORIGIN = 'https://problem-bankv2.vercel.app';

function isLocalHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return lower === 'localhost' || lower === '127.0.0.1' || lower === '[::1]' || lower === '0.0.0.0';
}

function parseOrigin(raw: string | undefined): URL | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Canonical public site origin used by metadataBase, Open Graph tags, sitemap.xml,
 * and robots.txt.
 *
 * Uses NEXT_PUBLIC_BASE_URL when set to a non-local public origin, otherwise
 * VERCEL_PROJECT_PRODUCTION_URL on Vercel, and finally PRODUCTION_ORIGIN so
 * production metadata never resolves to localhost.
 */
export function getSiteOrigin(): string {
  const configured = parseOrigin(process.env.NEXT_PUBLIC_BASE_URL);
  if (configured) {
    if (process.env.NODE_ENV !== 'production' || !isLocalHostname(configured.hostname)) {
      return configured.origin;
    }
  }

  const vercelProduction = parseOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercelProduction && !isLocalHostname(vercelProduction.hostname)) {
    return vercelProduction.origin;
  }

  return PRODUCTION_ORIGIN;
}

export function getMetadataBase(): URL {
  return new URL(getSiteOrigin());
}
