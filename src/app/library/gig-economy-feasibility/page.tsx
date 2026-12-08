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

export const metadata: Metadata = {
  title: `${report.title} · Problem Bank`,
  description: report.lede,
};

/**
 * Editorial Gig Emerald (#156144) anchored on Problem Bank's warm beige paper
 * (#F8F0E7), paired with Problem Bank Terracotta (#C8442A) strictly for
 * readiness deficits and acute barriers.
 */
const gigTheme = {
  '--accent': '#156144',
  '--gig-signal': '#C8442A',
  '--gig-amber': '#B46916',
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

// Mode tags for the 6 high-demand African sectors (aligned to MoCTI §3.1, pp. 24–25)
const AFRICAN_SECTOR_MODES = [
  { label: 'Location', tone: 'amber' },
  { label: 'Cloud', tone: 'emerald' },
  { label: 'Location', tone: 'amber' },
  { label: 'Hybrid', tone: 'ink' },
  { label: 'Location', tone: 'amber' },
  { label: 'Cloud', tone: 'emerald' },
] as const;

// Section 04 connectivity reality prose (PDF §3.2.1, pp. 29–32)
const TELECOM_PARA_1: ScrollWordSegment[] = [
  'NatCA’s five-year records show demand is not the problem, with a steady shift from voice to data: ',
  { text: 'mobile internet usage surged +89% from 2019 to 2023', strong: true },
  ', even while legacy voice SIMs dropped 28% from their 2020 peak.',
];

const TELECOM_PARA_2: ScrollWordSegment[] = [
  'What holds freelancers back is physical infrastructure: ',
  { text: 'only 1,619 fiber-to-home lines nationwide, intermittent grid electricity, and unaffordable devices', strong: true },
  '. That leaves 99% of users on metered mobile bundles, exposed to West Africa’s steep data prices.',
];

export default function GigEconomyFeasibilityPage() {
  return (
    <main
      className="relative min-h-screen flex flex-col bg-background text-foreground"
      style={gigTheme}
    >
      <SiteNav active="library" />

      <article className="flex-1">
        {/* ═══════════════════════════════════════════════════════════
            SECTION 01 — HERO & THE NATIONAL TENSION
            PDF p. 1 (Cover), pp. 4–6 (Exec Summary), p. 10 (§1.1), p. 44 (§6)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="sm" className="!pt-[2vh] md:!pt-[4vh] !pb-[4vh] md:!pb-[6vh]">
          <Container size="wide">
            <Reveal className="mb-8 text-[11px] uppercase tracking-[0.22em] text-foreground/55">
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
                  <h1 className="mt-6 font-black tracking-[-0.038em] leading-[0.91] text-[clamp(3rem,9vw,7rem)]">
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
                  <Lede tone="muted" align="center" className="mt-8">
                    {report.lede}
                  </Lede>
                </Reveal>
              </div>

              {/* Cover stats — Open Radial Dials built natively on Problem Bank's AcuteArc */}
              <HeadlineRadialDials items={report.headline} />

              <Reveal delay={340}>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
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
        <Section pad="md" className="!pt-[6vh] md:!pt-[10vh]">
          <Container size="wide">
            <div className="space-y-16 md:space-y-24">
              <ScrollWordReveal
                segments={VERDICT_PARA_1}
                className="max-w-[39rem] font-serif text-2xl md:text-3xl text-foreground/75 leading-[1.5]"
              />
              <ScrollWordReveal
                segments={VERDICT_PARA_2}
                className="ml-auto max-w-[42rem] text-right font-serif text-2xl md:text-3xl text-foreground/75 leading-[1.5]"
              />
              <ScrollWordReveal
                segments={VERDICT_PARA_3}
                className="max-w-[39rem] font-serif text-2xl md:text-3xl text-foreground/75 leading-[1.5]"
              />
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 02 — METHOD, SAMPLE & 5 REGIONS
            PDF pp. 18–22 (§2.1–2.5, Figure 2 Inclusivity & Regional Ages)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="lg" className="border-t border-foreground/15">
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

            {/* Study Limitations — open ghost-numbered hairline ledger (PDF §2.5, p. 22) */}
            <div className="mt-16 md:mt-20 border-t border-foreground/20 pt-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/50">
                    §2.5 · Evidence Boundaries
                  </div>
                  <h3 className="mt-3 font-black tracking-[-0.03em] leading-[1.06] text-2xl md:text-3xl">
                    Four limits on regional reach.
                  </h3>
                  <p className="mt-3 font-serif text-base text-foreground/65 leading-relaxed">
                    Fieldwork spanned all five administrative regions, yet four practical barriers narrowed data depth in remote areas.
                  </p>
                </div>

                <ol className="lg:col-span-8 divide-y divide-foreground/12 border-y border-foreground/12">
                  {report.sample.limitations.map((item, idx) => (
                    <li
                      key={item}
                      className="py-5 grid grid-cols-[44px_1fr] gap-4 items-baseline"
                    >
                      <span className="font-mono text-xs font-semibold tabular-nums text-foreground/35">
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

            {/* Clean transition from Section 02 to Section 03 */}
            <div className="mt-20 pt-6 border-t border-foreground/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              <span>Section 02 of 11 · Method, Sample &amp; 5 Regions (PDF pp. 18–22)</span>
              <span>Next ↓ Global Market &amp; Mechanics</span>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 03 — GLOBAL MARKET & HOW GIG WORK WORKS
            PDF pp. 10–12 (§1.1–1.2, Fig 1), pp. 15–17 (§1.5), pp. 23–25 (§3.1)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="lg" className="border-t border-foreground/15">
          <Container size="wide">
            {/* Section 03 Header */}
            <div className="max-w-4xl">
              <Eyebrow tone="accent" size="sm">
                Section 03 · Global Market &amp; Mechanics
              </Eyebrow>
              <h2 className="mt-4 font-bold tracking-[-0.025em] leading-[1.18] text-2xl sm:text-3xl md:text-[34px] text-foreground">
                Business Research Insights projects global gig spending to reach $1.70 trillion by 2031, while Middle East and Africa captured just $11.22 billion in 2024.
              </h2>
            </div>

            {/* 1. Interactive Scrubbable Global Market Trajectory (2024–2031) */}
            <div className="mt-12">
              <GlobalMarketTrajectory
                series={report.globalMarket.series}
                y2024={report.globalMarket.y2024}
                mea2024={report.globalMarket.mea2024}
                y2031={report.globalMarket.y2031}
                cagr={report.globalMarket.cagr}
                usEuShare={report.globalMarket.usEuShare}
              />
            </div>

            {/* 2. Interactive Figure 1 Triangular Contract & 5 Platform Models */}
            <div className="mt-20 md:mt-24">
              <TriangularContractExplorer platformTypes={report.globalMarket.platformTypes} />
            </div>

            {/* 3. Two-Column Chromeless Editorial Index: 6 Work Arrangements + 6 African Demand Sectors */}
            <div className="mt-20 md:mt-24 border-t border-foreground/20 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Left: 6 Work Arrangements */}
              <div className="lg:col-span-6">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                  §1.2 · Contract Taxonomy
                </div>
                <h3 className="mt-2.5 font-black tracking-[-0.03em] leading-[1.06] text-2xl md:text-3xl">
                  Six ways gig work is structured and paid.
                </h3>
                <ol className="mt-6 divide-y divide-foreground/12 border-y border-foreground/12">
                  {report.globalMarket.workArrangements.map((item, idx) => (
                    <li
                      key={item.name}
                      className="py-4 grid grid-cols-[34px_1fr] gap-3 items-baseline"
                    >
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-foreground/35">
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

              {/* Right: 6 High-Demand African Sectors */}
              <div className="lg:col-span-6">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                  §3.1 · Continental Demand
                </div>
                <h3 className="mt-2.5 font-black tracking-[-0.03em] leading-[1.06] text-2xl md:text-3xl">
                  Six fastest-growing gig sectors across Africa.
                </h3>
                <ol className="mt-6 divide-y divide-foreground/12 border-y border-foreground/12">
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
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-foreground/35">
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
                                    ? 'text-[#B46916]'
                                    : 'text-foreground/55'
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

            {/* 4. MoCTI's 3 Analytical Frameworks — Open 3-Column Hairline Ledger (§1.5, pp. 15–17) */}
            <div className="mt-16 md:mt-20 border-t border-foreground/20 pt-10">
              <div className="max-w-2xl">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/50">
                  §1.5 · MoCTI Analytical Frameworks
                </div>
                <h3 className="mt-2.5 font-black tracking-[-0.03em] leading-[1.06] text-2xl md:text-3xl">
                  The three lenses used to test Sierra Leone’s readiness.
                </h3>
                <p className="mt-3 font-serif text-base text-foreground/65 leading-relaxed">
                  This study evaluates Sierra Leone’s capacity for local urban apps and cross-border cloud work across three interdependent frameworks.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-foreground/12 pt-7">
                {report.globalMarket.frameworks.map((fw, idx) => (
                  <div
                    key={fw.name}
                    className={idx > 0 ? 'md:border-l md:border-foreground/12 md:pl-7' : ''}
                  >
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                      Lens 0{idx + 1}
                    </div>
                    <h4 className="mt-2 font-black tracking-[-0.02em] text-xl text-foreground">
                      {fw.name}
                    </h4>
                    <p className="mt-3 font-serif text-[15.5px] leading-[1.6] text-foreground/75">
                      {fw.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean transition from Section 03 to Section 04 */}
            <div className="mt-20 pt-6 border-t border-foreground/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              <span>Section 03 of 11 · Global Market &amp; How Gig Work Works (PDF pp. 10–17, 23–25)</span>
              <span>Next ↓ Connectivity Reality</span>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 04 — CONNECTIVITY REALITY: NATCA TELECOMS
            PDF pp. 29–32 (§3.2.1 Mobile Telephony, Internet, Bandwidth & Fixed/FTTH)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="lg" className="border-t border-foreground/15">
          <Container size="wide">
            <div className="max-w-3xl">
              <Eyebrow tone="accent" size="sm">
                Section 04 · Connectivity Reality (NatCA 2019–2023)
              </Eyebrow>
              <h2 className="mt-4 font-black tracking-[-0.035em] leading-[0.98] text-4xl sm:text-5xl md:text-6xl">
                Mobile internet grew 89% in four years, while only 1,619 homes and offices have wired fiber.
              </h2>
              <p className="mt-5 font-serif text-lg md:text-xl text-foreground/70 leading-[1.55]">
                Without wired home internet, almost every freelancer has to run client calls, file uploads, and daily work on prepaid phone data bundles, paying per gigabyte on crowded mobile networks.
              </p>
            </div>

            {/* Interactive National Connectivity Pipeline (Option 04 Sankey + Plain-English Explainer) */}
            <div className="mt-12">
              <ConnectivityPipelineScene
                mobileTelephonyK={report.natca.mobileTelephonyK}
                mobileInternetK={report.natca.mobileInternetK}
                penetrationPct={report.natca.penetrationPct}
                bandwidth2023={report.natca.bandwidth2023}
                fixed2023={report.natca.fixed2023}
              />
            </div>

            {/* Alternating ScrollWordReveal prose explaining what the stats mean generally */}
            <div className="mt-20 md:mt-28 space-y-16 md:space-y-24">
              <ScrollWordReveal
                segments={TELECOM_PARA_1}
                className="max-w-[40rem] font-serif text-2xl md:text-3xl text-foreground/75 leading-[1.5]"
              />
              <ScrollWordReveal
                segments={TELECOM_PARA_2}
                className="ml-auto max-w-[42rem] text-right font-serif text-2xl md:text-3xl text-foreground/75 leading-[1.5]"
              />
            </div>

            {/* Raw NatCA Figures — calm hairline reference list placed after the plain-English explanation */}
            <div className="mt-20 md:mt-24 border-t border-foreground/20 pt-8">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/50">
                Raw Figures · NatCA Industry Records (2019–2023)
              </div>
              <dl className="mt-4 divide-y divide-foreground/12 border-y border-foreground/12">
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
                  <dt className="md:col-span-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8442A]">
                    Fixed / WLL &amp; Fiber FTTH (2023)
                  </dt>
                  <dd className="md:col-span-8 font-serif text-[15.5px] leading-[1.55] text-foreground/75 tabular-nums">
                    Fixed &amp; WLL: <strong className="font-semibold text-foreground">22,606 lines</strong> (Orange 20,628 incl. 20,367 WLL · Africell 1,978). Fiber-to-the-Home (FTTH):{' '}
                    <strong className="font-semibold text-[#C8442A]">1,619 lines nationwide</strong> (Africell 1,100 · SigCon 375 · Orange 110 · Diakem 34).
                  </dd>
                </div>
              </dl>
            </div>

            {/* Clean transition from Section 04 to Section 05 */}
            <div className="mt-20 pt-6 border-t border-foreground/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              <span>Section 04 of 11 · Connectivity Reality: NatCA Telecoms (PDF pp. 29–32)</span>
              <span>Next ↓ West Africa Data Cost Shock</span>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 05 — WEST AFRICA DATA COST SHOCK (ANNEX I)
            PDF pp. 47–48 (Annex I — Verbatim Ranks #1–#16)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="lg" className="border-t border-foreground/15">
          <Container size="wide">
            <div className="max-w-3xl">
              <Eyebrow tone="accent" size="sm">
                Section 05 · West Africa Data Cost Shock (Annex I)
              </Eyebrow>
              <h2 className="mt-4 font-black tracking-[-0.035em] leading-[0.98] text-4xl sm:text-5xl md:text-6xl">
                $0.71 per GB looks cheap until you earn $42 a month.
              </h2>
              <p className="mt-5 font-serif text-lg md:text-xl text-foreground/70 leading-[1.55]">
                With 99% of internet users on metered mobile bundles, data cost decides who can work online.
              </p>
            </div>

            <div className="mt-12">
              <DataCostEssaySection countries={report.annexI} />
            </div>

            {/* Clean transition from Section 05 to Section 06 */}
            <div className="mt-20 pt-6 border-t border-foreground/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              <span>Section 05 of 11 · West Africa Data Cost Shock (PDF pp. 47–48)</span>
              <span>Next ↓ AI Impact vs. Sierra Leone’s Moat</span>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 06 — AI IMPACT VS. SIERRA LEONE’S MOAT
            PDF pp. 13–15 (§1.4 AI Impact & Mitigations), pp. 28–29 (§3.1.4 Moat & Niches)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="lg" className="border-t border-foreground/15">
          <Container size="wide">
            <div className="max-w-3xl">
              <Eyebrow tone="accent" size="sm">
                Section 06 · AI Impact vs. Sierra Leone’s Moat
              </Eyebrow>
              <h2 className="mt-4 font-black tracking-[-0.035em] leading-[0.98] text-4xl sm:text-5xl md:text-6xl">
                AI automates routine tasks while Sierra Leone’s core niches stay human-led.
              </h2>
              <p className="mt-5 font-serif text-lg md:text-xl text-foreground/70 leading-[1.55]">
                Founders, students, and policymakers evaluating remote work face two immediate tests: which digital roles AI is compressing, and which English, Krio, and GMT-aligned markets Sierra Leonean teams can win.
              </p>
            </div>

            <div className="mt-12">
              <AiAndMoatSection
                aiImpact={report.aiImpact}
                advantages={report.advantages}
                niches={report.niches}
                aiMitigations={report.aiMitigations}
              />
            </div>

            {/* Clean transition from Section 06 to Section 07 */}
            <div className="mt-20 pt-6 border-t border-foreground/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              <span>Section 06 of 11 · AI Impact vs. Sierra Leone’s Moat (PDF pp. 13–15, 28–29)</span>
              <span>Next ↓ Who Is Buying (Demand Map)</span>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 07 — WHO IS BUYING: DEMAND MAP (TABLE 1)
            PDF pp. 26–27 (Table 1 — 12 Organization Categories)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="lg" className="border-t border-foreground/15">
          <Container size="wide">
            <div className="max-w-3xl">
              <Eyebrow tone="accent" size="sm">
                Section 07 · Who Is Buying (Table 1)
              </Eyebrow>
              <h2 className="mt-4 font-black tracking-[-0.035em] leading-[0.98] text-4xl sm:text-5xl md:text-6xl">
                Twelve buyer groups and the six skills they pay for.
              </h2>
              <p className="mt-5 font-serif text-lg md:text-xl text-foreground/70 leading-[1.55]">
                MoCTI’s Table 1 maps twelve international and domestic buyer groups, showing which six skills cut across the widest demand and which platforms each organization uses to hire.
              </p>
            </div>

            <div className="mt-12">
              <DemandMatrixSection orgs={report.demandOrgs} />
            </div>

            {/* Clean transition from Section 07 to Section 08 */}
            <div className="mt-20 pt-6 border-t border-foreground/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              <span>Section 07 of 11 · Who Is Buying: Demand Map (PDF pp. 26–27)</span>
              <span>Next ↓ Youth, Women &amp; PWDs</span>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 08 — YOUTH, WOMEN & PWDs: COHORTS & PROGRAMMES
            PDF pp. 27–28 (Table 2) & pp. 37–39 (§4.1 Inclusive Design)
            Pure, focused editorial typography — zero charts or card walls.
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="lg" className="border-t border-foreground/15">
          <Container size="wide">
            <div className="max-w-3xl">
              <Eyebrow tone="accent" size="sm">
                Section 08 · Inclusion &amp; Programme Design (Table 2 &amp; §4.1)
              </Eyebrow>
              <h2 className="mt-4 font-black tracking-[-0.035em] leading-[0.98] text-4xl sm:text-5xl md:text-6xl">
                A Freetown bootcamp built for connected men misses most of the workforce.
              </h2>
              <p className="mt-5 font-serif text-lg md:text-xl text-foreground/70 leading-[1.58]">
                Digital-jobs programmes in Sierra Leone default to urban male graduates with laptops and steady power. MoCTI’s fieldwork across five regions shows that youth, women, and persons with disabilities hit separate entry barriers and need tailored training designs.
              </p>
            </div>

            {/* Pure-text summarized cohort narratives (Youth, Women, PWDs) */}
            <ol className="mt-14 divide-y divide-foreground/15 border-y border-foreground/20">
              <li className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-baseline">
                <div className="lg:col-span-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                    01 · 74.5% Under 35 · 19.4% NEETs
                  </div>
                  <h3 className="mt-1.5 font-black tracking-[-0.025em] text-2xl text-foreground">
                    Youth &amp; NEETs
                  </h3>
                </div>
                <div className="lg:col-span-8 space-y-3 font-serif text-[17.5px] md:text-[18.5px] leading-[1.62] text-foreground/80">
                  <p>
                    Young people under 35 make up{' '}
                    <strong className="font-semibold text-foreground">74.5% of Sierra Leone’s population</strong>, and more than half of MoCTI’s respondents fall between ages 20 and 29. Across the country,{' '}
                    <strong className="font-semibold text-foreground">70% of youth face structural unemployment</strong>, while{' '}
                    <strong className="font-semibold text-foreground">19.4% of the surveyed sample are NEETs</strong> (Not in Education, Employment, or Training). School and university ICT courses teach classroom theory far removed from paid client briefs.
                  </p>
                  <p>
                    Data entry, micro-tasking, chat support, basic social-media management, and location-based gigs (driving, plumbing, delivery, trades) open an early rung, paired with upskilling past automated work. Durable global pay sits in front-end web development, graphic design, and specialized digital marketing (SEO, SEM, paid social). Programmes bridge school to earnings through{' '}
                    <strong className="font-semibold text-accent">
                      portfolio-led curricula co-designed with platforms and impact-sourcing employers, shared regional BYOD Gig Campuses with backup power and fiber, and practical gig finance training
                    </strong>{' '}
                    covering pricing, invoicing, negotiation, and mobile-money tax.
                  </p>
                </div>
              </li>

              <li className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-baseline">
                <div className="lg:col-span-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                    02 · 30.7% of Surveyed Sample
                  </div>
                  <h3 className="mt-1.5 font-black tracking-[-0.025em] text-2xl text-foreground">
                    Women
                  </h3>
                </div>
                <div className="lg:col-span-8 space-y-3 font-serif text-[17.5px] md:text-[18.5px] leading-[1.62] text-foreground/80">
                  <p>
                    Women made up{' '}
                    <strong className="font-semibold text-foreground">30.7% of MoCTI’s survey sample</strong>. Unpaid{' '}
                    <strong className="font-semibold text-foreground">
                      domestic care loads, school dropout, early marriage and pregnancy, unequal access to devices and credit, and online harassment
                    </strong>{' '}
                    push women out of digital work or hold them inside low-paid tasks.
                  </p>
                  <p>
                    Flexible chat support, micro-tasking, app-dispatched driving and hairdressing, and online sales of crafts and handmade goods fit household schedules and put direct earnings in the hands of local women artisans. Reaching higher-rate digital roles depends on{' '}
                    <strong className="font-semibold text-accent">
                      blended modular schedules (part-time, evening, and weekend slots), childcare and transport stipends, safe physical hubs backed by strict platform anti-harassment rules, women mentorship rings, and micro-finance tool grants
                    </strong>
                    .
                  </p>
                </div>
              </li>

              <li className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-baseline">
                <div className="lg:col-span-4">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                    03 · 11.4% of Surveyed Sample
                  </div>
                  <h3 className="mt-1.5 font-black tracking-[-0.025em] text-2xl text-foreground">
                    Persons with Disabilities (PWDs)
                  </h3>
                </div>
                <div className="lg:col-span-8 space-y-3 font-serif text-[17.5px] md:text-[18.5px] leading-[1.62] text-foreground/80">
                  <p>
                    Persons with disabilities accounted for{' '}
                    <strong className="font-semibold text-foreground">11.4% of surveyed respondents</strong>. Remote gig platforms bypass the physical mobility barriers of office buildings, yet{' '}
                    <strong className="font-semibold text-foreground">
                      social stigma, websites that break screen readers, uncaptioned lessons, and costly assistive hardware
                    </strong>{' '}
                    still block entry. Rural residents face dual physical and digital exclusion.
                  </p>
                  <p>
                    Accessible chat-based customer service and data entry become viable across visual, hearing, and motor impairments once programmes design for access on day one. MoCTI recommends{' '}
                    <strong className="font-semibold text-accent">
                      co-designing curricula with Disabled Peoples Organizations (DPOs) and SLePDA under Universal Design for Learning (screen readers, captions, sign language, and large print), subsidizing assistive gear and customized secure devices, and pairing accessible hubs with employer anti-stigma campaigns
                    </strong>
                    .
                  </p>
                </div>
              </li>
            </ol>

            {/* Calm Pure-Text Blueprint: MoCTI's 4 Universal Programme Pillars (§4.1.1–4.1.4) */}
            <div className="mt-16 md:mt-20">
              <div className="max-w-3xl">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/50">
                  §4.1 · Four-Part Blueprint for Inclusive Gig Programmes (PDF pp. 37–39)
                </div>
                <p className="mt-2 font-serif text-base text-foreground/65 leading-relaxed">
                  MoCTI recommends that ministries, donors, NGOs, and training hubs running digital-livelihood cohorts in Sierra Leone deliver four connected layers in sequence:
                </p>
              </div>

              <ol className="mt-5 divide-y divide-foreground/12 border-y border-foreground/12">
                {report.programmePillars.map((pillar) => (
                  <li
                    key={pillar.num}
                    className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-10 items-baseline"
                  >
                    <div className="lg:col-span-4 flex items-baseline gap-3">
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-accent">
                        §{pillar.num}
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

            {/* Clean transition from Section 08 to Section 09 */}
            <div className="mt-20 pt-6 border-t border-foreground/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              <span>Section 08 of 11 · Youth, Women &amp; PWDs (PDF pp. 27–28, 37–39)</span>
              <span>Next ↓ System Readiness &amp; Existing Ecosystem</span>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 09 — SYSTEM READINESS & EXISTING ECOSYSTEM
            PDF pp. 32–36 (Table 3 Readiness Audit & §3.3 Ecosystem Actors)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="lg" className="border-t border-foreground/15">
          <Container size="wide">
            <div className="max-w-3xl">
              <Eyebrow tone="accent" size="sm">
                Section 09 · System Readiness &amp; Ecosystem (Table 3 &amp; §3.3)
              </Eyebrow>
              <h2 className="mt-4 font-black tracking-[-0.035em] leading-[0.98] text-4xl sm:text-5xl md:text-6xl">
                Infrastructure and labour laws lag behind Sierra Leone’s active local hubs.
              </h2>
              <p className="mt-5 font-serif text-lg md:text-xl text-foreground/70 leading-[1.58]">
                MoCTI’s Table 3 audit scores Sierra Leone’s physical infrastructure, legal framework, and social norms side by side, then maps the universities, hubs, NGOs, and telcos active on the ground.
              </p>
            </div>

            <div className="mt-12">
              <SystemReadinessSection
                labourLawScore={report.readiness.labourLawScore}
                ssaLabourAvg={report.readiness.ssaLabourAvg}
                decentWorkScore={report.readiness.decentWorkScore}
                pillars={report.readiness.pillars}
                ecosystem={report.readiness.ecosystem}
              />
            </div>

            {/* Clean transition from Section 09 to Section 10 */}
            <div className="mt-20 pt-6 border-t border-foreground/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              <span>Section 09 of 11 · System Readiness &amp; Ecosystem (PDF pp. 32–36)</span>
              <span>Next ↓ National Implementation Roadmap</span>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 10 — POLICY ROADMAP, PPPs & VALIDATION CONSENSUS
            PDF p. 6 (Fig 4), pp. 40–43 (§5 Policy & PPPs), p. 49 (Annex II)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="lg" className="border-t border-foreground/15">
          <Container size="wide">
            <div className="max-w-3xl">
              <Eyebrow tone="accent" size="sm">
                Section 10 · National Implementation Roadmap (Fig 4 &amp; §5)
              </Eyebrow>
              <h2 className="mt-4 font-black tracking-[-0.035em] leading-[0.98] text-4xl sm:text-5xl md:text-6xl">
                Pass legal reforms and expand hubs first while power and broadband scale.
              </h2>
              <p className="mt-5 font-serif text-lg md:text-xl text-foreground/70 leading-[1.58]">
                MoCTI’s four-phase roadmap puts statutory reforms and skills hubs in the short term so training and worker protections take hold while medium-term power, fiber, and device investments scale.
              </p>
            </div>

            <div className="mt-12">
              <PolicyRoadmapSection roadmap={report.policy.roadmap} />
            </div>

            {/* Clean transition from Section 10 to Section 11 */}
            <div className="mt-20 pt-6 border-t border-foreground/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
              <span>Section 10 of 11 · National Implementation Roadmap (PDF p. 6, pp. 40–43, p. 49)</span>
              <span>Section 11 ↓ Conclusion, Appendix &amp; Colophon</span>
            </div>
          </Container>
        </Section>

        {/* ═══════════════════════════════════════════════════════════
            SECTION 11 — CONCLUSION, COLLAPSIBLE APPENDIX & COLOPHON
            PDF pp. 7–8 (58 Acronyms), p. 44 (§6 Conclusion), pp. 45–46 (27 References)
            ═══════════════════════════════════════════════════════════ */}
        <Section pad="lg" className="border-t border-foreground/15 !pt-[6vh] md:!pt-[8vh]">
          <Container size="wide">
            {/* Closing Decision-Rule Banner (mirrors Community Survey 2026 closing callout) */}
            <Reveal>
              <div className="bg-accent text-background rounded-lg p-7 md:p-11">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-background/65">
                  §6 Conclusion · The Decision Rule (PDF p. 44)
                </p>
                <p className="mt-4 font-serif text-xl md:text-2xl leading-[1.52] max-w-[64ch]">
                  Digital gig work can build inclusive livelihoods for Sierra Leone’s youth, women, and persons with disabilities when{' '}
                  <strong className="font-semibold text-background">
                    affordable access, market-aligned skills, and statutory worker protections arrive together
                  </strong>
                  . Funding one pillar without the other two leaves workers facing steep data costs, fragmented training, and unadapted labour laws.
                </p>
              </div>
            </Reveal>

            {/* Collapsible Reference Appendix — native <details>, zero clutter until opened */}
            <div className="mt-14 md:mt-16 border-y border-foreground/15 divide-y divide-foreground/12">
              <details className="group py-5">
                <summary className="list-none cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/75 hover:text-accent transition-colors">
                  <span>Acronyms &amp; Abbreviations ({report.acronyms.length} terms · PDF pp. 7–8)</span>
                  <span className="text-foreground/40 group-open:rotate-45 transition-transform text-base leading-none">
                    +
                  </span>
                </summary>
                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5 border-t border-foreground/10 pt-5">
                  {report.acronyms.map(([abbr, full]) => (
                    <div key={abbr} className="grid grid-cols-[74px_1fr] gap-2 items-baseline">
                      <dt className="font-mono text-[11px] font-bold text-accent">{abbr}</dt>
                      <dd className="font-serif text-[13.5px] leading-snug text-foreground/75">{full}</dd>
                    </div>
                  ))}
                </dl>
              </details>

              <details className="group py-5">
                <summary className="list-none cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/75 hover:text-accent transition-colors">
                  <span>References &amp; Bibliography ({report.references.length} sources · PDF pp. 45–46)</span>
                  <span className="text-foreground/40 group-open:rotate-45 transition-transform text-base leading-none">
                    +
                  </span>
                </summary>
                <ol className="mt-6 space-y-2.5 border-t border-foreground/10 pt-5">
                  {report.references.map((ref, idx) => (
                    <li
                      key={ref}
                      className="grid grid-cols-[30px_1fr] gap-2 items-baseline"
                    >
                      <span className="font-mono text-[10px] tabular-nums text-foreground/40">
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
              <div className="mt-14 md:mt-20 grid gap-8 border-t border-foreground/15 pt-8 md:grid-cols-2 md:gap-16 md:pt-10">
                <div className="flex flex-col">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                    Source &amp; Attribution
                  </p>
                  <p className="mt-4 max-w-[54ch] font-serif text-base md:text-[17px] text-foreground/72 leading-[1.6]">
                    Based verbatim on the 49-page{' '}
                    <strong className="font-semibold text-foreground">
                      Gig Economy Feasibility Report (April 2025)
                    </strong>{' '}
                    commissioned by the{' '}
                    <strong className="font-semibold text-foreground">
                      Ministry of Communication, Technology &amp; Innovation (MoCTI), Government of Sierra Leone
                    </strong>{' '}
                    under the Sierra Leone Digital Transformation Project (SLDTP). The study combines 700+ regional surveys, 50+ key informant interviews, NatCA 2019–2023 telecom records, and Annex I World Bank and Cable.co.uk benchmarks. Formatted for readers and builders on Problem Bank.
                  </p>
                </div>

                <div className="md:text-right flex flex-col md:items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                      National Feasibility Study · April 2025
                    </p>
                    <div className="mt-4 font-serif leading-[1.25]">
                      <p className="text-lg md:text-xl italic text-foreground/55">
                        Ministry of Communication, Technology &amp; Innovation
                      </p>
                      <p className="text-lg md:text-xl font-bold text-accent">
                        Gig Economy Feasibility Report
                      </p>
                    </div>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                      SLDTP · Government of Sierra Leone · Problem Bank Edition
                    </p>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/library"
                      className="link-underline font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground/65 hover:text-accent transition-soft"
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

      <Footer />
    </main>
  );
}
