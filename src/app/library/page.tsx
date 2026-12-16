import Link from 'next/link';
import type { Metadata } from 'next';
import { SECTORS, URGENCY_LABELS, type UrgencyKey } from '@/lib/enums';
import {
  Section,
  Container,
  Stack,
  RuleLine,
} from '@/design/primitives';
import { Eyebrow, Lede } from '@/design/typography';
import {
  getLibraryEntries,
  problemStatementPreview,
  urgencyBadge,
  type LibraryEntry,
} from '@/lib/library';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
import { FilterDropdown } from '@/components/library/FilterDropdown';
import { CollapsibleFilters } from '@/components/library/CollapsibleFilters';
import { ReportSignup } from '@/components/library/ReportSignup';
import { UpcomingPreview } from '@/components/library/UpcomingPreview';
import { Reveal } from '@/design/motion';
import { CommunityProblemMatrix } from '@/components/reports/CommunityProblemMatrix';
import { report as communityNeedsReport } from '@/data/reports/community-needs-assessment';
import { gigEconomyReport } from '@/data/reports/gig-economy-feasibility';
import { UPCOMING_REPORTS } from '@/data/upcomingReports';
import { buildPageMetadata, LIBRARY_OG_IMAGE } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Library',
  socialTitle: 'Library · Problem Bank',
  description:
    'A library of researched problems in Sierra Leone. Each entry sets out the problem and the evidence behind it.',
  path: '/library',
  image: LIBRARY_OG_IMAGE,
});

interface SearchParams {
  sector?: string;
  urgency?: UrgencyKey;
  origin?: 'research' | 'community';
  /** Items per page: '6' | '24' | 'all'. Absent/invalid means the default, 12. */
  perPage?: string;
  /** 1-based page index. Absent means page 1. */
  page?: string;
}

const PER_PAGE_DEFAULT = 12;
const PER_PAGE_OPTIONS = [6, 24];

export default async function LibraryIndexPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const publishedEntries = await getLibraryEntries();
  const entries = publishedEntries.filter((e) => {
    if (sp.sector && e.sector !== sp.sector) return false;
    if (sp.urgency && e.urgency !== sp.urgency) return false;
    if (sp.origin && e.origin !== sp.origin) return false;
    return true;
  });
  const upcomingReports = UPCOMING_REPORTS.filter(
    (report) =>
      (!sp.sector || report.sector === sp.sector) &&
      (!sp.urgency || report.urgency === sp.urgency) &&
      (!sp.origin || sp.origin === 'research'),
  );

  const hasFilters = Boolean(sp.sector || sp.urgency || sp.origin);

  // Pagination — URL-driven and server-rendered, same as the filters.
  const isAll = sp.perPage === 'all';
  const perPage = isAll
    ? Infinity
    : PER_PAGE_OPTIONS.includes(Number(sp.perPage))
      ? Number(sp.perPage)
      : PER_PAGE_DEFAULT;
  const total = entries.length;
  const pageCount = isAll ? 1 : Math.max(1, Math.ceil(total / perPage));
  const page = Math.min(Math.max(1, Number(sp.page) || 1), pageCount);
  const start = isAll ? 0 : (page - 1) * perPage;
  const pageEntries = isAll ? entries : entries.slice(start, start + perPage);
  const shownFrom = total === 0 ? 0 : start + 1;
  const shownTo = isAll ? total : Math.min(start + perPage, total);

  // Filter and per-page links reset to page 1 (drop ?page); page nav keeps
  // the active filters and per-page choice.
  const baseSp: SearchParams = {
    sector: sp.sector,
    urgency: sp.urgency,
    origin: sp.origin,
    perPage: sp.perPage,
  };

  const totalEntries = publishedEntries.length;
  const totalSectors = new Set(publishedEntries.map((e) => e.sector)).size;
  const showUpcoming =
    upcomingReports.length > 0 && (entries.length === 0 || page === pageCount);

  return (
    <div className="relative bg-background text-foreground min-h-dvh flex flex-col">
      <SiteNav active="library" />

      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">

      {/* ─── Hero ──────────────────────────────────────────────────── */}
      <Section pad="sm">
        <Container size="wide">
          <div className="grid grid-cols-12 gap-6 md:gap-10">
            <div className="col-span-12 md:col-span-2">
              <Reveal>
                <Eyebrow tone="accent" size="sm">
                  Christex Foundation
                </Eyebrow>
                <Eyebrow tone="muted" size="sm" className="mt-2">
                  Index of problems
                </Eyebrow>
                <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-muted num">
                  Vol. 01 &middot; 2026
                </p>
              </Reveal>
            </div>

            <div className="col-span-12 md:col-span-10">
              <Reveal delay={90}>
                <LibraryHeadline />
              </Reveal>
              <Reveal delay={180}>
                <Lede tone="muted" className="mt-10 md:mt-12 max-w-[60ch]">
                  A library of Sierra Leone&rsquo;s unsolved problems.
                  The library brings together Christex Foundation research and
                  priorities raised in community fieldwork. Upcoming reports
                  are marked below and are not yet available to read.
                </Lede>
              </Reveal>

              {/* Stat strip — full column width, directly under the lede. */}
              <Reveal delay={270} className="mt-10 md:mt-12 grid grid-cols-2 border-t border-foreground/15">
                <StatCell
                  value={String(totalEntries).padStart(2, '0')}
                  label="Entries published"
                />
                <StatCell
                  value={String(totalSectors).padStart(2, '0')}
                  label="Sectors covered"
                />
              </Reveal>
            </div>
          </div>

          {/* Filter — sticky on scroll so it stays reachable while browsing
             the shelf below; pinned just under the slim top nav. At 1024px
             and below the dropdowns collapse behind a "Filters" toggle. */}
          <div className="sticky top-[calc(56px+env(safe-area-inset-top,0px))] max-[360px]:top-[calc(80px+env(safe-area-inset-top,0px))] z-20 mt-12 md:mt-16 bg-background/95 backdrop-blur-sm">
          <CollapsibleFilters
            activeCount={
              [sp.sector, sp.urgency, sp.origin].filter(Boolean).length
            }
          >
            <FilterDropdown
              label="Sector"
              active={sp.sector ?? ''}
              options={[
                { value: '', label: 'All', href: href({ ...baseSp, sector: undefined }) },
                ...SECTORS.map((s) => ({
                  value: s,
                  label: s,
                  href: href({ ...baseSp, sector: s }),
                })),
              ]}
            />
            <FilterDropdown
              label="Urgency"
              active={sp.urgency ?? ''}
              options={[
                { value: '', label: 'Any', href: href({ ...baseSp, urgency: undefined }) },
                ...(Object.keys(URGENCY_LABELS) as UrgencyKey[]).map((u) => ({
                  value: u,
                  label: URGENCY_LABELS[u],
                  href: href({ ...baseSp, urgency: u }),
                })),
              ]}
            />
            <FilterDropdown
              label="Source"
              active={sp.origin ?? ''}
              options={[
                { value: '', label: 'Any', href: href({ ...baseSp, origin: undefined }) },
                {
                  value: 'research',
                  label: 'Christex research',
                  href: href({ ...baseSp, origin: 'research' }),
                },
                {
                  value: 'community',
                  label: 'Community',
                  href: href({ ...baseSp, origin: 'community' }),
                },
              ]}
            />
            <FilterDropdown
              label="Per page"
              active={sp.perPage ?? ''}
              options={[
                { value: '6', label: '6', href: href({ ...baseSp, perPage: '6' }) },
                { value: '', label: '12', href: href({ ...baseSp, perPage: undefined }) },
                { value: '24', label: '24', href: href({ ...baseSp, perPage: '24' }) },
                { value: 'all', label: 'All', href: href({ ...baseSp, perPage: 'all' }) },
              ]}
            />
          </CollapsibleFilters>
          <RuleLine tone="strong" className="mt-6 md:mt-8" />
          </div>

          {/* The shelf — kept inside the hero so the cards sit the same
             distance below the rule as the filter sits above it.
             Borders live on each card (not on the grid background) so empty
             cells in the last row stay invisible. */}
          {entries.length > 0 ? (
            <>
              <ul className="mt-8 md:mt-10 grid grid-cols-1">
                {pageEntries.map((entry, idx) => (
                  <li
                    key={entry.id}
                    className={`bg-background border-b border-foreground/15 ${
                      !showUpcoming && pageCount === 1 ? 'last:border-b-0' : ''
                    }`}
                  >
                    <Reveal delay={Math.min(idx * 60, 360)}>
                      <ShelfCard entry={entry} index={start + idx + 1} />
                    </Reveal>
                  </li>
                ))}
              </ul>
              {pageCount > 1 && (
                <Pagination
                  from={shownFrom}
                  to={shownTo}
                  total={total}
                  hasPrev={page > 1}
                  hasNext={page < pageCount}
                  prevHref={href({
                    ...baseSp,
                    page: page - 1 > 1 ? String(page - 1) : undefined,
                  })}
                  nextHref={href({ ...baseSp, page: String(page + 1) })}
                />
              )}
            </>
          ) : upcomingReports.length === 0 ? (
            <div className="mt-8 md:mt-10">
              <EmptyState hasFilters={hasFilters} />
            </div>
          ) : hasFilters ? (
            <div className="mt-8 md:mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-foreground/15 px-7 pb-6 text-sm text-foreground/65 md:px-10">
              <p>No published entries match these filters. Upcoming reports matching your selection appear below.</p>
              <Link
                href="/library"
                className="link-underline text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground"
              >
                Clear filters
              </Link>
            </div>
          ) : null}
          {showUpcoming && (
            <ul
              aria-label="Upcoming reports"
              className={
                entries.length === 0 && !hasFilters
                  ? 'mt-8 md:mt-10'
                  : pageCount > 1
                    ? 'mt-8 border-t border-foreground/15'
                    : ''
              }
            >
              {upcomingReports.map((report) => (
                <li key={report.id} className="border-b border-foreground/15 last:border-b-0 bg-background">
                  <article className="h-full flex flex-col text-foreground/75">
                    <div className="flex flex-1 flex-col md:flex-row">
                      <div className="flex flex-1 flex-col p-7 md:p-10">
                        <div className="mb-5 flex items-center gap-3">
                          <span className="inline-flex items-center bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] leading-tight text-background">
                            Upcoming
                          </span>
                        </div>
                        <h2 className="font-black tracking-[-0.025em] text-3xl md:text-4xl leading-[1.05] text-foreground/85">
                          {report.title}
                        </h2>
                        <div className="mt-6">
                          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                            Summary:
                          </p>
                          <p className="font-serif text-base md:text-[17px] leading-[1.55] text-foreground/70">
                            {report.summary}
                          </p>
                        </div>
                        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.22em]">
                          <span
                            title={report.sector}
                            className="min-w-0 truncate border border-foreground/25 px-3 py-1 text-foreground/75"
                          >
                            {report.sector}
                          </span>
                          <span aria-hidden className="text-foreground/20">·</span>
                          <span className={urgencyBadge(report.urgency).tone === 'accent' ? 'text-accent' : 'text-muted'}>
                            {URGENCY_LABELS[report.urgency]}
                          </span>
                          <span className="ml-auto text-muted">
                            {report.source}
                          </span>
                        </div>
                      </div>
                      <div className="md:w-1/2 md:flex-shrink-0 p-7 md:p-10 md:border-l border-foreground/12 flex flex-col justify-center items-center">
                        <UpcomingPreview reportId={report.id} />
                      </div>
                    </div>
                    <div className="px-7 md:px-10 pb-7 md:pb-10">
                      <ReportSignup reportId={report.id} title={report.title} />
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>

      </main>

      <Footer />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Pieces
// ─────────────────────────────────────────────────────────────────────

function href(next: SearchParams): string {
  const params = new URLSearchParams();
  if (next.sector) params.set('sector', next.sector);
  if (next.urgency) params.set('urgency', next.urgency);
  if (next.origin) params.set('origin', next.origin);
  if (next.perPage) params.set('perPage', next.perPage);
  if (next.page) params.set('page', next.page);
  const q = params.toString();
  return q ? `/library?${q}` : '/library';
}

/**
 * Minimal page navigation: a "showing X–Y of N" counter flanked by Prev/Next.
 * Server-rendered links; disabled ends render as inert text. Uses scroll={false}
 * so the viewport stays on the shelf when the page changes, matching the filters.
 */
function Pagination({
  from,
  to,
  total,
  hasPrev,
  hasNext,
  prevHref,
  nextHref,
}: {
  from: number;
  to: number;
  total: number;
  hasPrev: boolean;
  hasNext: boolean;
  prevHref: string;
  nextHref: string;
}) {
  const pad = (n: number) => String(n).padStart(2, '0');
  const arrow =
    'text-[11px] uppercase tracking-[0.22em] font-semibold transition-soft';
  return (
    <nav
      aria-label="Library pagination"
      className="mt-10 md:mt-12 flex items-center justify-between gap-6"
    >
      {hasPrev ? (
        <Link
          href={prevHref}
          scroll={false}
          className={`${arrow} link-underline text-foreground/70 hover:text-accent`}
        >
          ← Prev
        </Link>
      ) : (
        <span className={`${arrow} text-foreground/25`} aria-hidden>
          ← Prev
        </span>
      )}

      <span className="num text-[11px] uppercase tracking-[0.22em] font-semibold text-muted">
        {pad(from)} – {pad(to)} of {pad(total)}
      </span>

      {hasNext ? (
        <Link
          href={nextHref}
          scroll={false}
          className={`${arrow} link-underline text-foreground/70 hover:text-accent`}
        >
          Next →
        </Link>
      ) : (
        <span className={`${arrow} text-foreground/25`} aria-hidden>
          Next →
        </span>
      )}
    </nav>
  );
}

/**
 * Display-scale "LIBRARY" lockup. SVG with textLength so the word stretches
 * to fill the column width — same pattern as the landing-page headlines.
 */
function LibraryHeadline() {
  return (
    <div className="@container w-full">
      <h1 className="font-black leading-[0.84] tracking-[-0.045em] text-[clamp(4.5rem,20cqw,13rem)] text-foreground">
        LIBRARY
      </h1>
    </div>
  );
}

function StatCell({
  value,
  label,
  accent = false,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="border-l first:border-l-0 border-foreground/15 px-4 py-6 md:px-6 md:py-8 flex flex-col gap-2">
      <span
        className={`num text-4xl md:text-6xl font-semibold tracking-[-0.025em] leading-none ${
          accent ? 'text-accent' : 'text-foreground'
        }`}
      >
        {value}
      </span>
      <span className="text-[10px] uppercase tracking-[0.22em] text-muted">
        {label}
      </span>
    </div>
  );
}

/**
 * Horizontal shelf card. Left (the clickable link): serial, display title,
 * the summary stacked directly beneath it (matched width), then footer meta
 * (sector, urgency, origin). Right: the problem-bubble viz for
 * entries that carry one, kept a sibling of the link so bubble interactions
 * don't fight the card's navigation. Stacks vertically on small screens.
 */
function ShelfCard({ entry, index }: { entry: LibraryEntry; index: number }) {
  const urgency = urgencyBadge(entry.urgency);
  const preview = problemStatementPreview(entry.problemStatement, 320);
  const originLabel =
    entry.source ?? (entry.slug === 'gig-economy-feasibility'
      ? 'MoCTI · GoSL'
      : entry.origin === 'community'
        ? 'Community'
        : 'Christex research');
  const bubbles =
    entry.slug === 'community-needs-assessment'
      ? communityNeedsReport.communityProblems
      : null;
  const isGigReport = entry.slug === 'gig-economy-feasibility';

  return (
    <article className="group h-full flex flex-col transition-soft hover:bg-foreground/[0.03]">
      {/* Text + stats row; the read-more link sits below it. */}
      <div className="flex flex-1 flex-col md:flex-row">
      {/* Left column — the link. Title, summary beneath it, then footer meta. */}
      <Link
        href={`/library/${entry.slug}`}
        className="flex flex-1 flex-col p-7 md:p-10 transition-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      >
        <span className="num text-[10px] uppercase tracking-[0.22em] font-semibold text-muted mb-5">
          №&nbsp;{String(index).padStart(2, '0')}
        </span>

        <h2 className="font-black tracking-[-0.025em] text-3xl md:text-4xl leading-[1.05] group-hover:text-accent transition-soft">
          {entry.title}
        </h2>

        {/* Summary, under the title, same width as the title. */}
        <div className="mt-6">
          <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted mb-3">
            Summary:
          </p>
          <p className="font-serif text-base md:text-[17px] leading-[1.55] text-foreground/75 line-clamp-2">
            {preview}
          </p>
        </div>

        {/* Footer meta */}
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.22em] font-semibold">
          <span
            title={entry.sector}
            className="min-w-0 truncate border border-foreground/25 px-3 py-1 text-foreground/75 group-hover:border-foreground/60 transition-soft"
          >
            {entry.sector}
          </span>
          <span aria-hidden className="text-foreground/20">
            ·
          </span>
          <span
            className={
              urgency.tone === 'accent' ? 'text-accent' : 'text-muted'
            }
          >
            {URGENCY_LABELS[entry.urgency]}
          </span>
          <span
            className={`ml-auto ${
              entry.origin === 'community' ? 'text-accent' : 'text-muted'
            }`}
          >
            {originLabel}
          </span>
        </div>
      </Link>

      {/* Right column — compact preview figure for reports that carry one, kept
         a sibling of the link so interactions stay independent of navigation. */}
      {bubbles && (
        <div className="md:w-1/2 md:flex-shrink-0 p-5 md:p-6 md:border-l border-foreground/12 flex flex-col justify-center">
          <CommunityProblemMatrix
            bare
            sizeScale={1.4}
            categories={bubbles.categories}
            series={bubbles.series}
          />
        </div>
      )}
      {isGigReport && (
        <div className="md:w-1/2 md:flex-shrink-0 p-7 md:p-10 md:border-l border-foreground/12 flex flex-col justify-center">
          <GigShelfPreview />
        </div>
      )}
      {entry.slug === 'ai-readiness-diagnostic' && (
        <div className="md:w-1/2 md:flex-shrink-0 p-7 md:p-10 md:border-l border-foreground/12 flex flex-col justify-center items-center">
          <UpcomingPreview reportId={entry.slug} />
        </div>
      )}
      </div>

      {/* Read more — its own link, below the text and the stats. */}
      <Link
        href={`/library/${entry.slug}`}
        className="inline-flex items-center gap-1.5 px-7 md:px-10 pb-7 md:pb-10 text-[11px] uppercase tracking-[0.18em] font-semibold text-accent transition-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      >
        Read more
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-soft group-hover:translate-x-1"
          aria-hidden
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </Link>
    </article>
  );
}

function GigShelfPreview() {
  const steps = gigEconomyReport.capacitySteps;
  return (
    <div>
      <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#156144]">
        National Digital Capacity Funnel · MoCTI 2025
      </div>
      <div className="mt-4 space-y-3">
        {steps.map((s) => {
          const isTerracotta = s.tone === 'terracotta';
          return (
            <div key={s.id} className="grid grid-cols-[126px_1fr_52px] gap-3 items-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-foreground/65 truncate">
                {s.eyebrow.replace(/^\d+\s*·\s*/, '')}
              </span>
              <div className="h-2.5 bg-foreground/[0.08]">
                <div
                  className="h-full"
                  style={{
                    width: `${s.pct}%`,
                    backgroundColor: isTerracotta ? 'var(--accent)' : '#156144',
                  }}
                />
              </div>
              <span
                className="font-mono text-[11px] font-bold tabular-nums text-right"
                style={{ color: isTerracotta ? 'var(--accent)' : '#156144' }}
              >
                {s.display}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-5 pt-3.5 border-t border-foreground/12 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted tabular-nums">
        <span>Data cost: #15 / 16 West Africa</span>
        <span className="text-[#156144] font-semibold">$1.70T global by 2031</span>
      </div>
    </div>
  );
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="py-[14vh] text-center">
      <Stack gap={6} align="center">
        <Eyebrow tone="muted" size="sm" align="center">
          {hasFilters ? 'No entries match these filters' : 'No entries yet'}
        </Eyebrow>
        <h2 className="font-semibold tracking-[-0.015em] text-3xl md:text-5xl leading-[1.05]">
          {hasFilters ? 'No entries match these filters.' : 'No entries yet.'}
        </h2>
        <p className="max-w-[40ch] text-base text-muted leading-[1.6]">
          {hasFilters
            ? 'Try a different sector, urgency, or source, or clear the filters.'
            : 'The first Library entry will appear here once Christex publishes it.'}
        </p>
        {hasFilters && (
          <div className="flex flex-wrap gap-3 justify-center mt-4">
            <Link
              href="/library"
              className="link-underline text-[11px] uppercase tracking-[0.22em] font-semibold"
            >
              Clear filters
            </Link>
          </div>
        )}
      </Stack>
    </div>
  );
}
