import type { NextRequest } from 'next/server';
import { SECTORS, URGENCY_LABELS } from '@/lib/enums';
import {
  PUBLIC_READ_CORS_HEADERS,
  getPublicLibraryCatalog,
  resolveSectorParam,
  resolveUrgencyParam,
} from '@/lib/publicLibrary';

const MAX_QUERY_LENGTH = 200;

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const rawSector = searchParams.get('sector');
  const rawUrgency = searchParams.get('urgency');
  const rawQuery = searchParams.get('q');

  const sector = resolveSectorParam(rawSector);
  if (sector === 'invalid') {
    return Response.json(
      {
        error: 'Invalid sector filter.',
        provided: rawSector,
        availableSectors: [...SECTORS],
      },
      { status: 400, headers: PUBLIC_READ_CORS_HEADERS },
    );
  }

  const urgency = resolveUrgencyParam(rawUrgency);
  if (urgency === 'invalid') {
    return Response.json(
      {
        error: 'Invalid urgency filter.',
        provided: rawUrgency,
        availableUrgencies: Object.keys(URGENCY_LABELS),
      },
      { status: 400, headers: PUBLIC_READ_CORS_HEADERS },
    );
  }

  if (rawQuery && rawQuery.trim().length > MAX_QUERY_LENGTH) {
    return Response.json(
      {
        error: `Search query "q" must be ${MAX_QUERY_LENGTH} characters or fewer.`,
      },
      { status: 400, headers: PUBLIC_READ_CORS_HEADERS },
    );
  }

  const catalog = getPublicLibraryCatalog({
    sector,
    urgency,
    q: rawQuery,
  });

  return Response.json(catalog, {
    status: 200,
    headers: PUBLIC_READ_CORS_HEADERS,
  });
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: PUBLIC_READ_CORS_HEADERS,
  });
}
