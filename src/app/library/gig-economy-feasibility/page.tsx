import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
import { Container, Section } from '@/design/primitives';
import { Reveal, ScrollWordReveal, type ScrollWordSegment } from '@/design/motion';
import { Eyebrow, Lede } from '@/design/typography';
import { HeadlineRadialDials } from '@/components/reports/gig-economy/HeadlineRadialDials';
import { TalentSieveScene } from '@/components/reports/gig-economy/TalentSieveScene';
import { SierraLeoneStudySection } from '@/components/reports/gig-economy/SierraLeoneStudySection';
import { GlobalMarketTrajectory } from '@/components/reports/gig-economy/GlobalMarketTrajectory';
import { TriangularContractExplorer } from '@/components/reports/gig-economy/TriangularContractExplorer';
import { ConnectivityPipelineScene } from '@/components/reports/gig-economy/ConnectivityPipelineScene';
import { DataCostEssaySection } from '@/components/reports/gig-economy/DataCostEssaySection';
import { AiAndMoatSection } from '@/components/reports/gig-economy/AiAndMoatSection';
import { DemandMatrixSection } from '@/components/reports/gig-economy/DemandMatrixSection';
import { SystemReadinessSection } from '@/components/reports/gig-economy/SystemReadinessSection';
import { PolicyRoadmapSection } from '@/components/reports/gig-economy/PolicyRoadmapSection';
import { gigEconomyReport as report } from '@/data/reports/gig-economy-feasibility';
import { buildPageMetadata, REPORT_OG_IMAGES } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: report.title,
  socialTitle: `${report.title} · Problem Bank`,
  description: report.lede,
  path: `/library/${report.slug}`,
  type: 'article',
  publishedTime: '2025-04-30',
  section: 'Economy',
  image: REPORT_OG_IMAGES['gig-economy-feasibility'],
});

/**
 * Editorial Gig Emerald (#156144) anchored on Problem Bank's warm beige paper
 * (#F4EDE0), paired with Problem Bank Terracotta (#8E2F22) strictly for
 * readiness deficits and acute barriers.
 */
const gigTheme = {
  '--accent': '#156144',
  '--gig-signal': '#8E2F22',
  '--gig-amber': '#8A4B08',
} as CSSProperties;

// Section 01 closing verdict prose (Executive Summary pp. 3–5, §1.1 p. 9, §6 p. 40)
const VERDICT_PARA_1: ScrollWordSegment[] = [
  'Commissioned under the ',
  { text: 'Sierra Leone Digital Transformation Project (SLDTP)', strong: true },
  ', this study evaluates gig-work feasibility for ',
  { text: 'youth, women, and persons with disabilities', strong: true },
  ' by pairing primary field research across all five administrative regions with national telecom and regional benchmark data.',
];

const VERDICT_PARA_2: ScrollWordSegment[] = [
  'Sierra Leone holds clear export strength with a young workforce, ',
  { text: 'official English, Krio ties across West Africa, and a GMT workday', strong: true },
  ' matching Europe. Yet ',
  { text: 'power and broadband gaps, scattered training, and outdated labour law', strong: true },
  ' keep national readiness low.',
];

const VERDICT_PARA_3: ScrollWordSegment[] = [
  'The path to feasible gig employment requires ',
  { text: 'affordable access, practical skills, and statutory worker protections', strong: true },
  ' built on one schedule. Without those three pieces in place, platform jobs reproduce the insecurity of informal work.',
];

// Mode tags for fast-growing African sectors (aligned to MoCTI §3.1, pp. 24–25)
const AFRICAN_SECTOR_MODES = [
  { label: 'Location', tone: 'amber' },
  { label: 'Cloud', tone: 'emerald' },
  { label: 'Location', tone: 'amber' },
  { label: 'Hybrid', tone: 'ink' },
  { label: 'Location', tone: 'amber' },
  { label: 'Cloud', tone: 'emerald' },
] as const;

export default function GigEconomyFeasibilityPage() {
  return (
    <div
      className="relative min-h-dvh flex flex-col bg-background text-foreground"
      style={gigTheme}
    >
      <SiteNav active="library" />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
      <article>
        {/* ═══════════════════════════════════════════════════════════
            SECTION 01 — HERO & THE NATIONAL TENSION
            PDF p. 1 (Cover), pp. 4–6 (Exec Summary), p. 10 (§1.1), p. 44 (§6)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="sm" className="!pt-[2vh] md:!pt-[3vh] !pb-4 md:!pb-6">
          <Container size="wide">
            <Reveal className="mb-8 text-[11px] uppercase tracking-[0.22em] text-muted">
              <Link
                href="/library"
                className="link-underline hover:text-foreground transition-soft"
              >
                ← Back to the Library
              </Link>
            </Reveal>

            <div className="text-center flex flex-col items-center">
              <Reveal delay={60}>
                <Eyebrow tone="accent" size="sm" align="center">
                  {report.eyebrow}
                </Eyebrow>
              </Reveal>

              {/* Width-matched editorial lockup matching Community Survey 2026 */}
              <div className="w-fit flex flex-col items-center">
                <Reveal delay={120}>
                  <h1 className="mt-5 sm:mt-6 font-black tracking-[-0.038em] leading-[0.92] text-[clamp(2.45rem,9vw,7rem)]">
                    <span className="relative inline-block px-[0.1em]">
                      <span
                        aria-hidden
                        className="absolute inset-x-0 inset-y-[0.06em] bg-accent/30 -rotate-[2.5deg]"
                      />
                      <span className="relative">Gig Economy</span>
                    </span>
                    <br />
                    Feasibility
                  </h1>
                </Reveal>
                <Reveal delay={200} className="w-0 min-w-full">
                  <Lede tone="muted" align="center" className="mt-6 sm:mt-8">
                    {report.lede}
                  </Lede>
                </Reveal>
              </div>

              {/* Cover stats — Open Radial Dials built natively on Problem Bank's AcuteArc */}
              <HeadlineRadialDials items={report.headline} />

              <Reveal delay={340}>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  700+ surveyed · 50+ key informants · 5 regions · {report.date} · SLDTP
                </p>
              </Reveal>
            </div>
          </Container>
        </Section>

        {/* Pinned Live Particle Sieve — watch national talent filter through 3 physical bottlenecks */}
        <Section pad="sm" className="!py-0">
          <Container size="wide">
            <TalentSieveScene steps={report.capacitySteps} />
          </Container>
        </Section>

        {/* Opening Verdict Prose — alternating ScrollWordReveal, zero card walls */}
        <Section pad="sm" className="!py-8 md:!py-12">
          <Container size="wide">
            <div className="space-y-6 sm:space-y-8 md:space-y-12">
              <ScrollWordReveal
                segments={VERDICT_PARA_1}
                className="max-w-[39rem] font-serif text-xl sm:text-2xl md:text-3xl text-foreground/75 leading-[1.52]"
              />
              <ScrollWordReveal
                segments={VERDICT_PARA_2}
                className="md:ml-auto max-w-[42rem] md:text-right font-serif text-xl sm:text-2xl md:text-3xl text-foreground/75 leading-[1.52]"
              />
              <ScrollWordReveal
                segments={VERDICT_PARA_3}
                className="max-w-[39rem] font-serif text-xl sm:text-2xl md:text-3xl text-foreground/75 leading-[1.52]"
              />
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 02 — METHOD, SAMPLE & 5 REGIONS
            PDF pp. 18–22 (§2.1–2.5, Figure 2 Inclusivity & Regional Ages)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="sm" className="border-t border-foreground/15 !py-10 md:!py-14">
          <Container size="wide">
            <SierraLeoneStudySection
              womenPct={report.sample.womenPct}
              menPct={report.sample.menPct}
              neetPct={report.sample.neetPct}
              pwdPct={report.sample.pwdPct}
              medianAge={report.sample.medianAge}
              peakCohort={report.sample.peakCohort}
              regions={report.sample.regions}
            />

            {/* The lenses the assessment was made from */}
            <div className="mt-10 md:mt-12 pt-2">
              <div className="max-w-2xl">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                  Assessment Lenses
                </div>
                <h3 className="mt-2 font-normal tracking-[-0.02em] leading-[1.12] text-2xl md:text-3xl">
                  The lenses the assessment was made from.
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                {report.globalMarket.frameworks.map((fw, idx) => (
                  <div key={fw.name}>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                      0{idx + 1}
                    </div>
                    <h4 className="mt-2 font-medium tracking-[-0.015em] text-xl text-foreground">
                      {fw.name}
                    </h4>
                    <p className="mt-2.5 font-serif text-[15.5px] leading-[1.6] text-foreground/75">
                      {fw.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Study Limitations — open ghost-numbered hairline ledger */}
            <div className="mt-10 md:mt-12 pt-2">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    Evidence Boundaries
                  </div>
                  <h3 className="mt-3 font-normal tracking-[-0.02em] leading-[1.12] text-2xl md:text-3xl">
                    Four limits on regional reach.
                  </h3>
                  <p className="mt-3 font-serif text-base text-foreground/65 leading-relaxed">
                    Fieldwork spanned all five administrative regions, yet four practical barriers narrowed data depth in remote areas.
                  </p>
                </div>

                <ol className="lg:col-span-8 divide-y divide-foreground/12">
                  {report.sample.limitations.map((item, idx) => (
                    <li
                      key={item}
                      className="py-5 grid grid-cols-[44px_1fr] gap-4 items-baseline"
                    >
                      <span className="font-mono text-xs font-semibold tabular-nums text-muted">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="font-serif text-[17px] md:text-[18px] leading-[1.55] text-foreground/80">
                        {item}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 03 — GLOBAL MARKET & HOW GIG WORK WORKS
            PDF pp. 10–12 (§1.1–1.2, Fig 1), pp. 15–17 (§1.5), pp. 23–25 (§3.1)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="sm" className="border-t border-foreground/15 !py-10 md:!py-14">
          <Container size="wide">
            {/* Global Market & Mechanics Header */}
            <div className="max-w-4xl">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                Global Market &amp; Mechanics
              </div>
              <p className="mt-3 font-serif text-xl sm:text-2xl font-normal text-foreground/85 leading-[1.52]">
                Business Research Insights projects global gig spending to reach $1.70 trillion by 2031, while Middle East and Africa captured just $11.22 billion in 2024, and with {report.globalMarket.usEuShare} of the US and European workforce working independently, cross-border remote contracting is standard practice for global buyers.
              </p>
            </div>

            {/* 1. Interactive Scrubbable Global Market Trajectory (2024–2031) */}
            <div className="mt-7">
              <GlobalMarketTrajectory
                series={report.globalMarket.series}
                y2024={report.globalMarket.y2024}
                mea2024={report.globalMarket.mea2024}
                y2031={report.globalMarket.y2031}
                cagr={report.globalMarket.cagr}
              />
            </div>

            {/* 2. Interactive Triangular Contract & 5 Platform Models */}
            <div className="mt-8 md:mt-10">
              <TriangularContractExplorer platformTypes={report.globalMarket.platformTypes} />
            </div>

            {/* 3. Two-Column Chromeless Editorial Index */}
            <div className="mt-8 md:mt-10 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Work Arrangements */}
              <div className="lg:col-span-6">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                  Contract Structures
                </div>
                <h3 className="mt-2 font-bold tracking-[-0.015em] leading-[1.2] text-lg md:text-xl">
                  Common ways gig work is structured and paid.
                </h3>
                <ol className="mt-5 divide-y divide-foreground/12 border-t border-foreground/12">
                  {report.globalMarket.workArrangements.map((item, idx) => (
                    <li
                      key={item.name}
                      className="py-4 grid grid-cols-[34px_1fr] gap-3 items-baseline"
                    >
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-muted">
                        0{idx + 1}
                      </span>
                      <div>
                        <div className="font-bold text-[15.5px] tracking-[-0.01em] text-foreground">
                          {item.name}
                        </div>
                        <p className="mt-0.5 font-serif text-[15px] leading-[1.5] text-foreground/70">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Right: High-Demand African Sectors */}
              <div className="lg:col-span-6">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                  Continental Demand
                </div>
                <h3 className="mt-2 font-bold tracking-[-0.015em] leading-[1.2] text-lg md:text-xl">
                  Fast-growing gig sectors across Africa.
                </h3>
                <ol className="mt-5 divide-y divide-foreground/12 border-t border-foreground/12">
                  {report.globalMarket.africanDemandSectors.map((sector, idx) => {
                    const splitIdx = sector.indexOf('(');
                    const headline = splitIdx > 0 ? sector.slice(0, splitIdx).trim() : sector;
                    const parenthetical =
                      splitIdx > 0 ? sector.slice(splitIdx + 1).replace(/\)$/, '').trim() : '';
                    const badge = AFRICAN_SECTOR_MODES[idx] ?? { label: 'Hybrid', tone: 'ink' };

                    return (
                      <li
                        key={sector}
                        className="py-4 grid grid-cols-[34px_1fr] gap-3 items-baseline"
                      >
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-muted">
                          0{idx + 1}
                        </span>
                        <div>
                          <div className="flex items-baseline justify-between gap-3 flex-wrap">
                            <span className="font-bold text-[15.5px] tracking-[-0.01em] text-foreground">
                              {headline}
                            </span>
                            <span
                              className={`font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] ${
                                badge.tone === 'emerald'
                                  ? 'text-accent'
                                  : badge.tone === 'amber'
                                    ? 'text-[#8A4B08]'
                                    : 'text-muted'
                              }`}
                            >
                              {badge.label}
                            </span>
                          </div>
                          {parenthetical && (
                            <p className="mt-0.5 font-serif text-[15px] leading-[1.5] text-foreground/70">
                              {parenthetical.charAt(0).toUpperCase() + parenthetical.slice(1)}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            CONNECTIVITY REALITY: NATCA TELECOMS
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="sm" className="border-t border-foreground/15 !py-10 md:!py-14">
          <Container size="wide">
            <div className="max-w-3xl">
              <h2 className="font-black tracking-[-0.035em] leading-[1.02] text-3xl sm:text-4xl md:text-5xl">
                The Connectivity Reality of Sierra Leone
              </h2>
              <p className="mt-4 font-serif text-lg md:text-xl text-foreground/75 leading-[1.6]">
                According to data from NatCA, mobile internet usage grew 89% in four years while legacy voice SIMs fell 28% from their 2020 peak, yet only 1,619 homes and offices nationwide have wired fiber. Without wired home internet, 99% of online work runs on prepaid mobile data drawn from a 69.13 Gbps national pipe, pushing freelancers onto metered phone bundles alongside intermittent grid electricity and high device costs.
              </p>
            </div>

            {/* Pinned Scroll-Choreographed Connectivity Pipeline + Simultaneous Breakdown */}
            <div className="mt-3 md:mt-4">
              <ConnectivityPipelineScene
                mobileTelephonyK={report.natca.mobileTelephonyK}
                mobileInternetK={report.natca.mobileInternetK}
                penetrationPct={report.natca.penetrationPct}
                bandwidth2023={report.natca.bandwidth2023}
                fixed2023={report.natca.fixed2023}
              />
            </div>

            {/* Collapsible NatCA Raw Figures Drawer */}
            <div className="mt-2 md:mt-3 border-t border-foreground/15">
              <details className="group py-5">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/75 hover:text-accent transition-colors">
                  <span>NatCA Industry Records (2019–2023) · Raw Figures</span>
                  <span aria-hidden="true" className="text-muted group-open:rotate-45 transition-transform text-base leading-none">
                    +
                  </span>
                </summary>
                <dl className="mt-6 divide-y divide-foreground/12 border-t border-foreground/10">
                  <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                    <dt className="md:col-span-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/75">
                      Mobile Telephony (Voice SIMs)
                    </dt>
                    <dd className="md:col-span-8 font-serif text-[15.5px] leading-[1.55] text-foreground/75 tabular-nums">
                      6.72M (2019) → 8.12M (2020 peak) → 6.58M (2021) → 5.71M (2022) →{' '}
                      <strong className="font-semibold text-foreground">5.86M (2023, −28% from peak)</strong>.
                      2023 split: Orange 2.99M · Africell 2.38M · Qcell 496K.
                    </dd>
                  </div>
                  <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                    <dt className="md:col-span-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                      Mobile Internet Subscribers
                    </dt>
                    <dd className="md:col-span-8 font-serif text-[15.5px] leading-[1.55] text-foreground/75 tabular-nums">
                      1.21M (2019) → 1.52M (2020) → 1.93M (2021) → 2.00M (2022) →{' '}
                      <strong className="font-semibold text-foreground">2.27M (2023, +89%)</strong>.
                      2023 split: Orange 1.03M (+202%) · Africell 744K (−1%) · Qcell 496K (+347%). Penetration: 17% (2020) → 21% → 23% → 25% (2023).
                    </dd>
                  </div>
                  <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                    <dt className="md:col-span-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/75">
                      International Bandwidth (2023)
                    </dt>
                    <dd className="md:col-span-8 font-serif text-[15.5px] leading-[1.55] text-foreground/75 tabular-nums">
                      <strong className="font-semibold text-foreground">69.13 Gbps total</strong> across 9 holders: Orange 23.0 Gbps · Africell 17.5 Gbps · Qcell 9.0 Gbps · GoSL 4.91 Gbps · K3 Telecom 4.20 Gbps · Other ISP 4.12 Gbps · MOHCOM 2.60 Gbps · Afcom 2.00 Gbps · Limeline 1.81 Gbps.
                    </dd>
                  </div>
                  <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
                    <dt className="md:col-span-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8E2F22]">
                      Fixed / WLL &amp; Fiber FTTH (2023)
                    </dt>
                    <dd className="md:col-span-8 font-serif text-[15.5px] leading-[1.55] text-foreground/75 tabular-nums">
                      Fixed &amp; WLL: <strong className="font-semibold text-foreground">22,606 lines</strong> (Orange 20,628 incl. 20,367 WLL · Africell 1,978). Fiber-to-the-Home (FTTH):{' '}
                      <strong className="font-semibold text-[#8E2F22]">1,619 lines nationwide</strong> (Africell 1,100 · SigCon 375 · Orange 110 · Diakem 34).
                    </dd>
                  </div>
                </dl>
              </details>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            THE TRUE COST OF MOBILE DATA
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="sm" className="border-t border-foreground/15 !py-10 md:!py-14">
          <Container size="wide">
            <div className="max-w-3xl">
              <h2 className="font-black tracking-[-0.035em] leading-[1.02] text-3xl sm:text-4xl md:text-5xl">
                The True Cost of Mobile Data
              </h2>
            </div>

            <div className="mt-6">
              <DataCostEssaySection countries={report.annexI} />
            </div>
          </Container>
        </Section>

        <Section pad="sm" className="border-t border-foreground/15 !py-10 md:!py-14">
          <Container size="wide">
            <AiAndMoatSection
              aiImpact={report.aiImpact}
              advantages={report.advantages}
              niches={report.niches}
              aiMitigations={report.aiMitigations}
            />
          </Container>
        </Section>

        <Section pad="sm" className="border-t border-foreground/15 !py-10 md:!py-14">
          <Container size="wide">
            <div className="max-w-3xl">
              <h2 className="font-black tracking-[-0.035em] leading-[1.02] text-3xl sm:text-4xl md:text-5xl">
                Who is hiring remote talent
              </h2>
              <p className="mt-4 font-serif text-lg md:text-xl text-foreground/70 leading-[1.58]">
                Twelve international and domestic buyer groups hire across six digital skill tracks, and seven recruit outside open freelance marketplaces.
              </p>
            </div>

            <div className="mt-8">
              <DemandMatrixSection orgs={report.demandOrgs} />
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 08 — YOUTH, WOMEN & PWDs: COHORTS & PROGRAMMES
            PDF pp. 27–28 (Table 2) & pp. 37–39 (§4.1 Inclusive Design)
            Pure, focused editorial typography — zero charts or card walls.
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="sm" className="border-t border-foreground/15 !py-10 md:!py-14">
          <Container size="wide">
            <div className="max-w-3xl">
              <h2 className="font-black tracking-[-0.035em] leading-[1.02] text-3xl sm:text-4xl md:text-5xl">
                Who gets left out when training follows one Freetown template
              </h2>
              <p className="mt-4 font-serif text-lg md:text-xl text-foreground/70 leading-[1.58]">
                Fieldwork across all five regions shows why standard daytime bootcamps exclude out-of-school youth, women managing care duties, and persons with disabilities.
              </p>
            </div>

            {/* Pure-text summarized cohort narratives (Youth, Women, PWDs) */}
            <ol className="mt-8 md:mt-10 divide-y divide-foreground/15 border-t border-foreground/20">
              <li className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-baseline">
                <div className="lg:col-span-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                    01 · 74.5% Under 35 · 19.4% NEETs
                  </div>
                  <h3 className="mt-1.5 font-black tracking-[-0.025em] text-2xl text-foreground">
                    Youth &amp; NEETs
                  </h3>
                </div>
                <div className="lg:col-span-8 font-serif text-[17.5px] md:text-[18.5px] leading-[1.62] text-foreground/80">
                  <p>
                    <strong className="font-semibold text-foreground">70% of young Sierra Leoneans</strong> face structural unemployment while school and university ICT stays locked in classroom theory far from paid client briefs. Entry work in micro-tasking, location-based trades, chat support, and social media opens the door, and durable pay sits in front-end development, graphic design, and SEO/SEM once trainees work from{' '}
                    <strong className="font-semibold text-accent">bring-your-own-device (BYOD) Gig Campuses</strong> with reliable power and fiber.
                  </p>
                </div>
              </li>

              <li className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-baseline">
                <div className="lg:col-span-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                    02 · 30.7% of Surveyed Sample
                  </div>
                  <h3 className="mt-1.5 font-black tracking-[-0.025em] text-2xl text-foreground">
                    Women
                  </h3>
                </div>
                <div className="lg:col-span-8 font-serif text-[17.5px] md:text-[18.5px] leading-[1.62] text-foreground/80">
                  <p>
                    <strong className="font-semibold text-foreground">Unpaid care loads and harassment</strong> alongside school dropout, early marriage or pregnancy, and unequal device credit keep women out of digital work or confined to low-fee tasks. Flexible chat support, micro-tasking, app-dispatched services, and online sales of crafts and handmade goods fit household schedules, while higher-rate roles require{' '}
                    <strong className="font-semibold text-accent">safe hubs and anti-harassment rules</strong> backed by women mentorship rings.
                  </p>
                </div>
              </li>

              <li className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-baseline">
                <div className="lg:col-span-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                    03 · 11.4% of Surveyed Sample
                  </div>
                  <h3 className="mt-1.5 font-black tracking-[-0.025em] text-2xl text-foreground">
                    Persons with Disabilities (PWDs)
                  </h3>
                </div>
                <div className="lg:col-span-8 font-serif text-[17.5px] md:text-[18.5px] leading-[1.62] text-foreground/80">
                  <p>
                    Remote work bypasses office mobility barriers, yet{' '}
                    <strong className="font-semibold text-foreground">stigma and broken screen-reader sites</strong> alongside uncaptioned training, costly assistive gear, and rural exclusion still lock disabled workers out. Accessible chat support and data work become viable across visual, hearing, and motor impairments when SLePDA and disabled persons’ organizations co-design curricula paired with{' '}
                    <strong className="font-semibold text-accent">subsidized assistive devices</strong> and employer anti-stigma campaigns.
                  </p>
                </div>
              </li>
            </ol>

            {/* Calm Pure-Text Blueprint: 4 Universal Programme Pillars */}
            <div className="mt-10 md:mt-12">
              <div className="max-w-3xl">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                  Inclusive Programme Design
                </div>
                <p className="mt-2 font-serif text-base text-foreground/65 leading-relaxed">
                  Ministries, donors, NGOs, and training hubs running digital-livelihood cohorts in Sierra Leone need four connected layers in sequence:
                </p>
              </div>

              <ol className="mt-5 divide-y divide-foreground/12 border-t border-foreground/12">
                {report.programmePillars.map((pillar) => (
                  <li
                    key={pillar.num}
                    className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-10 items-baseline"
                  >
                    <div className="lg:col-span-4 flex items-baseline gap-3">
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-accent">
                        {pillar.num}
                      </span>
                      <span className="font-bold text-[15.5px] tracking-[-0.01em] text-foreground">
                        {pillar.title}
                      </span>
                    </div>
                    <p className="lg:col-span-8 font-serif text-[15.5px] leading-[1.58] text-foreground/75">
                      {pillar.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 09 — SYSTEM READINESS & EXISTING ECOSYSTEM
            PDF pp. 32–36 (Table 3 Readiness Audit & §3.3 Ecosystem Actors)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="sm" className="border-t border-foreground/15 !py-10 md:!py-14">
          <Container size="wide">
            <div className="max-w-3xl">
              <h2 className="font-black tracking-[-0.035em] leading-[1.02] text-3xl sm:text-4xl md:text-5xl">
                Where national laws and power fall short
              </h2>
              <p className="mt-4 font-serif text-lg md:text-xl text-foreground/70 leading-[1.58]">
                Sierra Leone’s labour code omits platform workers, no Data Protection Act governs cross-border apps, and grid outages damage devices, leaving local hubs to carry the early weight apart.
              </p>
            </div>

            <div className="mt-8 md:mt-10">
              <SystemReadinessSection
                labourLawScore={report.readiness.labourLawScore}
                ssaLabourAvg={report.readiness.ssaLabourAvg}
                decentWorkScore={report.readiness.decentWorkScore}
                pillars={report.readiness.pillars}
                ecosystem={report.readiness.ecosystem}
              />
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 10 — POLICY ROADMAP, PPPs & VALIDATION CONSENSUS
            PDF p. 6 (Fig 4), pp. 40–43 (§5 Policy & PPPs), p. 49 (Annex II)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="sm" className="border-t border-foreground/15 !py-10 md:!py-14">
          <Container size="wide">
            <div className="max-w-3xl">
              <h2 className="font-black tracking-[-0.035em] leading-[1.02] text-3xl sm:text-4xl md:text-5xl">
                Fix the laws and hubs while power and fiber scale
              </h2>
              <p className="mt-4 font-serif text-lg md:text-xl text-foreground/70 leading-[1.58]">
                Low-cost statutory reforms and regional training hubs can move first while capital-heavy solar, grid, and broadband builds catch up.
              </p>
            </div>

            <div className="mt-8 md:mt-10">
              <PolicyRoadmapSection roadmap={report.policy.roadmap} />
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 11 — CONCLUSION, COLLAPSIBLE APPENDIX & COLOPHON
            PDF pp. 7–8 (58 Acronyms), p. 44 (§6 Conclusion), pp. 45–46 (27 References)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="sm" className="border-t border-foreground/15 !pt-10 md:!pt-14 !pb-12 md:!pb-16">
          <Container size="wide">
            {/* Closing Decision-Rule Banner (mirrors Community Survey 2026 closing callout) */}
            <Reveal>
              <div className="bg-accent text-background rounded-lg p-7 md:p-11">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-background/90">
                  Conclusion
                </p>
                <p className="mt-4 font-serif text-xl md:text-2xl leading-[1.52] max-w-[64ch]">
                  Sierra Leone’s ministries, parliament, telcos, banks, and training hubs each hold a distinct piece of the answer: pass modern labour and data laws, expand shared solar hubs outside Freetown, lower device and data barriers, and align every cohort with real remote buyers. Digital gig work becomes durable employment when{' '}
                  <strong className="font-semibold text-background">
                    those public rules and private builds move on one schedule
                  </strong>
                  .
                </p>
              </div>
            </Reveal>

            {/* Collapsible Reference Appendix — native <details>, zero clutter until opened */}
            <div className="mt-10 md:mt-12 border-y border-foreground/15 divide-y divide-foreground/12">
              <details className="group py-5">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/75 hover:text-accent transition-soft">
                  <span>Acronyms &amp; Abbreviations ({report.acronyms.length} terms)</span>
                  <span aria-hidden="true" className="text-muted group-open:rotate-45 transition-transform text-base leading-none">
                    +
                  </span>
                </summary>
                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5 border-t border-foreground/10 pt-5">
                  {report.acronyms.map(([abbr, full]) => (
                    <div key={abbr} className="grid grid-cols-[minmax(74px,auto)_1fr] gap-2.5 items-baseline">
                      <dt className="font-mono text-[11px] font-bold text-accent">{abbr}</dt>
                      <dd className="font-serif text-[13.5px] leading-snug text-foreground/75">{full}</dd>
                    </div>
                  ))}
                </dl>
              </details>

              <details className="group py-5">
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/75 hover:text-accent transition-soft">
                  <span>References &amp; Bibliography ({report.references.length} sources)</span>
                  <span aria-hidden="true" className="text-muted group-open:rotate-45 transition-transform text-base leading-none">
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
                      <span className="font-serif text-[14px] leading-[1.52] text-foreground/75">
                        {ref}
                      </span>
                    </li>
                  ))}
                </ol>
              </details>
            </div>

            {/* Colophon — credits MoCTI (Government of Sierra Leone) under SLDTP */}
            <Reveal>
              <div className="mt-10 md:mt-12 grid gap-8 pt-2 md:grid-cols-2 md:gap-16 md:pt-4">
                <div className="flex flex-col">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                    Source &amp; Attribution
                  </p>
                  <p className="mt-4 max-w-[54ch] font-serif text-base md:text-[17px] text-foreground/72 leading-[1.6]">
                    Data and findings drawn from the 49-page{' '}
                    <strong className="font-semibold text-foreground">
                      Gig Economy Feasibility Report (April 2025)
                    </strong>{' '}
                    commissioned by the{' '}
                    <strong className="font-semibold text-foreground">
                      Ministry of Communication, Technology &amp; Innovation (MoCTI), Government of Sierra Leone
                    </strong>{' '}
                    under the Sierra Leone Digital Transformation Project (SLDTP). The study combines 700+ regional surveys, 50+ key informant interviews, NatCA 2019–2023 telecom records, and World Bank and Cable.co.uk regional data-cost benchmarks. Formatted for readers and builders on Problem Bank.
                  </p>
                </div>

                <div className="md:text-right flex flex-col md:items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      National Feasibility Study · April 2025
                    </p>
                    <div className="mt-4 font-serif leading-[1.25]">
                      <p className="text-lg md:text-xl italic text-muted">
                        Ministry of Communication, Technology &amp; Innovation
                      </p>
                      <p className="text-lg md:text-xl font-bold text-accent">
                        Gig Economy Feasibility Report
                      </p>
                    </div>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      SLDTP · Government of Sierra Leone · Problem Bank Edition
                    </p>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/library"
                      className="link-underline font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground/70 hover:text-accent transition-soft"
                    >
                      ← Back to the Library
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
