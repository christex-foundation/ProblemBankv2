'use client';

import { useState } from 'react';
import type { PublicIdSystem } from '@/data/reports/digital-identity';

const STATUS_FILTERS = [
  'All',
  'Live NCRA API',
  'Linked / Emerging',
  'Manual / Siloed',
] as const;

const STATUS_STYLE: Record<
  PublicIdSystem['integration'],
  { bg: string; fg: string; border: string }
> = {
  'Live NCRA API': {
    bg: 'rgba(94, 122, 87, 0.13)',
    fg: '#5E7A57',
    border: 'rgba(94, 122, 87, 0.35)',
  },
  'Linked / Emerging': {
    bg: 'rgba(108, 127, 138, 0.14)',
    fg: '#5F6F7A',
    border: 'rgba(108, 127, 138, 0.38)',
  },
  'Manual / Siloed': {
    bg: 'rgba(212, 102, 42, 0.12)',
    fg: '#D4662A',
    border: 'rgba(212, 102, 42, 0.32)',
  },
};

/**
 * Section 07 — Comparative Registry of 10 Public Identity Systems
 * (5 Credentials + 5 Digital Platforms, §3.3 pp. 46–51 & Box 6).
 */
export function SystemsInteroperabilityLedger({
  systems,
}: {
  systems: readonly PublicIdSystem[];
}) {
  const [filter, setFilter] = useState<(typeof STATUS_FILTERS)[number]>('All');

  const visible =
    filter === 'All'
      ? systems
      : systems.filter((s) => s.integration === filter);

  return (
    <div>
      {/* Status Summary & Filter Strip */}
      <div
        className="flex flex-wrap gap-1.5 pb-4 border-b border-foreground/15"
        role="tablist"
        aria-label="Filter public identity systems by NCRA integration status"
      >
        {STATUS_FILTERS.map((st) => {
          const count =
            st === 'All'
              ? systems.length
              : systems.filter((s) => s.integration === st).length;
          const sel = filter === st;
          return (
            <button
              key={st}
              type="button"
              role="tab"
              aria-selected={sel}
              onClick={() => setFilter(st)}
              className={`min-h-[34px] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] border transition-soft cursor-pointer tabular-nums ${
                sel
                  ? 'bg-accent border-accent text-paper font-semibold'
                  : 'border-foreground/18 text-foreground/75 hover:border-foreground/45'
              }`}
            >
              {st} ({count})
            </button>
          );
        })}
      </div>

      {/* Systems Cards Ledger */}
      <ol className="divide-y divide-foreground/14 border-b border-foreground/20">
        {visible.map((sys) => {
          const badge = STATUS_STYLE[sys.integration];
          return (
            <li
              key={sys.code}
              className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start"
            >
              {/* Left 4 cols: Name, Agency & Integration Status */}
              <div className="lg:col-span-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold tabular-nums text-muted">
                    {sys.code}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                    · {sys.category}
                  </span>
                </div>
                <h3 className="mt-1 font-bold text-[16.5px] tracking-[-0.015em] text-foreground leading-snug">
                  {sys.name}
                </h3>
                <div className="mt-0.5 font-mono text-[10.5px] text-foreground/65">
                  {sys.agency}
                </div>
                <div className="mt-2.5">
                  <span
                    className="inline-flex items-center px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] border"
                    style={{
                      backgroundColor: badge.bg,
                      color: badge.fg,
                      borderColor: badge.border,
                    }}
                  >
                    {sys.integration}
                  </span>
                </div>
              </div>

              {/* Right 8 cols: Scale, Reality & Risk */}
              <div className="lg:col-span-8">
                <div className="font-mono text-[10.5px] font-semibold text-accent leading-snug">
                  {sys.scale}
                </div>
                <p className="mt-1.5 font-serif text-[15px] leading-[1.56] text-foreground/80">
                  {sys.detail}
                </p>
                <p className="mt-2 font-serif text-[14px] leading-[1.5] text-[#D4662A]">
                  <strong className="font-mono text-[9.5px] uppercase tracking-[0.15em] mr-1.5">
                    Key Gap:
                  </strong>
                  {sys.risk}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
