import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
import { Container, Section } from '@/design/primitives';
import { Reveal, ScrollWordReveal, type ScrollWordSegment } from '@/design/motion';
import { Eyebrow, Lede } from '@/design/typography';
import { IdHeadlineLedger } from '@/components/reports/digital-identity/IdHeadlineLedger';
import { CoveragePyramidExplorer } from '@/components/reports/digital-identity/CoveragePyramidExplorer';
import { LegalGapMatrix } from '@/components/reports/digital-identity/LegalGapMatrix';
import { InstitutionExplorer } from '@/components/reports/digital-identity/InstitutionExplorer';
import { CitizenJourneyTracker } from '@/components/reports/digital-identity/CitizenJourneyTracker';
import { SystemsInteroperabilityLedger } from '@/components/reports/digital-identity/SystemsInteroperabilityLedger';
import { SectorUseCaseTabs } from '@/components/reports/digital-identity/SectorUseCaseTabs';
import { IdRoadmapExplorer } from '@/components/reports/digital-identity/IdRoadmapExplorer';
import { digitalIdentityReport as report } from '@/data/reports/digital-identity';
import { buildPageMetadata, REPORT_OG_IMAGES } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: report.title,
  socialTitle: `${report.title} · Problem Bank`,
  description: report.lede,
  path: `/library/${report.slug}`,
  type: 'article',
  publishedTime: '2025-10-01',
  section: 'Infrastructure',
  image: REPORT_OG_IMAGES['digital-identity'],
});

/**
 * Field Dossier palette:
 * - Olive ink (#2F3A2C) as the primary annotation and structure colour
 * - Survey orange (#D4662A) for deficits, duplicates & exclusion signals
 * - Topographic blue (#6C7F8A) for partial safeguards & fee signals
 * - Field green (#5E7A57) strictly for verified safeguards & live API links
 */
const idTheme = {
  '--accent': '#2F3A2C',
  '--rule': 'rgba(47, 58, 44, 0.35)',
  '--brass': '#6C7F8A',
  '--sage': '#5E7A57',
  '--id-brass': '#6C7F8A',
  '--id-signal': '#D4662A',
  '--id-verified': '#5E7A57',
  '--id-topo': '#6C7F8A',
} as CSSProperties;

const VERDICT_PARA_1: ScrollWordSegment[] = [
  'Under the Medium-Term National Development Plan (2024–2030), Sierra Leone targets ',
  { text: '100 percent national ID enrollment', strong: true },
  '. Two mass registration campaigns and a validation drive pushed citizen National Identification Numbers to ',
  { text: '6.42 million (73% of the population)', strong: true },
  '.',
];

const VERDICT_PARA_2: ScrollWordSegment[] = [
  'Yet registration on paper has not become usable identity. After all pre-2023 cards were invalidated, ',
  { text: 'only 455,591 citizens (5%) hold a valid National ID card', strong: true },
  ', more than ',
  { text: '527,000 duplicate records', strong: true },
  ' sit in manual adjudication, and core public registries remain disconnected.',
];

const VERDICT_PARA_3: ScrollWordSegment[] = [
  'With only ',
  { text: '25 percent of mobile phones nationwide being smartphones', strong: true },
  ', Sierra Leone does not need a smartphone-only digital ID tomorrow. It needs ',
  { text: 'enforceable data protection, affordable card access, clean deduplicated records, and real-world public verification', strong: true },
  ' moving together.',
];

export default function DigitalIdentityReportPage() {
  return (
    <div
      className="id4d-report relative min-h-dvh flex flex-col bg-background text-foreground"
      style={idTheme}
    >
      <SiteNav active="library" />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <article>
          {/* ═══════════════════════════════════════════════════════════
              SECTION 01 — HERO, CORE TENSION & OPENING VERDICT
              PDF p. 1, pp. 2–5, pp. 9–15, p. 33, Annex 3 (p. 79)
              ═══════════════════════════════════════════════════════════ */}
          <Section pad="sm" className="dossier-field relative overflow-hidden !pt-[2vh] md:!pt-[3vh] !pb-6 md:!pb-10">
            {/* Field-survey contour / grid underlay */}
            <svg
              aria-hidden="true"
              viewBox="0 0 900 420"
              className="pointer-events-none select-none absolute left-1/2 top-2 -translate-x-1/2 w-[920px] max-w-none opacity-[0.2] text-[var(--id-topo)]"
              fill="none"
            >
              <g stroke="currentColor" strokeWidth="1">
                <path d="M-20 90 C 120 40, 260 150, 420 90 S 700 20, 940 110" />
                <path d="M-20 150 C 120 100, 260 210, 420 150 S 700 80, 940 170" />
                <path d="M-20 210 C 120 160, 260 270, 420 210 S 700 140, 940 230" />
                <path d="M-20 270 C 120 220, 260 330, 420 270 S 700 200, 940 290" />
                <path d="M-20 330 C 120 280, 260 390, 420 330 S 700 260, 940 350" />
              </g>
              <g stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.45">
                <line x1="0" y1="0" x2="900" y2="0" />
                <line x1="0" y1="70" x2="900" y2="70" />
                <line x1="0" y1="140" x2="900" y2="140" />
                <line x1="0" y1="210" x2="900" y2="210" />
                <line x1="0" y1="280" x2="900" y2="280" />
                <line x1="0" y1="350" x2="900" y2="350" />
                <line x1="100" y1="0" x2="100" y2="420" />
                <line x1="250" y1="0" x2="250" y2="420" />
                <line x1="400" y1="0" x2="400" y2="420" />
                <line x1="550" y1="0" x2="550" y2="420" />
                <line x1="700" y1="0" x2="700" y2="420" />
                <line x1="850" y1="0" x2="850" y2="420" />
              </g>
            </svg>

            <Container size="wide" className="relative">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.14em] text-muted">
                <Link
                  href="/library"
                  className="link-underline hover:text-foreground transition-soft"
                >
                  ← Back to the Library
                </Link>
                <span className="dossier-case-no">
                  CASE FILE 03 / ID4D / WORLD BANK / OCT 2025
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end">
                <div>
                  <Reveal delay={40}>
                    <p className="dossier-case-no text-[var(--id-signal)]">
                      {report.eyebrow}
                    </p>
                  </Reveal>

                  <Reveal delay={100}>
                    <h1 className="mt-4 font-bold tracking-[-0.03em] leading-[0.88] text-[clamp(2.8rem,9vw,6.8rem)] text-foreground">
                      SIERRA LEONE
                      <br />
                      <span className="dossier-stamp mt-2">
                        <span className="dossier-stamp-inner">ID4D DIAGNOSTIC</span>
                      </span>
                    </h1>
                  </Reveal>

                  <Reveal delay={180}>
                    <Lede tone="muted" align="left" className="mt-6 sm:mt-8 max-w-[44rem] !font-sans !text-[1.05rem] md:!text-[1.2rem] !leading-[1.75]">
                      {report.lede}
                    </Lede>
                  </Reveal>
                </div>

                <Reveal delay={220}>
                  <div className="dossier-sheet p-5 md:p-6">
                    <div className="dossier-case-no">Field note / cover summary</div>
                    <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
                      <div><dt className="dossier-case-no">Population</dt><dd className="mt-1 text-lg font-semibold tabular-nums">8.79M</dd></div>
                      <div><dt className="dossier-case-no">NIN records</dt><dd className="mt-1 text-lg font-semibold tabular-nums">6.42M</dd></div>
                      <div><dt className="dossier-case-no">Valid cards</dt><dd className="mt-1 text-lg font-semibold tabular-nums text-[var(--id-signal)]">5%</dd></div>
                      <div><dt className="dossier-case-no">Duplicates</dt><dd className="mt-1 text-lg font-semibold tabular-nums text-[var(--id-signal)]">527,061</dd></div>
                    </dl>
                    <p className="mt-4 text-[13px] leading-relaxed text-muted border-t border-foreground/15 pt-4">
                      A dossier view of registration, legal gaps, systems, and the route from enrolment to usable identity.
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* 4 Stamped Registry Specimen Meters */}
              <IdHeadlineLedger items={report.headline} />

              <Reveal delay={300}>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  79-page diagnostic · Consultations Sep 2024–Apr 2025 · 23 legal indicators · 41 recommendations
                </p>
              </Reveal>
            </Container>
          </Section>

          {/* Opening Verdict Prose */}
          <Section pad="sm" className="!py-8 md:!py-12">
            <Container size="wide">
              <div className="space-y-6 sm:space-y-8 md:space-y-12">
                <ScrollWordReveal
                  segments={VERDICT_PARA_1}
                  className="max-w-[40rem] font-sans text-xl sm:text-2xl md:text-[2rem] text-foreground/82 leading-[1.58]"
                />
                <ScrollWordReveal
                  segments={VERDICT_PARA_2}
                  className="md:ml-auto max-w-[42rem] md:text-right font-sans text-xl sm:text-2xl md:text-[2rem] text-foreground/82 leading-[1.58]"
                />
                <ScrollWordReveal
                  segments={VERDICT_PARA_3}
                  className="max-w-[40rem] font-sans text-xl sm:text-2xl md:text-[2rem] text-foreground/82 leading-[1.58]"
                />
              </div>
            </Container>
          </Section>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 02 — COUNTRY BASELINE, COVERAGE REALITY & HISTORY
              PDF §1.1–1.3 (pp. 9–16), Box 1–3, §3 ¶49 (p. 33), Annex 3 (p. 79)
              ═══════════════════════════════════════════════════════════ */}
          <Section pad="sm" className="border-t-2 border-foreground/35 !py-10 md:!py-14">
            <Container size="wide">
              <div className="max-w-3xl">
                <div className="dossier-case-no">
                  Section 02 · Coverage Reality &amp; National Baseline
                </div>
                <h2 className="mt-2.5 font-bold tracking-[-0.02em] leading-[0.96] text-3xl sm:text-4xl md:text-5xl uppercase">
                  From 8.8 million people to 455,591 valid ID cards.
                </h2>
                <p className="mt-4 font-sans text-[16px] md:text-[18px] text-foreground/78 leading-[1.72]">
                  NCRA’s 2024 administrative ledger holds 6.95 million records across Sierra Leone’s 16 districts and 190 chiefdoms. Stripping out 527,061 duplicates and non-citizens leaves 6.42 million citizen NINs — yet 93% of those NIN holders do not own a valid physical ID card.
                </p>
              </div>

              {/* Structural Context Micro-Strip */}
              <div className="mt-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-5 gap-y-5 border-t border-foreground/15 pt-6">
                {report.context.structuralIndicators.map((ind) => (
                  <div key={ind.label}>
                    <div className="num font-black text-2xl sm:text-[26px] tracking-[-0.03em] text-foreground">
                      {ind.stat}
                    </div>
                    <div className="mt-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-accent">
                      {ind.label}
                    </div>
                    <p className="mt-1 font-sans text-[12px] leading-snug text-foreground/70">
                      {ind.note}
                    </p>
                  </div>
                ))}
              </div>

              {/* Interactive Annex 3 Cascade, Age/Gender Split & 3 Methodologies */}
              <div className="mt-8">
                <CoveragePyramidExplorer
                  population2023={report.context.population2023}
                  citizenNins={report.context.citizenNins}
                  totalRecords={report.context.totalRecords}
                  duplicates={report.context.duplicates}
                  nidCards={report.context.nidCards}
                  ecowasCards={report.context.ecowasCards}
                  ageBrackets={report.context.ageBrackets}
                  methodologies={report.context.methodologies}
                  genderNote={report.context.genderNote}
                />
              </div>

              {/* Historical Evolution Timeline (Box 1 & Box 2, pp. 11–14) */}
              <div className="mt-12 border-t border-foreground/15 pt-8">
                <div className="max-w-3xl">
                  <div className="dossier-case-no">
                    24-Year Trajectory · Boxes 1 &amp; 2 (pp. 11–14)
                  </div>
                  <h3 className="mt-2 font-black tracking-[-0.025em] leading-[1.1] text-2xl sm:text-3xl text-foreground">
                    How Sierra Leone’s identity stack evolved from 2001 to 2025.
                  </h3>
                </div>

                <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-6">
                  {report.context.timeline.map((m) => (
                    <li
                      key={m.year}
                      className="border-t-2 border-accent/35 pt-3.5"
                    >
                      <div className="font-mono text-[11px] font-bold tabular-nums text-accent">
                        {m.year}
                      </div>
                      <div className="mt-1 font-bold text-[15px] text-foreground leading-snug">
                        {m.title}
                      </div>
                      <p className="mt-1.5 font-sans text-[13px] leading-[1.6] text-foreground/75">
                        {m.detail}
                      </p>
                    </li>
                  ))}
                </ol>

                {/* Collapsible 10 ID4D Principles (Box 3, p. 16) */}
                <div className="mt-8 border-y border-foreground/15">
                  <details className="group py-4">
                    <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/80 hover:text-accent transition-soft">
                      <span>Benchmark Reference · The 10 Global Principles on Identification (Box 3)</span>
                      <span
                        aria-hidden="true"
                        className="text-muted group-open:rotate-45 transition-transform text-base leading-none"
                      >
                        +
                      </span>
                    </summary>
                    <ol className="mt-4 pt-4 border-t border-foreground/10 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
                      {report.context.id4dPrinciples.map((p, idx) => (
                        <li
                          key={p}
                          className="grid grid-cols-[26px_1fr] gap-2 items-baseline font-sans text-[14px] leading-[1.5] text-foreground/80"
                        >
                          <span className="font-mono text-[10px] font-bold tabular-nums text-accent">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ol>
                  </details>
                </div>
              </div>
            </Container>
          </Section>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 03 — THE LEGAL GAP AUDIT
              PDF §2.1 (pp. 17–27), Box 4, Tables 1–5, Annex 2 (pp. 75–78)
              ═══════════════════════════════════════════════════════════ */}
          <Section pad="sm" className="border-t-2 border-foreground/35 !py-10 md:!py-14">
            <Container size="wide">
              <div className="max-w-3xl">
                <div className="dossier-case-no text-[var(--id-signal)]">
                  Section 03 · Legal &amp; Regulatory Gap Audit
                </div>
                <h2 className="mt-2.5 font-bold tracking-[-0.02em] leading-[0.96] text-3xl sm:text-4xl md:text-5xl uppercase">
                  Only 3 of 23 global safeguards exist in the 2016 Act — and 14 have no amendment proposed.
                </h2>
                <p className="mt-4 font-sans text-[16px] md:text-[18px] text-foreground/78 leading-[1.72]">
                  The 2016 National Civil Registration Act gave NCRA a legal mandate, but omitted core data protection, consent, authentication, fee-waiver, and private-sector rules. Even if every draft amendment passes, 13 indicators have no amendment proposed and independent oversight remains absent.
                </p>
              </div>

              {/* Interactive 23-Indicator Legal Gap Matrix */}
              <div className="mt-7">
                <LegalGapMatrix indicators={report.legal.indicators} />
              </div>

              {/* Three Pending Draft Regulations (Tables 1, 2, 4 — as of June 2025) */}
              <div className="mt-12">
                <div className="max-w-3xl">
                  <div className="dossier-case-no">
                    Pending Regulations (As of June 2025 · Tables 1, 2 &amp; 4)
                  </div>
                  <h3 className="mt-2 font-black tracking-[-0.025em] leading-[1.1] text-2xl sm:text-3xl text-foreground">
                    Three draft regulations close operational gaps — if adopted.
                  </h3>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 border-t border-foreground/15 pt-6">
                  {report.legal.draftRegulations.map((reg, idx) => (
                    <div
                      key={reg.id}
                      className={
                        idx > 0
                          ? 'border-t lg:border-t-0 lg:border-l border-foreground/12 pt-6 lg:pt-0 lg:pl-7 flex flex-col justify-between'
                          : 'flex flex-col justify-between'
                      }
                    >
                      <div>
                        <div className="dossier-case-no text-[9px] text-[var(--id-brass)]">
                          0{idx + 1} · {reg.status}
                        </div>
                        <h4 className="mt-1.5 font-bold text-lg text-foreground leading-snug">
                          {reg.name}
                        </h4>
                        <p className="mt-2 font-sans text-[14px] leading-[1.6] text-foreground/78">
                          {reg.summary}
                        </p>

                        <ul className="mt-4 space-y-2.5 border-t border-foreground/10 pt-3.5">
                          {reg.highlights.map((h) => (
                            <li key={h.articles} className="text-[13.5px] leading-snug">
                              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-accent mr-1.5">
                                {h.articles}:
                              </span>
                              <span className="font-sans text-foreground/80">{h.detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="mt-4 pt-3 border-t border-foreground/10 font-sans text-[13px] leading-[1.5] text-[#D4662A]">
                        <strong className="font-mono text-[9px] uppercase tracking-[0.15em] mr-1.5">
                          Limit:
                        </strong>
                        {reg.limit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Three Missing Digital-Economy Pillars + International Conventions */}
              <div className="mt-10 border-t border-foreground/15 pt-7 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8">
                  <div className="dossier-case-no text-[var(--id-signal)]">
                    Missing Digital-Economy Pillars (pp. 18 &amp; 26–27)
                  </div>
                  <ol className="mt-4 divide-y divide-foreground/12 border-t border-foreground/12">
                    {report.legal.missingPillars.map((mp) => (
                      <li key={mp.title} className="py-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-bold text-[15.5px] text-foreground">
                            {mp.title}
                          </span>
                          <span className="dossier-case-no text-[9px] text-[var(--id-signal)]">
                            {mp.status}
                          </span>
                        </div>
                        <p className="mt-1.5 font-sans text-[14px] leading-[1.6] text-foreground/78">
                          {mp.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="lg:col-span-4 lg:border-l lg:border-foreground/12 lg:pl-7">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-muted">
                    International Conventions (p. 18)
                  </div>
                  <div className="mt-4">
                    <div className="dossier-case-no text-[9px] text-[var(--id-verified)]">
                      Party To
                    </div>
                    <ul className="mt-2 space-y-1.5 font-sans text-[13.5px] text-foreground/78">
                      {report.legal.conventions.ratified.map((c) => (
                        <li key={c}>· {c}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5 pt-4 border-t border-foreground/12">
                    <div className="dossier-case-no text-[9px] text-[var(--id-signal)]">
                      Not Party To
                    </div>
                    <ul className="mt-2 space-y-1.5 font-sans text-[13.5px] text-foreground/78">
                      {report.legal.conventions.notRatified.map((c) => (
                        <li key={c}>· {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Collapsible Table 5: 18 Related Laws */}
              <div className="mt-8 border-y border-foreground/15">
                <details className="group py-4">
                  <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/80 hover:text-accent transition-soft">
                    <span>Laws Bearing on Sierra Leone’s ID Ecosystem ({report.legal.relatedLaws.length} Statutes · Table 5)</span>
                    <span
                      aria-hidden="true"
                      className="text-muted group-open:rotate-45 transition-transform text-base leading-none"
                    >
                      +
                    </span>
                  </summary>
                  <ol className="mt-4 pt-4 border-t border-foreground/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                    {report.legal.relatedLaws.map((law, i) => (
                      <li
                        key={law}
                        className="grid grid-cols-[24px_1fr] gap-2 items-baseline font-sans text-[13px] leading-[1.5] text-foreground/78"
                      >
                        <span className="font-mono text-[10px] tabular-nums text-muted">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{law}</span>
                      </li>
                    ))}
                  </ol>
                </details>
              </div>
            </Container>
          </Section>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 04 — POLICY STACK & INSTITUTIONAL FRAGMENTATION
              PDF §2.2 (pp. 27–32), Table 6 (pp. 30–31), Table 7 (p. 52)
              ═══════════════════════════════════════════════════════════ */}
          <Section pad="sm" className="border-t-2 border-foreground/35 !py-10 md:!py-14">
            <Container size="wide">
              <div className="max-w-3xl">
                <div className="dossier-case-no">
                  Section 04 · Policy &amp; Institutional Landscape
                </div>
                <h2 className="mt-2.5 font-bold tracking-[-0.02em] leading-[0.96] text-3xl sm:text-4xl md:text-5xl uppercase">
                  Twenty-five institutions touch identity, with no national CIO or binding sharing rule.
                </h2>
                <p className="mt-4 font-sans text-[16px] md:text-[18px] text-foreground/78 leading-[1.72]">
                  No law explicitly mandates an agency for digital ID — “multipurpose” is left undefined in the 2016 Act. Without a national Chief Information Officer or active donor coordination, ministries and partners continue funding disconnected ID silos even as MoCTI advances the Government Enterprise Architecture and May 2024 Data Exchange Layer MOU.
                </p>
              </div>

              <div className="mt-8">
                <InstitutionExplorer
                  institutions={report.institutions.list}
                  mousEstablished={report.institutions.mousEstablished}
                  mousPending={report.institutions.mousPending}
                />
              </div>
            </Container>
          </Section>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 05 — CIVIL REGISTRATION & CITIZEN USER JOURNEYS
              PDF §3.1 (pp. 34–39), §3.2 (pp. 43–46), Figures 2 & 3
              ═══════════════════════════════════════════════════════════ */}
          <Section pad="sm" className="border-t-2 border-foreground/35 !py-10 md:!py-14">
            <Container size="wide">
              <div className="max-w-3xl">
                <div className="dossier-case-no">
                  Section 05 · Civil Registration &amp; Citizen Friction
                </div>
                <h2 className="mt-2.5 font-bold tracking-[-0.02em] leading-[0.96] text-3xl sm:text-4xl md:text-5xl uppercase">
                  Paper ledgers, unlinked clinics, and a seven-step trek for a single card.
                </h2>
                <p className="mt-4 font-sans text-[16px] md:text-[18px] text-foreground/78 leading-[1.72]">
                  NCRA’s open-source I-CRVS is slated to launch in Q4 2025, yet 90% of historical records dating to the late 1800s sit on vulnerable paper shelves. Because only the NCRA Director General can sign name changes, 3-week to 2-month queues push citizens to simply re-register — compounding the duplicate backlog.
                </p>
              </div>

              {/* 4 CRVS Bottleneck Metrics */}
              <div className="mt-7 border-y border-foreground/15 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
                {report.journeys.crvsStats.map((s) => (
                  <div key={s.label}>
                    <div className="num font-black text-3xl tracking-[-0.035em] text-[#D4662A]">
                      {s.stat}
                    </div>
                    <div className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">
                      {s.label}
                    </div>
                    <p className="mt-1.5 font-sans text-[13px] leading-[1.55] text-foreground/75">
                      {s.note}
                    </p>
                  </div>
                ))}
              </div>

              {/* Interactive Dual Citizen Journeys (Figures 2 & 3) */}
              <div className="mt-8">
                <CitizenJourneyTracker
                  birthJourney={report.journeys.birthJourney}
                  nidJourney={report.journeys.nidJourney}
                />
              </div>
            </Container>
          </Section>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 06 — BACKEND ARCHITECTURE, MOSIP READINESS & SECURITY
              PDF §3.2 (pp. 39–43), Box 5 (pp. 41–43), §3.4 (pp. 51–53)
              ═══════════════════════════════════════════════════════════ */}
          <Section pad="sm" className="border-t-2 border-foreground/35 !py-10 md:!py-14">
            <Container size="wide">
              <div className="max-w-3xl">
                <div className="dossier-case-no">
                  Section 06 · Technical Backbone &amp; MOSIP Readiness
                </div>
                <h2 className="mt-2.5 font-bold tracking-[-0.02em] leading-[0.96] text-3xl sm:text-4xl md:text-5xl uppercase">
                  A Tier 3 data center and a successful MOSIP pilot — paired with single-site risk.
                </h2>
                <p className="mt-4 font-sans text-[16px] md:text-[18px] text-foreground/78 leading-[1.72]">
                  Sierra Leone’s identity backend is natively digital, but the card carries no chip, no QR code, and no mobile digital credential. Exiting proprietary vendor Smartmatic in 2022 opened the door to open-source MOSIP — provided critical migration, disaster-recovery, and PKI foundations are built first.
                </p>
              </div>

              {/* Strengths vs Vulnerabilities Scorecard */}
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 border-y border-foreground/20 py-7">
                <div>
                  <div className="dossier-case-no text-[var(--id-verified)]">
                    Core Technical Strengths
                  </div>
                  <ol className="mt-4 divide-y divide-foreground/12">
                    {report.architecture.strengths.map((item) => (
                      <li key={item.title} className="py-3.5 first:pt-0">
                        <div className="font-bold text-[15px] text-foreground">
                          {item.title}
                        </div>
                        <p className="mt-1 font-sans text-[14px] leading-[1.6] text-foreground/78">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="border-t lg:border-t-0 lg:border-l border-foreground/15 pt-6 lg:pt-0 lg:pl-10">
                  <div className="dossier-case-no text-[var(--id-signal)]">
                    Critical Security &amp; Operational Vulnerabilities
                  </div>
                  <ol className="mt-4 divide-y divide-foreground/12">
                    {report.architecture.vulnerabilities.map((item) => (
                      <li key={item.title} className="py-3.5 first:pt-0">
                        <div className="font-bold text-[15px] text-foreground">
                          {item.title}
                        </div>
                        <p className="mt-1 font-sans text-[14px] leading-[1.6] text-foreground/78">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* 8 MOSIP Readiness Pillars (Box 5, pp. 41–43) */}
              <div className="mt-10">
                <div className="max-w-3xl">
                  <div className="dossier-case-no">
                    Open-Source Digital ID Blueprint · Box 5 (pp. 41–43)
                  </div>
                  <h3 className="mt-2 font-black tracking-[-0.025em] leading-[1.1] text-2xl sm:text-3xl text-foreground">
                    Eight technical readiness pillars before scaling MOSIP nationwide.
                  </h3>
                </div>

                <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-6">
                  {report.architecture.mosipPillars.map((p) => (
                    <li key={p.num} className="border-t border-foreground/18 pt-3.5">
                      <div className="font-mono text-[10px] font-bold tabular-nums text-accent">
                        PILLAR {p.num}
                      </div>
                      <div className="mt-1 font-bold text-[15px] text-foreground leading-snug">
                        {p.title}
                      </div>
                      <p className="mt-1.5 font-sans text-[13px] leading-[1.6] text-foreground/75">
                        {p.summary}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Container>
          </Section>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 07 — TEN PUBLIC IDENTITY SYSTEMS
              PDF §3.3 (pp. 46–51), Box 6 (pp. 47–48)
              ═══════════════════════════════════════════════════════════ */}
          <Section pad="sm" className="border-t-2 border-foreground/35 !py-10 md:!py-14">
            <Container size="wide">
              <div className="max-w-3xl">
                <div className="dossier-case-no">
                  Section 07 · Sectoral Systems Audit (§3.3)
                </div>
                <h2 className="mt-2.5 font-bold tracking-[-0.02em] leading-[0.96] text-3xl sm:text-4xl md:text-5xl uppercase">
                  Ten public identity systems: only two verify citizens live via NCRA’s API.
                </h2>
                <p className="mt-4 font-sans text-[16px] md:text-[18px] text-foreground/78 leading-[1.72]">
                  Driver’s licensing (SLRSA) and tax administration (ITAS) prove real-time NIN checks work in Sierra Leone today. Meanwhile, government payroll (IFMIS), social transfers (SPRINT), health (DHIS2), child protection (PRIMERO), labour cards, and passports remain manual or siloed — with outsourced passport systems carrying acute citizen data-ownership risks.
                </p>
              </div>

              <div className="mt-8">
                <SystemsInteroperabilityLedger systems={report.publicSystems} />
              </div>
            </Container>
          </Section>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 08 — FEES, PPP CONCESSION & STRUCTURAL EXCLUSION
              PDF §1.2 (pp. 13–14), §3.5 (pp. 53–55), §5.2 (pp. 69–70)
              ═══════════════════════════════════════════════════════════ */}
          <Section pad="sm" className="border-t-2 border-foreground/35 !py-10 md:!py-14">
            <Container size="wide">
              <div className="max-w-3xl">
                <div className="dossier-case-no text-[var(--id-signal)]">
                  Section 08 · Inclusion, Fees &amp; Structural Barriers
                </div>
                <h2 className="mt-2.5 font-bold tracking-[-0.02em] leading-[0.96] text-3xl sm:text-4xl md:text-5xl uppercase">
                  Why 145 nLe, district travel, and a 15-year printing concession lock out the poor.
                </h2>
                <p className="mt-4 font-sans text-[16px] md:text-[18px] text-foreground/78 leading-[1.72]">
                  Global ID4D good practice discourages full cost recovery from citizen ID fees. In Sierra Leone, a 2023 15-year PPP printing concession (30–70 profit split) passes printing capital costs directly to applicants at 0.75% of GNI per capita — before counting travel, overnight stays, or lost daily wages.
                </p>
              </div>

              {/* Complete Official Fee Schedule (pp. 14 & 54–55) */}
              <div className="mt-8 border-y border-foreground/20">
                <div className="hidden md:grid md:grid-cols-[1fr_130px_90px_1fr] gap-4 py-3 border-b border-foreground/18 font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-muted">
                  <span>Service / Credential</span>
                  <span className="text-right">Official Fee</span>
                  <span className="text-right">USD Eq.</span>
                  <span>Context &amp; Pricing Driver</span>
                </div>
                <ol className="divide-y divide-foreground/12">
                  {report.exclusion.fees.map((f) => {
                    const feeColor =
                      f.barrier === 'high'
                        ? 'text-[#D4662A]'
                        : f.barrier === 'moderate'
                          ? 'text-[#5F6F7A]'
                          : 'text-[#5E7A57]';
                    return (
                      <li
                        key={f.service}
                        className="py-3.5 grid grid-cols-1 md:grid-cols-[1fr_130px_90px_1fr] gap-1.5 md:gap-4 items-baseline"
                      >
                        <div className="font-semibold text-[14.5px] text-foreground">
                          {f.service}
                        </div>
                        <div className="flex items-baseline gap-2 md:justify-end font-mono tabular-nums">
                          <span className={`text-[13px] font-bold ${feeColor}`}>
                            {f.localFee}
                          </span>
                          <span className="md:hidden text-[11px] text-muted">
                            ({f.usdApprox})
                          </span>
                        </div>
                        <div className="hidden md:block font-mono text-[12px] tabular-nums text-right text-muted">
                          {f.usdApprox}
                        </div>
                        <p className="font-sans text-[13px] leading-[1.5] text-foreground/75">
                          {f.note}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Five Compounding Exclusion Barriers */}
              <ol className="mt-10 divide-y divide-foreground/14 border-t border-foreground/18">
                {report.exclusion.barriers.map((b) => (
                  <li
                    key={b.num}
                    className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-10 items-baseline"
                  >
                    <div className="lg:col-span-4">
                      <div className="dossier-case-no text-[10px] text-[var(--id-signal)]">
                        Barrier {b.num} · {b.stat}
                      </div>
                      <h3 className="mt-1 font-black tracking-[-0.02em] text-xl text-foreground leading-snug">
                        {b.title}
                      </h3>
                    </div>
                    <p className="lg:col-span-8 font-sans text-[15px] leading-[1.7] text-foreground/80">
                      {b.body}
                    </p>
                  </li>
                ))}
              </ol>
            </Container>
          </Section>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 09 — PRIORITY USE CASES: SOCIAL PROTECTION, AG & DFS
              PDF §4.1–4.3 (pp. 56–64), Table 8 (p. 57)
              ═══════════════════════════════════════════════════════════ */}
          <Section pad="sm" className="border-t-2 border-foreground/35 !py-10 md:!py-14">
            <Container size="wide">
              <div className="max-w-3xl">
                <div className="dossier-case-no">
                  Section 09 · Real-World Demand &amp; The Utility Trap
                </div>
                <h2 className="mt-2.5 font-bold tracking-[-0.02em] leading-[0.96] text-3xl sm:text-4xl md:text-5xl uppercase">
                  Citizens will not pay for an ID until everyday services actually accept it.
                </h2>
                <p className="mt-4 font-sans text-[16px] md:text-[18px] text-foreground/78 leading-[1.72]">
                  Rural citizens rarely open commercial bank accounts, while the programmes they rely on most — social safety nets and farm input subsidies — do not yet verify NINs cleanly. Connecting these three sectors turns identity from a bureaucratic hurdle into practical value.
                </p>
              </div>

              <div className="mt-8">
                <SectorUseCaseTabs sectors={report.sectors} />
              </div>
            </Container>
          </Section>

          {/* ═══════════════════════════════════════════════════════════
              SECTION 10 — ACTIONABLE ROADMAP (41 RECS) & APPENDIX
              PDF §5 (pp. 64–72), Table 9 (pp. 65–68), Acronyms p. 6, Refs p. 73
              ═══════════════════════════════════════════════════════════ */}
          <Section pad="sm" className="border-t border-foreground/15 !pt-10 md:!pt-14 !pb-12 md:!pb-16">
            <Container size="wide">
              <div className="max-w-3xl">
                <div className="dossier-case-no">
                  Section 10 · National Action Plan (Table 9 &amp; §5.1–5.4)
                </div>
                <h2 className="mt-2.5 font-bold tracking-[-0.02em] leading-[0.96] text-3xl sm:text-4xl md:text-5xl uppercase">
                  Four goals, eleven improvement areas, and forty-one concrete recommendations.
                </h2>
                <p className="mt-4 font-sans text-[16px] md:text-[18px] text-foreground/78 leading-[1.72]">
                  Filter the complete diagnostic roadmap by strategic goal, priority level, or implementation horizon to isolate immediate legislative, pricing, technical, and interoperability actions.
                </p>
              </div>

              <div className="mt-8">
                <IdRoadmapExplorer
                  goals={report.roadmap.goals}
                  recommendations={report.roadmap.recommendations}
                  sourceNote={report.roadmap.sourceNote}
                />
              </div>

              {/* Closing Decision-Rule Banner (p. 69 ¶138 & p. 5) */}
              <Reveal>
                <div className="mt-12 bg-accent text-background rounded-lg p-7 md:p-11">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-background/85">
                    Strategic Verdict · §5.2 (p. 69)
                  </p>
                  <p className="mt-4 font-sans text-xl md:text-2xl leading-[1.6] max-w-[64ch]">
                    With only 25% of mobile phones nationwide being smartphones, rushing a smartphone-only digital ID credential will leave most Sierra Leoneans behind.{' '}
                    <strong className="font-semibold text-background">
                      Transitioning to a legally protected, affordable, deduplicated, and interoperable identity backbone capable of supporting digital ID
                    </strong>{' '}
                    matters far more right now than launching a digital credential alone.
                  </p>
                </div>
              </Reveal>

              {/* Collapsible Reference Appendix */}
              <div className="mt-10 md:mt-12 border-y border-foreground/15 divide-y divide-foreground/12">
                <details className="group py-5">
                  <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/75 hover:text-accent transition-soft">
                    <span>Acronyms &amp; Abbreviations ({report.acronyms.length} terms)</span>
                    <span
                      aria-hidden="true"
                      className="text-muted group-open:rotate-45 transition-transform text-base leading-none"
                    >
                      +
                    </span>
                  </summary>
                  <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5 border-t border-foreground/10 pt-5">
                    {report.acronyms.map(([abbr, full]) => (
                      <div
                        key={abbr}
                        className="grid grid-cols-[minmax(74px,auto)_1fr] gap-2.5 items-baseline"
                      >
                        <dt className="font-mono text-[11px] font-bold text-accent">{abbr}</dt>
                        <dd className="font-sans text-[13px] leading-[1.5] text-foreground/75">
                          {full}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </details>

                <details className="group py-5">
                  <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/75 hover:text-accent transition-soft">
                    <span>References &amp; Bibliography ({report.references.length} sources)</span>
                    <span
                      aria-hidden="true"
                      className="text-muted group-open:rotate-45 transition-transform text-base leading-none"
                    >
                      +
                    </span>
                  </summary>
                  <ol className="mt-6 space-y-2.5 border-t border-foreground/10 pt-5">
                    {report.references.map((ref, idx) => (
                      <li
                        key={ref}
                        className="grid grid-cols-[30px_1fr] gap-2 items-baseline"
                      >
                        <span className="font-mono text-[10px] tabular-nums text-muted">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-sans text-[13px] leading-[1.6] text-foreground/75">
                          {ref}
                        </span>
                      </li>
                    ))}
                  </ol>
                </details>
              </div>

              {/* Source & Attribution Colophon */}
              <Reveal>
                <div className="mt-10 md:mt-12 grid gap-8 pt-2 md:grid-cols-2 md:gap-16 md:pt-4">
                  <div className="flex flex-col">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                      Source &amp; Attribution
                    </p>
                    <p className="mt-4 max-w-[54ch] font-sans text-[15px] md:text-[16px] text-foreground/75 leading-[1.7]">
                      Data, tables, and recommendations are drawn from the 79-page{' '}
                      <strong className="font-semibold text-foreground">
                        Sierra Leone ID4D Diagnostic (October 2025)
                      </strong>{' '}
                      authored by {report.colophon.authors} in technical collaboration with{' '}
                      {report.colophon.counterparts}.
                    </p>
                    <p className="mt-3 max-w-[54ch] font-serif text-[14.5px] text-foreground/65 leading-[1.58]">
                      {report.colophon.timeline}. {report.colophon.disclaimer}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                        Problem Bank Edition
                      </p>
                      <p className="mt-4 font-sans text-[15px] md:text-[16px] text-foreground/75 leading-[1.7]">
                        Structured and verified for civic technologists, researchers, and policymakers as part of Christex Foundation’s open research library for Sierra Leone.
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.18em]">
                      <Link
                        href="/library"
                        className="link-underline text-accent font-semibold"
                      >
                        ← All Library Entries
                      </Link>
                      <Link
                        href="/suggest"
                        className="link-underline text-foreground/75 hover:text-foreground transition-soft"
                      >
                        Suggest a Topic →
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            </Container>
          </Section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
