'use client';

import { useEffect, useRef, useState } from 'react';
import type {
  AgeBracketRecord,
  CoverageMethodology,
} from '@/data/reports/digital-identity';

const CIVIC = '#2F3A2C';
const BRASS = '#6C7F8A';
const SIGNAL = '#D4662A';
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

function fmtMillions(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

/**
 * Section 02 Signature Visual — Coverage Cascade + Annex 3 Age/Gender Registry Ledger.
 * Mobile-first 1:1 HTML/CSS geometry so every raw NCRA 2024 count reads crisply on phones and desktop.
 */
export function CoveragePyramidExplorer({
  population2023,
  citizenNins,
  totalRecords,
  duplicates,
  nidCards,
  ecowasCards,
  ageBrackets,
  methodologies,
  genderNote,
}: {
  population2023: number;
  citizenNins: number;
  totalRecords: number;
  duplicates: number;
  nidCards: { readonly total: number; readonly female: number; readonly male: number };
  ecowasCards: { readonly total: number; readonly female: number; readonly male: number };
  ageBrackets: readonly AgeBracketRecord[];
  methodologies: readonly CoverageMethodology[];
  genderNote: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [activeStage, setActiveStage] = useState<string | null>(null);

  useEffect(() => {
    const mq =
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    if (mq?.matches) {
      setReduced(true);
      setInView(true);
      return;
    }
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const cascade = [
    {
      id: 'pop',
      label: 'Population (UN 2023)',
      count: population2023.toLocaleString('en-US'),
      pct: 100,
      pctLabel: '100%',
      color: 'rgba(22,19,14,0.42)',
      note: '4,385,407 female · 4,405,685 male (Annex 3 baseline)',
    },
    {
      id: 'records',
      label: 'Total NCRA Registry Records',
      count: totalRecords.toLocaleString('en-US'),
      pct: (totalRecords / population2023) * 100,
      pctLabel: '79.1%',
      color: '#46647B',
      note: 'Includes 527,061 duplicate records and 24,418 non-citizens.',
    },
    {
      id: 'nins',
      label: 'Valid Citizen NINs (Deduplicated)',
      count: citizenNins.toLocaleString('en-US'),
      pct: (citizenNins / population2023) * 100,
      pctLabel: '73.1%',
      color: CIVIC,
      note: 'Primary World Bank Findex administrative coverage figure (~73%).',
    },
    {
      id: 'dupes',
      label: 'Duplicate Records in System',
      count: duplicates.toLocaleString('en-US'),
      pct: (duplicates / population2023) * 100,
      pctLabel: '6.0%',
      color: BRASS,
      note: 'Created across 2017–2022 mass campaigns; worked manually by 3–4 NCRA staff.',
    },
    {
      id: 'cards',
      label: 'Valid National ID Cards (Post-2023)',
      count: nidCards.total.toLocaleString('en-US'),
      pct: Math.max(1.2, (nidCards.total / population2023) * 100),
      pctLabel: '5.2%',
      color: SIGNAL,
      note: 'Issued since Jan 2023 at 145 nLe ($6.33); all pre-2023 cards invalidated.',
    },
    {
      id: 'ecowas',
      label: 'ECOWAS Biometric Cards',
      count: ecowasCards.total.toLocaleString('en-US'),
      pct: 0.6,
      pctLabel: '0.1%',
      color: SIGNAL,
      note: '245 nLe citizen / 405 nLe non-citizen · 68.6% held by men.',
    },
  ];

  const maxBracket = Math.max(...ageBrackets.map((b) => b.total));

  const genderBars = [
    {
      label: 'Total NIN Registry',
      femalePct: 51.1,
      malePct: 48.9,
      counts: '3.56M F · 3.40M M',
      tone: CIVIC,
    },
    {
      label: 'Paid National ID Cards',
      femalePct: Number(((nidCards.female / nidCards.total) * 100).toFixed(1)),
      malePct: Number(((nidCards.male / nidCards.total) * 100).toFixed(1)),
      counts: '207.3K F · 248.3K M',
      tone: BRASS,
    },
    {
      label: 'Paid ECOWAS ID Cards',
      femalePct: Number(((ecowasCards.female / ecowasCards.total) * 100).toFixed(1)),
      malePct: Number(((ecowasCards.male / ecowasCards.total) * 100).toFixed(1)),
      counts: '3.6K F · 7.8K M',
      tone: SIGNAL,
    },
  ];

  return (
    <div ref={wrapRef} className="space-y-10 md:space-y-12">
      {/* 1. Population-to-Card Cascade */}
      <div className="border-t border-foreground/20 pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
            Annex 3 · Raw NCRA 2024 Registry Cascade
          </div>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
            Tap or hover any bar to inspect · Base: 8.79M pop.
          </span>
        </div>

        <ol className="mt-5 divide-y divide-foreground/10">
          {cascade.map((row, idx) => {
            const focused = activeStage === row.id;
            const dimmed = activeStage !== null && !focused;
            return (
              <li
                key={row.id}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setActiveStage(row.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') {
                    setActiveStage((cur) => (cur === row.id ? null : cur));
                  }
                }}
                onClick={() => setActiveStage((cur) => (cur === row.id ? null : row.id))}
                className="py-3.5 cursor-pointer transition-opacity duration-200"
                style={{ opacity: dimmed ? 0.42 : 1 }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-[14.5px] sm:text-[15px] text-foreground">
                    {row.label}
                  </span>
                  <div className="flex items-baseline gap-2.5 font-mono tabular-nums">
                    <span className="text-[12px] text-muted">{row.count}</span>
                    <span
                      className="text-[13px] font-bold min-w-[44px] text-right"
                      style={{ color: row.id === 'pop' ? 'var(--foreground)' : row.color }}
                    >
                      {row.pctLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-2 h-2.5 w-full bg-foreground/[0.07] overflow-hidden">
                  <div
                    className="h-full"
                    style={{
                      width: inView ? `${Math.min(100, row.pct)}%` : '0%',
                      backgroundColor: row.color,
                      transition: reduced ? 'none' : `width 780ms ${EASE} ${idx * 70}ms`,
                    }}
                  />
                </div>

                <p className="mt-1.5 font-serif text-[13.5px] sm:text-[14px] text-foreground/68 leading-snug">
                  {row.note}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* 2. Age-Bracket Breakdown + Gender Divergence Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-2">
        {/* Left 7 cols: Age & Biometric Capture Tier Breakdown */}
        <div className="lg:col-span-7">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
            Registry Records by Age &amp; Capture Tier (6.95M Records)
          </div>
          <p className="mt-2 font-serif text-[15px] text-foreground/72 leading-relaxed">
            Biometric depth steps up by age: age 5 holds biodata only, ages 6–11 add a facial photo, and 10-finger biometrics begin at age 12.
          </p>

          <ol className="mt-5 space-y-4">
            {ageBrackets.map((b, idx) => {
              const widthPct = (b.total / maxBracket) * 100;
              const fShare = ((b.female / b.total) * 100).toFixed(1);
              return (
                <li key={b.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-bold text-[14.5px] text-foreground">{b.label}</span>
                      <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        {b.capture}
                      </span>
                    </div>
                    <span className="font-mono text-[12px] font-bold tabular-nums text-foreground">
                      {fmtMillions(b.total)}
                    </span>
                  </div>

                  <div className="mt-1.5 h-3 w-full bg-foreground/[0.06] overflow-hidden">
                    <div
                      className="h-full flex"
                      style={{
                        width: inView ? `${widthPct}%` : '0%',
                        transition: reduced ? 'none' : `width 760ms ${EASE} ${idx * 75}ms`,
                      }}
                    >
                      <div
                        className="h-full"
                        style={{ width: `${fShare}%`, backgroundColor: CIVIC }}
                        title={`Female: ${b.female.toLocaleString('en-US')}`}
                      />
                      <div
                        className="h-full flex-1"
                        style={{ backgroundColor: 'rgba(47,58,44,0.45)' }}
                        title={`Male: ${b.male.toLocaleString('en-US')}`}
                      />
                    </div>
                  </div>

                  <div className="mt-1 flex items-center justify-between font-mono text-[10px] tabular-nums text-muted">
                    <span>Female {b.female.toLocaleString('en-US')} ({fShare}%)</span>
                    <span>Male {b.male.toLocaleString('en-US')}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Right 5 cols: The Paid-Card Gender Gap */}
        <div className="lg:col-span-5 lg:border-l lg:border-foreground/15 lg:pl-8">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4662A]">
            Where the Gender Gap Opens
          </div>
          <h3 className="mt-2 font-black tracking-[-0.025em] leading-[1.12] text-xl sm:text-2xl text-foreground">
            Free NINs reach parity — paid ID cards skew sharply male.
          </h3>

          <div className="mt-5 space-y-5">
            {genderBars.map((g, idx) => (
              <div key={g.label}>
                <div className="flex items-baseline justify-between gap-2 font-mono text-[10.5px]">
                  <span className="font-bold uppercase tracking-[0.12em] text-foreground">
                    {g.label}
                  </span>
                  <span className="text-muted tabular-nums">{g.counts}</span>
                </div>

                <div className="mt-1.5 h-5 w-full flex overflow-hidden font-mono text-[10px] font-bold tabular-nums">
                  <div
                    className="h-full flex items-center justify-start px-2 text-paper overflow-hidden"
                    style={{
                      width: inView ? `${g.femalePct}%` : '0%',
                      backgroundColor: g.tone,
                      transition: reduced ? 'none' : `width 720ms ${EASE} ${idx * 100}ms`,
                    }}
                  >
                    {g.femalePct}% F
                  </div>
                  <div className="h-full flex-1 bg-foreground/[0.11] flex items-center justify-end px-2 text-foreground/80">
                    {g.malePct}% M
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 pt-4 border-t border-foreground/12 font-serif text-[14px] leading-[1.58] text-foreground/72">
            {genderNote}
          </p>
        </div>
      </div>

      {/* 3. Why Three Coverage Estimates Circulate */}
      <div className="border-t border-foreground/15 pt-6">
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-muted">
          Methodological Transparency · Annex 3 (p. 79)
        </div>
        <h3 className="mt-2 font-bold tracking-[-0.02em] text-lg sm:text-xl text-foreground">
          Why you will hear 73%, 95%, and 61.5% cited for Sierra Leone.
        </h3>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {methodologies.map((m, idx) => (
            <div
              key={m.id}
              className={
                idx > 0
                  ? 'border-t md:border-t-0 md:border-l border-foreground/12 pt-5 md:pt-0 md:pl-6'
                  : ''
              }
            >
              <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-accent">
                {m.source}
              </div>
              <div className="mt-1.5 flex items-baseline gap-2.5">
                <span className="num font-black text-3xl tracking-[-0.03em] text-foreground">
                  {m.value}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {m.metric}
                </span>
              </div>
              <div className="mt-2 font-mono text-[10.5px] leading-snug text-foreground/75">
                {m.basis}
              </div>
              <p className="mt-2 font-serif text-[14px] leading-[1.52] text-foreground/68">
                {m.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
