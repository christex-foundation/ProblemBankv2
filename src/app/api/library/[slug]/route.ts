import {
  PUBLIC_READ_CORS_HEADERS,
  getPublicLibraryDetail,
} from '@/lib/publicLibrary';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const result = getPublicLibraryDetail(slug);

  return Response.json(result.payload, {
    status: result.found ? 200 : 404,
    headers: PUBLIC_READ_CORS_HEADERS,
  });
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: PUBLIC_READ_CORS_HEADERS,
  });
}
