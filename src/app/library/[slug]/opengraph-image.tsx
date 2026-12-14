import { ImageResponse } from 'next/og';
import { URGENCY_LABELS } from '@/lib/enums';
import { getLibraryEntry, problemStatementPreview } from '@/lib/library';
import { getMetadataBase } from '@/lib/site';
import { paletteHex } from '@/design/tokens';

export const alt = 'Problem Bank research library entry';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await getLibraryEntry(slug);
  if (!entry) {
    return new Response('Not found', { status: 404 });
  }

  const excerpt = problemStatementPreview(entry.problemStatement, 190);
  const urgencyLabel = URGENCY_LABELS[entry.urgency];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: paletteHex.paper,
          color: paletteHex.ink,
          padding: '48px 64px 42px',
          borderTop: `6px solid ${paletteHex.oxblood}`,
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '18px',
            borderBottom: `1px solid ${paletteHex.line}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <svg width="32" height="32" viewBox="0 0 64 64">
              <path
                d="M33 5 C47 4 58 15 58 29 C58 44 46 58 31 58 C17 58 6 46 6 31 C6 17 19 6 33 5 Z"
                fill="none"
                stroke={paletteHex.ink}
                strokeWidth="2.4"
              />
              <path
                d="M33 12 C44 11 51 19 51 29 C51 40 43 51 31 51 C20 51 13 42 13 31 C13 21 22 13 33 12 Z"
                fill="none"
                stroke={paletteHex.ink}
                strokeWidth="2.4"
              />
              <path
                d="M33 19 C40 19 45 24 45 30 C45 37 39 44 31 44 C24 44 19 38 19 31 C19 24 26 20 33 19 Z"
                fill="none"
                stroke={paletteHex.ink}
                strokeWidth="2.4"
              />
              <circle cx="44" cy="20" r="5.4" fill={paletteHex.oxblood} />
            </svg>
            <span
              style={{
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              Problem Bank · Library Entry
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                padding: '6px 12px',
                border: `1px solid ${paletteHex.oxblood}`,
                color: paletteHex.oxblood,
              }}
            >
              {entry.sector}
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: paletteHex.muted,
              }}
            >
              {urgencyLabel}
            </span>
          </div>
        </div>

        {/* Center copy */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
            padding: '20px 0',
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: paletteHex.oxblood,
            }}
          >
            Christex Foundation · Sierra Leone
          </div>
          <div
            style={{
              fontSize: 60,
              fontWeight: 900,
              letterSpacing: '-0.035em',
              lineHeight: 1.02,
              color: paletteHex.ink,
            }}
          >
            {entry.title}
          </div>
          {excerpt && (
            <div
              style={{
                fontSize: 24,
                lineHeight: 1.45,
                color: paletteHex.muted,
                maxWidth: '960px',
              }}
            >
              {excerpt}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '18px',
            borderTop: `1px solid ${paletteHex.ink}`,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: paletteHex.muted,
            }}
          >
            {entry.origin === 'research' ? 'Christex Research' : 'Community Fieldwork'}
          </span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: paletteHex.ink,
            }}
          >
            {getMetadataBase().host}/library/{entry.slug}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
