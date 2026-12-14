/**
 * Derive the public origin for a Route Handler request, honoring reverse-proxy
 * forwarding headers (e.g. Vercel, Cloudflare, Nginx) before falling back to
 * `request.url`. Used for same-origin CSRF checks on public POST endpoints.
 */
export function getExpectedOrigin(request: Request): string {
  const url = new URL(request.url);
  const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim().toLowerCase();

  if (forwardedHost) {
    const proto =
      forwardedProto === 'http' || forwardedProto === 'https'
        ? forwardedProto
        : url.protocol.replace(/:$/, '');
    return `${proto}://${forwardedHost}`;
  }

  if (forwardedProto === 'http' || forwardedProto === 'https') {
    return `${forwardedProto}://${url.host}`;
  }

  return url.origin;
}

/**
 * Extract Airtable's non-PII error type code from a failed API response for
 * safe server-side diagnostics (never logs user input or credentials).
 */
export async function readAirtableErrorType(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json();
    if (body && typeof body === 'object' && 'error' in body) {
      const err = (body as { error: unknown }).error;
      if (typeof err === 'string') return err;
      if (err && typeof err === 'object' && 'type' in err && typeof (err as { type: unknown }).type === 'string') {
        return (err as { type: string }).type;
      }
    }
  } catch {
    // Non-JSON error response
  }
  return 'unknown';
}
