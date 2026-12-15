import {
  PUBLIC_READ_CORS_HEADERS,
  buildLlmsFullTxt,
} from '@/lib/publicLibrary';

export async function GET() {
  return new Response(buildLlmsFullTxt(), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600',
      ...PUBLIC_READ_CORS_HEADERS,
    },
  });
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: PUBLIC_READ_CORS_HEADERS,
  });
}
