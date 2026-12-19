'use client';

import { useState } from 'react';
import type { LegalIndicator, LegalStatus } from '@/data/reports/digital-identity';

const PILLARS = [
  'All',
  'Governance',
  'Data Protection',
  'Digital ID Security',
  'Inclusion & Accessibility',
  'Legal Enforcement',
] as const;

const STATUS_META: Record<
  LegalStatus,
  { label: string; short: string; bg: string; fg: string; border: string }
> = {
  full: {
    label: 'Fully Reflected',
    short: 'Full',
    bg: 'rgba(94, 122, 87, 0.13)',
    fg: '#5E7A57',
    border: 'rgba(94, 122, 87, 0.35)',
  },
  partial: {
    label: 'Partially Reflected',
    short: 'Partial',
    bg: 'rgba(108, 127, 138, 0.14)',
    fg: '#5F6F7A',
    border: 'rgba(108, 127, 138, 0.38)',
  },
  none: {
    label: 'Not Reflected',
    short: 'Absent',
    bg: 'rgba(212, 102, 42, 0.13)',
    fg: '#D4662A',
    border: 'rgba(212, 102, 42, 0.35)',
  },
  'no-amendment': {
    label: 'No Amendment Proposed',
    short: 'No Amend.',
    bg: 'rgba(22, 19, 14, 0.06)',
    fg: 'rgba(22, 19, 14, 0.62)',
    border: 'rgba(22, 19, 14, 0.18)',
  },
};

function StatusBadge({ status }: { status: LegalStatus }) {
  const m = STATUS_META[status];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] border whitespace-nowrap"
      style={{ backgroundColor: m.bg, color: m.fg, borderColor: m.border }}
    >
      {m.short}
    </span>
  );
}

/**
 * Section 03 Signature Visual — Interactive 23-Indicator Legal Gap Audit Matrix
 * combining Table 3 (p. 24) and Annex 2 (pp. 75–78).
 */
export function LegalGapMatrix({
  indicators,
}: {
  indicators: readonly LegalIndicator[];
}) {
  const [pillar, setPillar] = useState<(typeof PILLARS)[number]>('All');
  const [gapsOnly, setGapsOnly] = useState(false);
  const [expandedCode, setExpandedCode] = useState<string | null>('L02');

  const filtered = indicators.filter((ind) => {
    if (pillar !== 'All' && ind.pillar !== pillar) return false;
    if (gapsOnly && ind.statusAmended === 'full') return false;
    return true;
  });

  const act2016Full = indicators.filter((i) => i.status2016 === 'full').length;
  const act2016Partial = indicators.filter((i) => i.status2016 === 'partial').length;
  const act2016None = indicators.filter((i) => i.status2016 === 'none').length;

  const amendFull = indicators.filter((i) => i.statusAmended === 'full').length;
  const amendPartial = indicators.filter((i) => i.statusAmended === 'partial').length;
  const amendNone = indicators.filter((i) => i.statusAmended === 'none').length;
  const amendNoneProposed = indicators.filter((i) => i.statusAmended === 'no-amendment').length;

  return (
    <div>
      {/* Before vs After Stacked Proportion Comparison */}
      <div className="border-y border-foreground/20 py-6 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        <div>
          <div className="flex items-baseline justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="font-bold text-foreground">2016 Civil Registration Act</span>
            <span className="text-[#D4662A] font-bold tabular-nums">
              {act2016Full} / 23 Full
            </span>
          </div>
          <div className="mt-2.5 h-3.5 w-full flex overflow-hidden gap-[2px]">
            <div
              style={{ width: `${(act2016Full / 23) * 100}%`, backgroundColor: '#5E7A57' }}
              title={`Fully reflected: ${act2016Full}`}
            />
            <div
              style={{ width: `${(act2016Partial / 23) * 100}%`, backgroundColor: '#6C7F8A' }}
              title={`Partially reflected: ${act2016Partial}`}
            />
            <div
              style={{ width: `${(act2016None / 23) * 100}%`, backgroundColor: '#D4662A' }}
              title={`Not reflected: ${act2016None}`}
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] tabular-nums text-muted">
            <span className="text-[#5E7A57] font-semibold">{act2016Full} Full</span>
            <span className="text-[#5F6F7A] font-semibold">{act2016Partial} Partial</span>
            <span className="text-[#D4662A] font-semibold">{act2016None} Absent</span>
          </div>
        </div>

        <div className="border-t md:border-t-0 md:border-l border-foreground/12 pt-5 md:pt-0 md:pl-8">
          <div className="flex items-baseline justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="font-bold text-foreground">If Proposed Amendments Pass</span>
            <span className="text-accent font-bold tabular-nums">
              {amendFull} / 23 Full
            </span>
          </div>
          <div className="mt-2.5 h-3.5 w-full flex overflow-hidden gap-[2px]">
            <div
              style={{ width: `${(amendFull / 23) * 100}%`, backgroundColor: '#5E7A57' }}
              title={`Fully reflected: ${amendFull}`}
            />
            <div
              style={{ width: `${(amendPartial / 23) * 100}%`, backgroundColor: '#6C7F8A' }}
              title={`Partially reflected: ${amendPartial}`}
            />
            <div
              style={{ width: `${(amendNone / 23) * 100}%`, backgroundColor: '#D4662A' }}
              title={`Not reflected: ${amendNone}`}
            />
            <div
              style={{
                width: `${(amendNoneProposed / 23) * 100}%`,
                backgroundColor: 'rgba(22,19,14,0.22)',
              }}
              title={`No amendment proposed: ${amendNoneProposed}`}
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-[10px] tabular-nums text-muted">
            <span className="text-[#5E7A57] font-semibold">{amendFull} Full</span>
            <span className="text-[#5F6F7A] font-semibold">{amendPartial} Partial</span>
            <span className="text-[#D4662A] font-semibold">{amendNone} Absent</span>
            <span>{amendNoneProposed} No Amend.</span>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Filter legal audit by pillar"
        >
          {PILLARS.map((p) => {
            const sel = pillar === p;
            return (
              <button
                key={p}
                type="button"
                role="tab"
                aria-selected={sel}
                onClick={() => setPillar(p)}
                className={`min-h-[34px] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] border transition-soft cursor-pointer ${
                  sel
                    ? 'bg-accent border-accent text-paper font-semibold'
                    : 'border-foreground/18 text-foreground/75 hover:border-foreground/45'
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setGapsOnly((v) => !v)}
          aria-pressed={gapsOnly}
          className={`min-h-[34px] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] border transition-soft cursor-pointer ${
            gapsOnly
              ? 'bg-[#D4662A] border-[#D4662A] text-paper font-semibold'
              : 'border-foreground/20 text-foreground/75 hover:border-foreground/45'
          }`}
        >
          {gapsOnly ? 'Showing unresolved gaps (17)' : 'Filter: Unresolved gaps'}
        </button>
      </div>

      {/* Column Headers (Desktop) */}
      <div className="hidden md:grid md:grid-cols-[54px_150px_1fr_92px_98px_24px] gap-4 mt-5 pb-2.5 border-b border-foreground/20 font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-muted">
        <span>Code</span>
        <span>Pillar</span>
        <span>Global Good Practice</span>
        <span>2016 Act</span>
        <span>If Amended</span>
        <span className="sr-only">Expand</span>
      </div>

      {/* Indicator Rows */}
      <ol className="mt-3 md:mt-0 divide-y divide-foreground/12 border-t md:border-t-0 border-b border-foreground/20">
        {filtered.map((ind) => {
          const isOpen = expandedCode === ind.code;
          return (
            <li key={ind.code}>
              <button
                type="button"
                onClick={() => setExpandedCode(isOpen ? null : ind.code)}
                aria-expanded={isOpen}
                className="w-full text-left py-3.5 hover:bg-foreground/[0.025] transition-soft cursor-pointer"
              >
                {/* Mobile layout */}
                <div className="md:hidden">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                      {ind.code} · {ind.pillar}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-sm text-muted leading-none"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </div>
                  <div className="mt-1 font-semibold text-[14.5px] text-foreground leading-snug">
                    {ind.practice}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[9.5px] text-muted">
                    <span>2016:</span>
                    <StatusBadge status={ind.status2016} />
                    <span aria-hidden="true">→</span>
                    <span>Amended:</span>
                    <StatusBadge status={ind.statusAmended} />
                  </div>
                </div>

                {/* Desktop layout */}
                <div className="hidden md:grid md:grid-cols-[54px_150px_1fr_92px_98px_24px] gap-4 items-center">
                  <span className="font-mono text-[10.5px] font-semibold tabular-nums text-muted">
                    {ind.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted truncate">
                    {ind.pillar}
                  </span>
                  <span className="font-semibold text-[14px] text-foreground leading-snug">
                    {ind.practice}
                  </span>
                  <div>
                    <StatusBadge status={ind.status2016} />
                  </div>
                  <div>
                    <StatusBadge status={ind.statusAmended} />
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-base text-muted text-right leading-none"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="pb-4 pt-1 md:pl-[54px] grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-foreground/8 bg-foreground/[0.02] px-3 md:px-4">
                  <div className="pt-2.5">
                    <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
                      2016 Act Baseline
                    </div>
                    <p className="mt-1 font-serif text-[13.5px] leading-relaxed text-foreground/78">
                      {ind.currentDetail}
                    </p>
                  </div>
                  <div className="pt-2.5">
                    <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-accent">
                      Proposed Amendment
                    </div>
                    <p className="mt-1 font-serif text-[13.5px] leading-relaxed text-foreground/78">
                      {ind.amendmentDetail}
                    </p>
                  </div>
                  <div className="pt-2.5">
                    <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#D4662A]">
                      Remaining Gap
                    </div>
                    <p className="mt-1 font-serif text-[13.5px] leading-relaxed text-foreground/82">
                      {ind.remainingGap}
                    </p>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
        Tap any row to inspect Annex 2 statutory notes · Source: World Bank Table 3 (p. 24) &amp; Annex 2 (pp. 75–78)
      </p>
    </div>
  );
}
