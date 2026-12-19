import { report as communityNeedsReport } from '@/data/reports/community-needs-assessment';
import { digitalIdentityReport } from '@/data/reports/digital-identity';
import { gigEconomyReport } from '@/data/reports/gig-economy-feasibility';
import {
  SAMPLE_LIBRARY_ENTRIES,
  type Origin,
  type SampleLibraryEntry,
} from '@/data/sampleLibraryEntries';
import { UPCOMING_REPORTS } from '@/data/upcomingReports';
import { SECTORS, URGENCY_LABELS, type Sector, type UrgencyKey } from '@/lib/enums';
import { getSiteOrigin } from '@/lib/site';

export interface PublicHeadlineStat {
  key: string;
  stat: string;
  note: string;
  benchmarkLabel?: string;
}

export interface PublicLibrarySummary {
  id: string;
  slug: string;
  title: string;
  summary: string;
  sector: Sector;
  urgency: UrgencyKey;
  urgencyLabel: string;
  origin: Origin;
  publishedAt: string;
  url: string;
  apiUrl: string;
  hasStructuredReport: boolean;
  headline: PublicHeadlineStat[];
  kitUrl: string | null;
  demoUrl: string | null;
  infographicUrl: string | null;
}

export interface PublicUpcomingReport {
  id: string;
  title: string;
  summary: string;
  sector: Sector;
  urgency: UrgencyKey;
  urgencyLabel: string;
  subscribeEndpoint: string;
  pageUrl: string;
}

export interface PublicCitation {
  title: string;
  organization: string;
  date: string;
  status: string;
  url: string;
}

interface StructuredReportRecord {
  slug: string;
  organization: string;
  date: string;
  status: string;
  headline: PublicHeadlineStat[];
  data: Record<string, unknown>;
  toMarkdown: (canonicalUrl: string) => string;
}

type MarkedSegment = string | { mark: string };

function flattenSegments(segments: ReadonlyArray<MarkedSegment>): string {
  return segments.map((part) => (typeof part === 'string' ? part : part.mark)).join('');
}

/**
 * Convert curated HTML problem statements into plain text without truncation.
 */
export function htmlToPlainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function buildCommunityNeedsStructured(): StructuredReportRecord {
  const headline: PublicHeadlineStat[] = communityNeedsReport.headline.map((h) => ({
    key: h.key,
    stat: h.stat,
    note: h.note,
  }));

  const data = {
    slug: communityNeedsReport.slug,
    eyebrow: communityNeedsReport.eyebrow,
    title: communityNeedsReport.title,
    status: communityNeedsReport.status,
    date: communityNeedsReport.date,
    base: communityNeedsReport.base,
    lede: communityNeedsReport.lede,
    headline,
    sample: communityNeedsReport.sample,
    method: communityNeedsReport.method,
    problemsNamedPct: {
      scope: 'Four marginalised Freetown communities (n=476; multiple answers allowed)',
      items: communityNeedsReport.problemsNamed.map(({ label, value }) => ({ label, pct: value })),
    },
    supportRequestedPct: {
      scope: 'Four marginalised Freetown communities (n=476; multiple answers allowed)',
      items: communityNeedsReport.supportRequested.map(({ label, value }) => ({ label, pct: value })),
    },
    waterChain: communityNeedsReport.waterChain,
    communityProblemsPct: {
      unit: 'percent within community',
      categories: communityNeedsReport.communityProblems.categories,
      series: communityNeedsReport.communityProblems.series.map(({ name, n, values }) => ({
        name,
        n,
        values,
      })),
    },
    freeTextInfrastructure: {
      scope: 'Respondents who wrote in an infrastructure ask (n=118)',
      items: communityNeedsReport.freeText.map(({ label, value, count }) => ({
        label,
        pct: value,
        count,
      })),
    },
    studentsVsCommunitiesPct: {
      unit: 'percent within group',
      categories: communityNeedsReport.studentsVsCommunities.categories,
      series: communityNeedsReport.studentsVsCommunities.series.map(({ name, n, values }) => ({
        name,
        n,
        values,
      })),
    },
    students: {
      title: communityNeedsReport.students.title,
      dek: communityNeedsReport.students.dek,
      notes: communityNeedsReport.students.notes.map(({ headline: noteHeadline, body }) => ({
        headline: noteHeadline,
        body,
      })),
      quotes: communityNeedsReport.students.quotes,
    },
    barriersToServiceUse: {
      unit: 'mentions across survey responses',
      items: communityNeedsReport.barriers.map(({ label, value }) => ({ label, mentions: value })),
    },
    trust: communityNeedsReport.trust,
    preferredReachChannelsPct: communityNeedsReport.reach.map(({ label, value }) => ({
      label,
      pct: value,
    })),
    leaderConversations: {
      title: communityNeedsReport.leaderConversations.title,
      note: communityNeedsReport.leaderConversations.note,
      entries: communityNeedsReport.leaderConversations.entries.map((entry) => ({
        community: entry.community,
        summary: flattenSegments(entry.body),
      })),
    },
    leaderProposals: {
      title: communityNeedsReport.leaderProposals.title,
      note: communityNeedsReport.leaderProposals.note,
      entries: communityNeedsReport.leaderProposals.entries.map((entry) => ({
        heading: entry.heading,
        summary: flattenSegments(entry.body),
      })),
      reachNote: communityNeedsReport.leaderProposals.reachNote.join(' '),
    },
    recommendations: communityNeedsReport.recommendations.map(({ headline: recHeadline, body }) => ({
      headline: recHeadline,
      body,
    })),
    waterChainNote: communityNeedsReport.waterChainNote.body,
    colophon: {
      methodologyNote: communityNeedsReport.colophon.leftBody,
      brandLine: communityNeedsReport.colophon.brandLine,
      statusNote: communityNeedsReport.colophon.rightTitle.join(' · '),
    },
  };

  const toMarkdown = (canonicalUrl: string): string => {
    const lines: string[] = [
      `## ${communityNeedsReport.title}`,
      '',
      `- **Slug:** \`${communityNeedsReport.slug}\``,
      `- **Source:** ${communityNeedsReport.eyebrow}`,
      `- **Date:** ${communityNeedsReport.date} (${communityNeedsReport.status})`,
      `- **URL:** ${canonicalUrl}`,
      '',
      communityNeedsReport.lede,
      '',
      '### Headline Findings',
      ...headline.map((h) => `- **${h.key}:** ${h.stat} — ${h.note}`),
      '',
      '### Sample & Methodology',
      `- Total valid responses: ${communityNeedsReport.sample.total} (Four communities: ${communityNeedsReport.sample.communities}, FBC students: ${communityNeedsReport.sample.students}, On-campus residents: ${communityNeedsReport.sample.campus}; Age < 36: ${communityNeedsReport.sample.under36}; Gender split: ${communityNeedsReport.sample.genderSplit})`,
      ...communityNeedsReport.method.paragraphs.map((p) => `- ${p}`),
      `- Method note: ${communityNeedsReport.method.note}`,
      '',
      '### Problems Named (Four Communities, n=476)',
      ...communityNeedsReport.problemsNamed.map((b) => `- ${b.label}: ${b.value}%`),
      '',
      '### Support Requested (Four Communities, n=476)',
      ...communityNeedsReport.supportRequested.map((b) => `- ${b.label}: ${b.value}%`),
      '',
      '### Unprompted Infrastructure Requests (Free-Text, n=118)',
      ...communityNeedsReport.freeText.map((f) => `- ${f.label}: ${f.value}% (${f.count})`),
      '',
      '### Problem Prevalence by Community (% within community)',
      `| Community | n | ${communityNeedsReport.communityProblems.categories.join(' | ')} |`,
      `| --- | --- | ${communityNeedsReport.communityProblems.categories.map(() => '---').join(' | ')} |`,
      ...communityNeedsReport.communityProblems.series.map(
        (s) => `| ${s.name} | ${s.n} | ${s.values.map((v) => `${v}%`).join(' | ')} |`,
      ),
      '',
      '### The Water Chain',
      `- Sequence: ${communityNeedsReport.waterChain.steps.join(' -> ')} -> ${communityNeedsReport.waterChain.outcomes.join('; ')}`,
      ...communityNeedsReport.waterChain.quotes.map((q) => `- "${q.text}" — ${q.who}`),
      '',
      '### Fourah Bay College Students vs Marginalised Communities (%)',
      `| Group | n | ${communityNeedsReport.studentsVsCommunities.categories.join(' | ')} |`,
      `| --- | --- | ${communityNeedsReport.studentsVsCommunities.categories.map(() => '---').join(' | ')} |`,
      ...communityNeedsReport.studentsVsCommunities.series.map(
        (s) => `| ${s.name} | ${s.n} | ${s.values.map((v) => `${v}%`).join(' | ')} |`,
      ),
      ...communityNeedsReport.students.notes.map((n) => `- **${n.headline}** ${n.body}`),
      ...communityNeedsReport.students.quotes.map((q) => `- "${q.text}" — ${q.who}`),
      '',
      '### Barriers to Using a New Service (Mentions) & Trust Caveat',
      ...communityNeedsReport.barriers.map((b) => `- ${b.label}: ${b.value} mentions`),
      `- ${communityNeedsReport.trust.intro}`,
      `- **${communityNeedsReport.trust.warning.eyebrow}:** ${communityNeedsReport.trust.warning.body}`,
      ...communityNeedsReport.trust.quotes.map((q) => `- "${q.text}" — ${q.who}`),
      '',
      '### Preferred Communication Channels',
      ...communityNeedsReport.reach.map((r) => `- ${r.label}: ${r.value}%`),
      `- ${communityNeedsReport.leaderProposals.reachNote.join(' ')}`,
      '',
      '### Community Leader Conversations',
      communityNeedsReport.leaderConversations.note,
      ...communityNeedsReport.leaderConversations.entries.map(
        (e) => `- **${e.community}:** ${flattenSegments(e.body)}`,
      ),
      '',
      '### Community Leader Proposals',
      ...communityNeedsReport.leaderProposals.entries.map(
        (e) => `- **${e.heading}:** ${flattenSegments(e.body)}`,
      ),
      '',
      '### Recommendations',
      ...communityNeedsReport.recommendations.map(
        (rec, idx) => `${idx + 1}. **${rec.headline}** ${rec.body}`,
      ),
      '',
      `- **Water-chain framing note:** ${communityNeedsReport.waterChainNote.body}`,
      `- **Methodology & base:** ${communityNeedsReport.colophon.leftBody}`,
    ];
    return lines.join('\n');
  };

  return {
    slug: communityNeedsReport.slug,
    organization: 'Christex Foundation',
    date: communityNeedsReport.date,
    status: communityNeedsReport.status,
    headline,
    data,
    toMarkdown,
  };
}

function buildGigEconomyStructured(): StructuredReportRecord {
  const headline: PublicHeadlineStat[] = gigEconomyReport.headline.map((h) => ({
    key: h.key,
    stat: h.stat,
    note: h.note,
    ...(h.benchmarkLabel ? { benchmarkLabel: h.benchmarkLabel } : {}),
  }));

  const data = {
    slug: gigEconomyReport.slug,
    eyebrow: gigEconomyReport.eyebrow,
    programme: gigEconomyReport.programme,
    title: gigEconomyReport.title,
    date: gigEconomyReport.date,
    status: gigEconomyReport.status,
    lede: gigEconomyReport.lede,
    headline,
    capacitySteps: gigEconomyReport.capacitySteps.map(
      ({ id, eyebrow, pct, display, headline: stepHeadline, body, source }) => ({
        id,
        eyebrow,
        pct,
        display,
        headline: stepHeadline,
        body,
        source,
      }),
    ),
    sample: {
      surveyed: gigEconomyReport.sample.surveyed,
      kiis: gigEconomyReport.sample.kiis,
      regionsCount: gigEconomyReport.sample.regionsCount,
      womenPct: gigEconomyReport.sample.womenPct,
      menPct: gigEconomyReport.sample.menPct,
      pwdPct: gigEconomyReport.sample.pwdPct,
      nonPwdPct: gigEconomyReport.sample.nonPwdPct,
      neetPct: gigEconomyReport.sample.neetPct,
      studentsPct: gigEconomyReport.sample.studentsPct,
      medianAge: gigEconomyReport.sample.medianAge,
      peakCohort: gigEconomyReport.sample.peakCohort,
      benchmarks: gigEconomyReport.sample.benchmarks,
      ecowasCompare: gigEconomyReport.sample.ecowasCompare,
      deskSources: gigEconomyReport.sample.deskSources,
      methods: gigEconomyReport.sample.methods,
      regions: gigEconomyReport.sample.regions.map(
        ({ name, shortName, medianApprox, medianAge, minAge, maxAge, range, hubs, note }) => ({
          name,
          shortName,
          medianApprox,
          medianAge,
          minAge,
          maxAge,
          range,
          hubs,
          note,
        }),
      ),
      limitations: gigEconomyReport.sample.limitations,
    },
    globalMarket: gigEconomyReport.globalMarket,
    natca: gigEconomyReport.natca,
    // Annex I ranks are preserved verbatim from PDF p. 43 — never re-sorted.
    annexI: gigEconomyReport.annexI,
    aiImpact: gigEconomyReport.aiImpact,
    aiMitigations: gigEconomyReport.aiMitigations,
    advantages: gigEconomyReport.advantages,
    niches: gigEconomyReport.niches,
    demandOrgs: gigEconomyReport.demandOrgs,
    cohorts: gigEconomyReport.cohorts,
    programmePillars: gigEconomyReport.programmePillars,
    readiness: {
      labourLawScore: gigEconomyReport.readiness.labourLawScore,
      ssaLabourAvg: gigEconomyReport.readiness.ssaLabourAvg,
      decentWorkScore: gigEconomyReport.readiness.decentWorkScore,
      pillars: gigEconomyReport.readiness.pillars.map(({ pillar, verdict, rows }) => ({
        pillar,
        verdict,
        rows,
      })),
      ecosystem: gigEconomyReport.readiness.ecosystem,
    },
    policy: gigEconomyReport.policy,
    acronyms: gigEconomyReport.acronyms.map(([acronym, meaning]) => ({ acronym, meaning })),
    references: gigEconomyReport.references,
  };

  const toMarkdown = (canonicalUrl: string): string => {
    const lines: string[] = [
      `## ${gigEconomyReport.title}`,
      '',
      `- **Slug:** \`${gigEconomyReport.slug}\``,
      `- **Source:** ${gigEconomyReport.eyebrow} (${gigEconomyReport.programme})`,
      `- **Date:** ${gigEconomyReport.date} (${gigEconomyReport.status})`,
      `- **URL:** ${canonicalUrl}`,
      '',
      gigEconomyReport.lede,
      '',
      '### Headline Figures',
      ...headline.map(
        (h) => `- **${h.key}:** ${h.stat} — ${h.note}${h.benchmarkLabel ? ` (Benchmark: ${h.benchmarkLabel})` : ''}`,
      ),
      '',
      '### Digital Capacity Funnel',
      ...gigEconomyReport.capacitySteps.map(
        (s) => `- **${s.eyebrow} (${s.display}):** ${s.headline} ${s.body} [${s.source}]`,
      ),
      '',
      '### Study Methodology, Sample & Five Regions',
      `- Sample: ${gigEconomyReport.sample.surveyed} surveys, ${gigEconomyReport.sample.kiis} KIIs, ${gigEconomyReport.sample.regionsCount} regions (Women: ${gigEconomyReport.sample.womenPct}%, Men: ${gigEconomyReport.sample.menPct}%, PWDs: ${gigEconomyReport.sample.pwdPct}%, NEETs: ${gigEconomyReport.sample.neetPct}%, Students: ${gigEconomyReport.sample.studentsPct}%, Median age: ${gigEconomyReport.sample.medianAge}, Peak cohort: ${gigEconomyReport.sample.peakCohort})`,
      `- Comparative benchmarks: ${gigEconomyReport.sample.benchmarks.join(', ')}; ECOWAS connectivity peers: ${gigEconomyReport.sample.ecowasCompare.join(', ')}`,
      ...gigEconomyReport.sample.regions.map(
        (r) => `- **${r.name}** (median ${r.medianApprox}, ages ${r.range}; hubs: ${r.hubs}): ${r.note}`,
      ),
      '- **Study limitations:**',
      ...gigEconomyReport.sample.limitations.map((l) => `  - ${l}`),
      '',
      '### Global Gig Market Trajectory',
      `- 2024 global market: $${gigEconomyReport.globalMarket.y2024}B (MEA 2024: $${gigEconomyReport.globalMarket.mea2024}B) -> 2031 projection: $${gigEconomyReport.globalMarket.y2031}B (${gigEconomyReport.globalMarket.cagr}% CAGR; US/EU worker participation: ${gigEconomyReport.globalMarket.usEuShare}).`,
      ...gigEconomyReport.globalMarket.platformTypes.map(
        (p) => `- **${p.name}** (${p.examples}): ${p.model}`,
      ),
      '',
      '### NatCA Connectivity Records (2019–2023)',
      '| Year | Mobile Telephony (k) | Mobile Internet (k) | Penetration (%) |',
      '| --- | --- | --- | --- |',
      ...gigEconomyReport.natca.mobileTelephonyK.map((row) => {
        const net = gigEconomyReport.natca.mobileInternetK.find((r) => r.year === row.year);
        const pen = gigEconomyReport.natca.penetrationPct.find((r) => r.year === row.year);
        return `| ${row.year} | ${row.total} | ${net?.total ?? '—'} | ${pen ? `${pen.market}%` : '—'} |`;
      }),
      '',
      '### West Africa Mobile Data Affordability (Annex I — Verbatim Ranks)',
      '| Rank | Country | Cost/GB (USD) | Annual GNI (USD) | % Monthly GNI |',
      '| --- | --- | --- | --- | --- |',
      ...gigEconomyReport.annexI.map(
        (c) =>
          `| ${c.rank} | ${c.isSierraLeone ? `**${c.country}**` : c.country} | $${c.costUsd.toFixed(2)} | $${c.gniUsd} | ${c.pctMonthlyGni.toFixed(2)}% |`,
      ),
      '',
      '### AI Exposure & Sierra Leone Competitive Advantages / Niches',
      ...gigEconomyReport.aiImpact.map((a) => `- **${a.label} (${a.exposure} exposure):** ${a.note}`),
      '- **Competitive advantages:**',
      ...gigEconomyReport.advantages.map((a) => `  - **${a.title}:** ${a.body}`),
      '- **High-potential niches:**',
      ...gigEconomyReport.niches.map((n) => `  - **${n.title}:** ${n.body}`),
      '',
      '### Target Beneficiaries & Programme Design',
      ...gigEconomyReport.cohorts.map(
        (c) =>
          `- **${c.name} (${c.stat}):** ${c.story} Key enablers: ${c.enablers.join('; ')}.`,
      ),
      ...gigEconomyReport.programmePillars.map(
        (p) => `- **Pillar ${p.num} — ${p.title}:** ${p.body}`,
      ),
      '',
      '### System Readiness Assessment',
      `- Labour law score: ${gigEconomyReport.readiness.labourLawScore}/100 (SSA avg ${gigEconomyReport.readiness.ssaLabourAvg}/100); Decent work score: ${gigEconomyReport.readiness.decentWorkScore}/100.`,
      ...gigEconomyReport.readiness.pillars.flatMap((pillar) => [
        `- **${pillar.pillar} (Verdict: ${pillar.verdict}):**`,
        ...pillar.rows.map((r) => `  - *${r.item}:* ${r.status} Action: ${r.action}`),
      ]),
      '',
      '### Policy Roadmap & Public-Private Partnerships',
      ...gigEconomyReport.policy.roadmap.map(
        (step) => `- **Step ${step.step} (${step.horizon} — ${step.title}):** ${step.items.join('; ')}.`,
      ),
      '- **Key PPPs:**',
      ...gigEconomyReport.policy.ppps.map((ppp) => `  - **${ppp.title}:** ${ppp.body}`),
    ];
    return lines.join('\n');
  };

  return {
    slug: gigEconomyReport.slug,
    organization: 'Ministry of Communication, Technology & Innovation (MoCTI), Government of Sierra Leone',
    date: gigEconomyReport.date,
    status: gigEconomyReport.status,
    headline,
    data,
    toMarkdown,
  };
}

function buildDigitalIdentityStructured(): StructuredReportRecord {
  const headline: PublicHeadlineStat[] = digitalIdentityReport.headline.map((h) => ({
    key: h.key,
    stat: h.stat,
    note: h.note,
  }));

  const data = {
    slug: digitalIdentityReport.slug,
    eyebrow: digitalIdentityReport.eyebrow,
    programme: digitalIdentityReport.programme,
    title: digitalIdentityReport.title,
    date: digitalIdentityReport.date,
    status: digitalIdentityReport.status,
    lede: digitalIdentityReport.lede,
    headline,
    context: digitalIdentityReport.context,
    legal: digitalIdentityReport.legal,
    institutions: digitalIdentityReport.institutions,
    journeys: digitalIdentityReport.journeys,
    architecture: digitalIdentityReport.architecture,
    publicSystems: digitalIdentityReport.publicSystems,
    exclusion: {
      fees: digitalIdentityReport.exclusion.fees.map(({ service, localFee, usdApprox, note }) => ({
        service,
        localFee,
        usdApprox,
        note,
      })),
      barriers: digitalIdentityReport.exclusion.barriers,
    },
    sectors: digitalIdentityReport.sectors,
    roadmap: digitalIdentityReport.roadmap,
    acronyms: digitalIdentityReport.acronyms.map(([acronym, meaning]) => ({ acronym, meaning })),
    references: digitalIdentityReport.references,
    colophon: digitalIdentityReport.colophon,
  };

  const toMarkdown = (canonicalUrl: string): string => {
    const c = digitalIdentityReport.context;
    const lines: string[] = [
      `## ${digitalIdentityReport.title}`,
      '',
      `- **Slug:** \`${digitalIdentityReport.slug}\``,
      `- **Source:** ${digitalIdentityReport.eyebrow} (${digitalIdentityReport.programme})`,
      `- **Date:** ${digitalIdentityReport.date} (${digitalIdentityReport.status})`,
      `- **URL:** ${canonicalUrl}`,
      '',
      digitalIdentityReport.lede,
      '',
      '### Headline Figures',
      ...headline.map((h) => `- **${h.key}:** ${h.stat} — ${h.note}`),
      '',
      '### Coverage Reality & Annex 3 Raw NCRA 2024 Data',
      `- Population (2023 UN): ${c.population2023.toLocaleString('en-US')} (Female: ${c.populationFemale.toLocaleString('en-US')}, Male: ${c.populationMale.toLocaleString('en-US')})`,
      `- Valid Citizen NINs (deduplicated): ${c.citizenNins.toLocaleString('en-US')} (73% Findex admin coverage)`,
      `- Total NCRA Records: ${c.totalRecords.toLocaleString('en-US')} (Female: ${c.totalRecordsFemale.toLocaleString('en-US')}, Male: ${c.totalRecordsMale.toLocaleString('en-US')}); Duplicates: ${c.duplicates.toLocaleString('en-US')}; Non-citizens: ${c.nonCitizens.total.toLocaleString('en-US')}`,
      `- Post-2023 Valid National ID Cards: ${c.nidCards.total.toLocaleString('en-US')} (Female: ${c.nidCards.female.toLocaleString('en-US')}, Male: ${c.nidCards.male.toLocaleString('en-US')}); ECOWAS Cards: ${c.ecowasCards.total.toLocaleString('en-US')} (Female: ${c.ecowasCards.female.toLocaleString('en-US')}, Male: ${c.ecowasCards.male.toLocaleString('en-US')})`,
      ...c.ageBrackets.map(
        (b) =>
          `- **${b.label}** (${b.capture}): ${b.total.toLocaleString('en-US')} (F: ${b.female.toLocaleString('en-US')}, M: ${b.male.toLocaleString('en-US')})`,
      ),
      `- ${c.genderNote}`,
      ...c.methodologies.map((m) => `- **${m.source} (${m.metric}):** ${m.value} — ${m.basis}. ${m.note}`),
      '',
      '### Legal Gap Audit (23 Global Good Practices — Table 3 & Annex 2)',
      `- 2016 Civil Registration Act: 3 Fully Reflected, 6 Partially Reflected, 14 Not Reflected.`,
      `- If Proposed Amendments Pass: 6 Fully Reflected, 3 Partially Reflected, 1 Not Reflected (Independent Institutional Oversight), 13 No Amendment Proposed.`,
      ...digitalIdentityReport.legal.indicators.map(
        (i) =>
          `- **${i.code} [${i.pillar}] ${i.practice}:** 2016=${i.status2016}, Amended=${i.statusAmended}. Gap: ${i.remainingGap}`,
      ),
      '',
      '### Ten Public Identity Systems',
      ...digitalIdentityReport.publicSystems.map(
        (s) => `- **${s.name} (${s.agency} · ${s.integration}):** ${s.scale}. ${s.detail} Gap: ${s.risk}`,
      ),
      '',
      '### Fees & Exclusion Barriers',
      ...digitalIdentityReport.exclusion.fees.map(
        (f) => `- **${f.service}:** ${f.localFee} (${f.usdApprox}) — ${f.note}`,
      ),
      ...digitalIdentityReport.exclusion.barriers.map(
        (b) => `- **${b.title} (${b.stat}):** ${b.body}`,
      ),
      '',
      '### Priority Sector Use Cases',
      ...digitalIdentityReport.sectors.map(
        (sec) => `- **${sec.label}:** ${sec.headline} ${sec.lede} Momentum: ${sec.momentum}`,
      ),
      '',
      '### Actionable Roadmap (41 Recommendations — Table 9 & §5.1–5.4)',
      ...digitalIdentityReport.roadmap.recommendations.map(
        (r) =>
          `- **REC-${String(r.num).padStart(2, '0')} [Goal ${r.goalNum} · ${r.priority} · ${r.timeframe}]:** ${r.text}`,
      ),
    ];
    return lines.join('\n');
  };

  return {
    slug: digitalIdentityReport.slug,
    organization: 'World Bank (ID4D) in collaboration with MoCTI, NCRA & SLDTP',
    date: digitalIdentityReport.date,
    status: digitalIdentityReport.status,
    headline,
    data,
    toMarkdown,
  };
}

const STRUCTURED_REPORTS: Record<string, StructuredReportRecord> = {
  [communityNeedsReport.slug]: buildCommunityNeedsStructured(),
  [gigEconomyReport.slug]: buildGigEconomyStructured(),
  [digitalIdentityReport.slug]: buildDigitalIdentityStructured(),
};

function sortPublishedEntries(entries: SampleLibraryEntry[]): SampleLibraryEntry[] {
  return [...entries].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function resolveSectorParam(raw: string | null): Sector | null | 'invalid' {
  if (!raw || !raw.trim()) return null;
  const target = raw.trim().toLowerCase();
  const match = SECTORS.find((sector) => sector.toLowerCase() === target);
  return match ?? 'invalid';
}

export function resolveUrgencyParam(raw: string | null): UrgencyKey | null | 'invalid' {
  if (!raw || !raw.trim()) return null;
  const target = raw.trim().toLowerCase();
  const keys = Object.keys(URGENCY_LABELS) as UrgencyKey[];
  const match = keys.find((key) => key.toLowerCase() === target);
  return match ?? 'invalid';
}

function serializeLibrarySummary(
  entry: SampleLibraryEntry,
  siteOrigin: string,
): PublicLibrarySummary {
  const structured = STRUCTURED_REPORTS[entry.slug];
  return {
    id: entry.id,
    slug: entry.slug,
    title: entry.title,
    summary: htmlToPlainText(entry.problemStatement),
    sector: entry.sector,
    urgency: entry.urgency,
    urgencyLabel: URGENCY_LABELS[entry.urgency],
    origin: entry.origin,
    publishedAt: entry.publishedAt,
    url: `${siteOrigin}/library/${entry.slug}`,
    apiUrl: `${siteOrigin}/api/library/${entry.slug}`,
    hasStructuredReport: Boolean(structured),
    headline: structured ? structured.headline : [],
    kitUrl: entry.kitUrl,
    demoUrl: entry.demoUrl,
    infographicUrl: entry.infographicUrl,
  };
}

function serializeUpcomingReport(
  report: (typeof UPCOMING_REPORTS)[number],
  siteOrigin: string,
): PublicUpcomingReport {
  return {
    id: report.id,
    title: report.title,
    summary: report.summary,
    sector: report.sector,
    urgency: report.urgency,
    urgencyLabel: URGENCY_LABELS[report.urgency],
    subscribeEndpoint: `${siteOrigin}/api/report-subscriptions`,
    pageUrl: `${siteOrigin}/library`,
  };
}

function matchesSearchTokens(haystack: string, tokens: string[]): boolean {
  if (tokens.length === 0) return true;
  const lower = haystack.toLowerCase();
  return tokens.every((token) => lower.includes(token));
}

function entrySearchCorpus(entry: SampleLibraryEntry, siteOrigin: string): string {
  const structured = STRUCTURED_REPORTS[entry.slug];
  const parts = [
    entry.slug,
    entry.title,
    htmlToPlainText(entry.problemStatement),
    entry.sector,
    entry.urgency,
    URGENCY_LABELS[entry.urgency],
    entry.origin,
    entry.publishedAt,
  ];
  if (structured) {
    parts.push(structured.toMarkdown(`${siteOrigin}/library/${entry.slug}`));
  }
  return parts.join('\n');
}

export function getPublicLibraryCatalog(options: {
  sector?: Sector | null;
  urgency?: UrgencyKey | null;
  q?: string | null;
} = {}) {
  const siteOrigin = getSiteOrigin();
  const query = options.q?.trim() ?? '';
  const tokens = query ? query.toLowerCase().split(/\s+/).filter(Boolean) : [];

  const published = sortPublishedEntries(SAMPLE_LIBRARY_ENTRIES).filter((entry) => {
    if (options.sector && entry.sector !== options.sector) return false;
    if (options.urgency && entry.urgency !== options.urgency) return false;
    if (tokens.length > 0 && !matchesSearchTokens(entrySearchCorpus(entry, siteOrigin), tokens)) {
      return false;
    }
    return true;
  });

  const upcoming = UPCOMING_REPORTS.filter((report) => {
    if (options.sector && report.sector !== options.sector) return false;
    if (options.urgency && report.urgency !== options.urgency) return false;
    if (tokens.length > 0) {
      const corpus = [
        report.id,
        report.title,
        report.summary,
        report.sector,
        report.urgency,
        URGENCY_LABELS[report.urgency],
      ].join('\n');
      if (!matchesSearchTokens(corpus, tokens)) return false;
    }
    return true;
  });

  return {
    origin: siteOrigin,
    count: published.length,
    upcomingCount: upcoming.length,
    entries: published.map((entry) => serializeLibrarySummary(entry, siteOrigin)),
    upcoming: upcoming.map((report) => serializeUpcomingReport(report, siteOrigin)),
    filters: {
      availableSectors: [...SECTORS],
      availableUrgencies: Object.keys(URGENCY_LABELS) as UrgencyKey[],
      applied: {
        sector: options.sector ?? null,
        urgency: options.urgency ?? null,
        q: query || null,
      },
    },
    endpoints: {
      library: `${siteOrigin}/api/library`,
      entryTemplate: `${siteOrigin}/api/library/{slug}`,
      suggestions: `${siteOrigin}/api/suggestions`,
      reportSubscriptions: `${siteOrigin}/api/report-subscriptions`,
      health: `${siteOrigin}/api/health`,
      llmsTxt: `${siteOrigin}/llms.txt`,
      llmsFullTxt: `${siteOrigin}/llms-full.txt`,
    },
  };
}

export function getPublicLibraryDetail(rawSlug: string) {
  const siteOrigin = getSiteOrigin();
  const slug = rawSlug.trim().toLowerCase();
  const match = SAMPLE_LIBRARY_ENTRIES.find((entry) => entry.slug.toLowerCase() === slug);

  if (!match) {
    const upcomingMatch = UPCOMING_REPORTS.find((report) => report.id.toLowerCase() === slug);
    const availableSlugs = sortPublishedEntries(SAMPLE_LIBRARY_ENTRIES).map((e) => e.slug);
    const upcomingIds = UPCOMING_REPORTS.map((r) => r.id);
    return {
      found: false as const,
      payload: {
        error: 'Library entry not found.',
        slug: rawSlug,
        availableSlugs,
        upcomingIds,
        ...(upcomingMatch
          ? {
              upcomingMatch: serializeUpcomingReport(upcomingMatch, siteOrigin),
              hint: `This report is upcoming and not yet published. Ask the user to confirm before subscribing them via POST ${siteOrigin}/api/report-subscriptions with reportId "${upcomingMatch.id}".`,
            }
          : {
              hint: `Fetch GET ${siteOrigin}/api/library to list all published entries and upcoming reports.`,
            }),
      },
    };
  }

  const structured = STRUCTURED_REPORTS[match.slug];
  const summary = serializeLibrarySummary(match, siteOrigin);
  const citation: PublicCitation = {
    title: match.title,
    organization: structured?.organization ?? 'Christex Foundation',
    date: structured?.date ?? match.publishedAt,
    status: structured?.status ?? 'Published library entry',
    url: summary.url,
  };

  return {
    found: true as const,
    payload: {
      origin: siteOrigin,
      entry: summary,
      citation,
      report: structured ? structured.data : null,
    },
  };
}

export function buildLlmsTxt(): string {
  const siteOrigin = getSiteOrigin();
  const entries = sortPublishedEntries(SAMPLE_LIBRARY_ENTRIES);

  const lines: string[] = [
    '# Problem Bank',
    '',
    '> Public, evidence-backed research library documenting grounded societal, economic, and infrastructure problems in Sierra Leone, maintained by Christex Foundation.',
    '',
    '## API & Machine-Readable Endpoints',
    '',
    `- [Library Catalog API](${siteOrigin}/api/library): JSON list of all published entries and upcoming reports (supports \`?sector=\`, \`?urgency=\`, and \`?q=\` filters).`,
    `- Entry Detail API: \`${siteOrigin}/api/library/{slug}\` — full curated structured report data (headline stats, methodology, tables, benchmarks, quotes, recommendations, and citation metadata).`,
    `- [Full Markdown Digest](${siteOrigin}/llms-full.txt): Plain-Markdown digest of all published reports and upcoming reports for agents without JSON/shell access.`,
    `- [Health Check](${siteOrigin}/api/health): Application liveness JSON.`,
    '',
    '## Published Reports',
    '',
    ...entries.map((entry) => {
      const text = htmlToPlainText(entry.problemStatement);
      return `- [${entry.title}](${siteOrigin}/library/${entry.slug}) (\`${entry.slug}\`, ${entry.sector}, urgency: ${entry.urgency}, published ${entry.publishedAt}) — ${text} [JSON](${siteOrigin}/api/library/${entry.slug})`;
    }),
    '',
    '## Upcoming Reports',
    '',
    ...UPCOMING_REPORTS.map(
      (report) =>
        `- **${report.title}** (\`reportId: ${report.id}\`, ${report.sector}, urgency: ${report.urgency}) — ${report.summary} ([Library](${siteOrigin}/library))`,
    ),
    '',
    '## Interactive Write Endpoints (Human Confirmation Required)',
    '',
    `- \`POST ${siteOrigin}/api/suggestions\` — Submit a private topic suggestion to Christex Foundation (\`Content-Type: application/json\`, body: \`{ "topic": "...", "elaboration"?: "...", "name"?: "...", "email"?: "...", "phone"?: "..." }\`; rate limit: 5 requests / 10 minutes per IP).`,
    `- \`POST ${siteOrigin}/api/report-subscriptions\` — Subscribe an email for an upcoming report release alert (\`Content-Type: application/json\`, body: \`{ "email": "...", "reportId": "..." }\`; rate limit: 10 requests / 10 minutes per IP).`,
    '- Agents must preview the exact payload and obtain explicit user confirmation before sending any `POST` request.',
    '',
    '## Key Site Pages',
    '',
    `- [Home](${siteOrigin}/)`,
    `- [Library](${siteOrigin}/library)`,
    `- [Suggest a Topic](${siteOrigin}/suggest)`,
    `- [Terms & Privacy](${siteOrigin}/terms)`,
  ];

  return `${lines.join('\n')}\n`;
}

export function buildLlmsFullTxt(): string {
  const siteOrigin = getSiteOrigin();
  const entries = sortPublishedEntries(SAMPLE_LIBRARY_ENTRIES);

  const sections: string[] = [
    '# Problem Bank — Full Research Digest',
    '',
    `> Source: Christex Foundation Problem Bank (${siteOrigin})`,
    '> All figures below are drawn directly from published Problem Bank reports. Cite exact figures, sample sizes, dates, and canonical URLs when referencing this data.',
    '',
    '## Quick Index',
    '',
    ...entries.map(
      (entry) =>
        `- **${entry.title}** (\`${entry.slug}\`) — ${entry.sector} | Urgency: ${URGENCY_LABELS[entry.urgency]} | Published: ${entry.publishedAt} | Page: ${siteOrigin}/library/${entry.slug} | JSON: ${siteOrigin}/api/library/${entry.slug}`,
    ),
    '',
    '## Upcoming Reports',
    '',
    ...UPCOMING_REPORTS.map(
      (report) =>
        `- **${report.title}** (\`reportId: ${report.id}\`) — ${report.sector} | Urgency: ${URGENCY_LABELS[report.urgency]} — ${report.summary}`,
    ),
    '',
    '---',
    '',
  ];

  for (const entry of entries) {
    const canonicalUrl = `${siteOrigin}/library/${entry.slug}`;
    const structured = STRUCTURED_REPORTS[entry.slug];
    if (structured) {
      sections.push(structured.toMarkdown(canonicalUrl));
    } else {
      sections.push(
        [
          `## ${entry.title}`,
          '',
          `- **Slug:** \`${entry.slug}\``,
          `- **Sector:** ${entry.sector} | **Urgency:** ${URGENCY_LABELS[entry.urgency]} | **Origin:** ${entry.origin} | **Published:** ${entry.publishedAt}`,
          `- **URL:** ${canonicalUrl}`,
          '',
          htmlToPlainText(entry.problemStatement),
        ].join('\n'),
      );
    }
    sections.push('', '---', '');
  }

  sections.push(
    '## How to Suggest a Topic or Subscribe to Upcoming Reports',
    '',
    `- Suggest a topic online: ${siteOrigin}/suggest (or \`POST ${siteOrigin}/api/suggestions\` with JSON \`{ "topic", "elaboration"?, "name"?, "email"?, "phone"? }\` after explicit user confirmation).`,
    `- Subscribe for upcoming report alerts: ${siteOrigin}/library (or \`POST ${siteOrigin}/api/report-subscriptions\` with JSON \`{ "email", "reportId" }\` after explicit user confirmation).`,
    `- Terms & Privacy: ${siteOrigin}/terms`,
  );

  return `${sections.join('\n')}\n`;
}

export const PUBLIC_READ_CORS_HEADERS: HeadersInit = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Accept',
};
