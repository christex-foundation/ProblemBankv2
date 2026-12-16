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
  const showFilterBar = totalEntries >= 4;
  const showUpcoming =
    upcomingReports.length > 0 && (entries.length === 0 || page === pageCount);

  return (
    <div className="relative bg-background text-foreground min-h-dvh flex flex-col">
      <SiteNav active="library" showLibraryLink={false} />

      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">

      {/* ─── Hero ──────────────────────────────────────────────────── */}
      <Section pad="sm" className="max-md:!pt-8 max-md:!pb-12">
        <Container size="wide">
          <div className="grid grid-cols-12 gap-6 md:gap-10">
            <div className="hidden md:block md:col-span-2">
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
                <Lede
                  tone="muted"
                  className="mt-5 md:mt-12 max-w-[60ch] max-md:!text-[16px] max-md:!leading-[1.55]"
                >
                  A library of Sierra Leone&rsquo;s unsolved problems, bringing
                  together community fieldwork, Christex Foundation research,
                  and published reports from public and partner institutions.
                  Upcoming reports are marked below and are not yet available to
                  read.
                </Lede>
              </Reveal>

              {/* Stat strip — full column width, directly under the lede. */}
              <Reveal delay={270} className="mt-7 md:mt-12 grid grid-cols-2 border-t border-foreground/15">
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

          {/* Filter — hidden while the published catalog is small; URL query
             filtering and the empty-state reset stay active for deep links. */}
          {showFilterBar ? (
            <div className="sticky top-[calc(49px+env(safe-area-inset-top,0px))] sm:top-[calc(57px+env(safe-area-inset-top,0px))] max-[359px]:top-[calc(76px+env(safe-area-inset-top,0px))] z-20 mt-12 md:mt-16 bg-background/95 backdrop-blur-sm">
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
          ) : (
            <RuleLine tone="strong" className="mt-2 md:mt-12" />
          )}

          {/* The shelf — kept inside the hero so the cards sit the same
             distance below the rule as the filter sits above it.
             Borders live on each card (not on the grid background) so empty
             cells in the last row stay invisible. */}
          {entries.length > 0 ? (
            <>
              <ul className="mt-2 md:mt-10 grid grid-cols-1">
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
            <div className="mt-6 md:mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-foreground/15 py-5 text-sm text-foreground/65">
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
                  ? 'mt-2 md:mt-4'
                  : pageCount > 1
                    ? 'mt-8 border-t border-foreground/15'
                    : ''
              }
            >
              {upcomingReports.map((report) => (
                <li key={report.id} className="border-b border-foreground/15 last:border-b-0 bg-background">
                  <article className="h-full grid grid-cols-1 md:grid-cols-2 md:grid-rows-[1fr_auto] text-foreground/75 py-7 md:py-0">
                    <div className="flex flex-col pb-5 md:p-10 md:pb-8">
                      <div className="mb-4 md:mb-5 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] leading-tight text-background">
                          Upcoming
                        </span>
                        <span className="md:hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                          {report.source}
                        </span>
                      </div>
                      <h2 className="font-black tracking-[-0.025em] text-[26px] sm:text-3xl md:text-4xl leading-[1.06] md:leading-[1.05] text-foreground/85">
                        {report.title}
                      </h2>
                      <div className="mt-3.5 md:mt-6">
                        <p className="hidden md:block mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                          Summary:
                        </p>
                        <p className="font-serif text-[15px] md:text-[17px] leading-[1.55] text-foreground/70">
                          {report.summary}
                        </p>
                      </div>
                      <div className="mt-5 md:mt-8 flex flex-wrap items-center gap-x-2.5 md:gap-x-3 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.2em] md:tracking-[0.22em]">
                        <span
                          title={report.sector}
                          className="min-w-0 truncate border border-foreground/25 px-2.5 md:px-3 py-1 text-foreground/75"
                        >
                          {report.sector}
                        </span>
                        <span aria-hidden className="text-foreground/20">·</span>
                        <span className={urgencyBadge(report.urgency).tone === 'accent' ? 'text-accent' : 'text-muted'}>
                          {URGENCY_LABELS[report.urgency]}
                        </span>
                        <span className="hidden md:inline ml-auto text-muted">
                          {report.source}
                        </span>
                      </div>
                    </div>
                    <div className="md:col-start-2 md:row-start-1 md:row-span-2 bg-foreground/[0.025] border border-foreground/10 p-5 md:bg-transparent md:border-0 md:border-l md:border-foreground/12 md:p-10 flex flex-col justify-center items-center">
                      <UpcomingPreview reportId={report.id} />
                    </div>
                    <div className="pt-5 md:pt-0 md:px-10 md:pb-10 md:col-start-1 md:row-start-2 flex items-end">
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
      <h1 className="font-black leading-[0.86] md:leading-[0.84] tracking-[-0.045em] text-[clamp(3.25rem,17cqw,10.5rem)] md:text-[clamp(4.5rem,20cqw,13rem)] text-foreground">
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
    <div className="border-l first:border-l-0 border-foreground/15 first:pl-0 pl-5 pr-4 py-4 md:px-6 md:first:pl-6 md:py-8 flex flex-col gap-1.5 md:gap-2">
      <span
        className={`num text-3xl sm:text-4xl md:text-6xl font-semibold tracking-[-0.025em] leading-none ${
          accent ? 'text-accent' : 'text-foreground'
        }`}
      >
        {value}
      </span>
      <span className="text-[10px] uppercase tracking-[0.2em] md:tracking-[0.22em] text-muted">
        {label}
      </span>
    </div>
  );
}

/**
 * Horizontal shelf card. Left (the clickable link): serial + source eyebrow,
 * display title, concise summary, sector/urgency tags, and desktop "Read more"
 * CTA. Hover styling stays strictly on this clickable left half so it never
 * falsely signals clickability on the right figure. Right: interactive/visual
 * preview panel, independent of navigation. Stacks cleanly on mobile.
 */
function ShelfCard({ entry, index }: { entry: LibraryEntry; index: number }) {
  const urgency = urgencyBadge(entry.urgency);
  const preview = problemStatementPreview(entry.problemStatement, 320);
  const originLabel =
    entry.slug === 'gig-economy-feasibility'
      ? 'MoCTI · GoSL'
      : entry.origin === 'community'
        ? 'Community'
        : 'Christex research';
  const bubbles =
    entry.slug === 'community-needs-assessment'
      ? communityNeedsReport.communityProblems
      : null;
  const isGigReport = entry.slug === 'gig-economy-feasibility';

  return (
    <article className="h-full flex flex-col md:flex-row py-7 md:py-0">
      {/* Left column — the sole clickable report link on desktop. */}
      <Link
        href={`/library/${entry.slug}`}
        className="group flex flex-1 md:w-1/2 flex-col pb-5 md:p-10 transition-soft md:hover:bg-foreground/[0.03] active:opacity-80 md:active:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      >
        <div className="mb-4 md:mb-5 flex items-center justify-between gap-3">
          <span className="num text-[10px] uppercase tracking-[0.22em] font-semibold text-muted">
            №&nbsp;{String(index).padStart(2, '0')}
          </span>
          <span
            className={`md:hidden text-[10px] uppercase tracking-[0.18em] font-semibold ${
              entry.origin === 'community' ? 'text-accent' : 'text-muted'
            }`}
          >
            {originLabel}
          </span>
        </div>

        <h2 className="font-black tracking-[-0.025em] text-[26px] sm:text-3xl md:text-4xl leading-[1.06] md:leading-[1.05] group-hover:text-accent transition-soft">
          {entry.title}
        </h2>

        <div className="mt-3.5 md:mt-6">
          <p className="hidden md:block text-[10px] uppercase tracking-[0.22em] font-semibold text-muted mb-3">
            Summary:
          </p>
          <p className="font-serif text-[15px] md:text-[17px] leading-[1.55] text-foreground/75 line-clamp-3 md:line-clamp-2">
            {preview}
          </p>
        </div>

        {/* Footer meta */}
        <div className="mt-5 md:mt-8 flex flex-wrap items-center gap-x-2.5 md:gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.2em] md:tracking-[0.22em] font-semibold">
          <span
            title={entry.sector}
            className="min-w-0 truncate border border-foreground/25 px-2.5 md:px-3 py-1 text-foreground/75 group-hover:border-foreground/60 transition-soft"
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
            className={`hidden md:inline ml-auto ${
              entry.origin === 'community' ? 'text-accent' : 'text-muted'
            }`}
          >
            {originLabel}
          </span>
        </div>

        {/* Desktop Read more — inside the left clickable column. */}
        <span className="hidden md:inline-flex items-center gap-1.5 mt-auto pt-8 text-[11px] uppercase tracking-[0.18em] font-semibold text-accent">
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
        </span>
      </Link>

      {/* Right column — independent preview figure (never inherits card hover). */}
      {bubbles && (
        <div className="md:w-1/2 md:flex-shrink-0 bg-foreground/[0.025] border border-foreground/10 p-4 md:bg-transparent md:border-0 md:border-l md:border-foreground/12 md:p-6 flex flex-col justify-center">
          <CommunityProblemMatrix
            bare
            sizeScale={1.4}
            categories={bubbles.categories}
            series={bubbles.series}
          />
        </div>
      )}
      {isGigReport && (
        <div className="md:w-1/2 md:flex-shrink-0 bg-foreground/[0.025] border border-foreground/10 p-4 md:bg-transparent md:border-0 md:border-l md:border-foreground/12 md:p-10 flex flex-col justify-center">
          <GigShelfPreview />
        </div>
      )}

      {/* Mobile Read more — crisp tap target directly below the preview figure. */}
      <Link
        href={`/library/${entry.slug}`}
        className="group md:hidden mt-4 inline-flex min-h-11 -mb-2 w-fit items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-accent transition-soft active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
      <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#156144]">
        National Digital Capacity Funnel · MoCTI 2025
      </div>
      <div className="mt-3.5 sm:mt-4 space-y-3">
        {steps.map((s) => {
          const isTerracotta = s.tone === 'terracotta';
          const label = s.eyebrow.replace(/^\d+\s*·\s*/, '');
          const barColor = isTerracotta ? 'var(--accent)' : '#156144';
          return (
            <div
              key={s.id}
              className="flex flex-col gap-1.5 sm:grid sm:grid-cols-[172px_1fr_48px] sm:gap-3 sm:items-center"
            >
              <div className="flex items-baseline justify-between gap-2 sm:contents">
                <span className="font-mono text-[10.5px] sm:text-[10px] font-medium sm:font-normal uppercase tracking-[0.12em] text-foreground/75 sm:text-foreground/65 sm:truncate">
                  {label}
                </span>
                <span
                  className="font-mono text-xs sm:text-[11px] font-bold tabular-nums sm:order-3 sm:text-right"
                  style={{ color: barColor }}
                >
                  {s.display}
                </span>
              </div>
              <div className="h-1.5 sm:h-2.5 w-full bg-foreground/[0.08] sm:order-2">
                <div
                  className="h-full"
                  style={{
                    width: `${s.pct}%`,
                    backgroundColor: barColor,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 sm:mt-5 pt-3 border-t border-foreground/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-muted tabular-nums">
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
