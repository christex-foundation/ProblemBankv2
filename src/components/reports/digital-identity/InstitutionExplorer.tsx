'use client';

import { useState } from 'react';
import type { InstitutionEntry } from '@/data/reports/digital-identity';

const GROUPS = [
  'All',
  'Policy Makers',
  'Functional Users & System Providers',
  'Coordinating Entities',
] as const;

/**
 * Section 04 — Filterable Institutional Ecosystem Ledger (Table 6, pp. 30–31)
 * paired with NCRA's 21 Established + 1 Pending Data-Exchange MOUs (Table 7, p. 52).
 */
export function InstitutionExplorer({
  institutions,
  mousEstablished,
  mousPending,
}: {
  institutions: readonly InstitutionEntry[];
  mousEstablished: readonly string[];
  mousPending: readonly string[];
}) {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('All');

  const visible =
    group === 'All'
      ? institutions
      : institutions.filter((inst) => inst.group === group);

  return (
    <div>
      {/* Filter tabs */}
      <div
        className="flex flex-wrap gap-1.5 pb-4 border-b border-foreground/15"
        role="tablist"
        aria-label="Filter institutions by role"
      >
        {GROUPS.map((g) => {
          const count =
            g === 'All'
              ? institutions.length
              : institutions.filter((i) => i.group === g).length;
          const sel = group === g;
          const shortLabel =
            g === 'Functional Users & System Providers' ? 'Functional Users' : g;
          return (
            <button
              key={g}
              type="button"
              role="tab"
              aria-selected={sel}
              onClick={() => setGroup(g)}
              className={`min-h-[34px] px-2.5 sm:px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] border transition-soft cursor-pointer tabular-nums ${
                sel
                  ? 'bg-accent border-accent text-paper font-semibold'
                  : 'border-foreground/18 text-foreground/75 hover:border-foreground/45'
              }`}
            >
              {shortLabel} ({count})
            </button>
          );
        })}
      </div>

      {/* Institutional Ledger */}
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-foreground/10 border-b border-foreground/20">
        {visible.map((inst, idx) => (
          <li
            key={`${inst.group}-${inst.name}`}
            className="py-4 grid grid-cols-[28px_1fr] gap-3 items-baseline"
          >
            <span className="font-mono text-[10px] font-semibold tabular-nums text-muted">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-bold text-[14.5px] text-foreground leading-snug">
                  {inst.name}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                  {inst.group === 'Functional Users & System Providers'
                    ? 'Functional'
                    : inst.group === 'Coordinating Entities'
                      ? 'Coordinating'
                      : 'Policy'}
                </span>
              </div>
              <p className="mt-1 font-serif text-[14px] leading-[1.52] text-foreground/72">
                {inst.role}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Collapsible Table 7: 21 Established + 1 Pending Data-Exchange MOUs */}
      <div className="mt-6 border-b border-foreground/15">
        <details className="group py-4">
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/80 hover:text-accent transition-soft">
            <span>
              NCRA Bilateral Data-Exchange MOUs ({mousEstablished.length} Established ·{' '}
              {mousPending.length} Pending · Table 7)
            </span>
            <span
              aria-hidden="true"
              className="text-muted group-open:rotate-45 transition-transform text-base leading-none"
            >
              +
            </span>
          </summary>

          <div className="mt-5 pt-4 border-t border-foreground/10">
            <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-accent mb-3">
              Established MOUs ({mousEstablished.length}) · 5 nLe (~$0.20) per API request
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-[13.5px]">
              {mousEstablished.map((party, i) => (
                <li
                  key={party}
                  className="grid grid-cols-[24px_1fr] gap-2 items-baseline text-foreground/80"
                >
                  <span className="font-mono text-[10px] tabular-nums text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif leading-snug">{party}</span>
                </li>
              ))}
            </ol>

            <div className="mt-5 pt-4 border-t border-foreground/10 flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#9B6B22]">
                Pending MOU:
              </span>
              <span className="font-serif text-[14px] text-foreground/80">
                {mousPending.join(', ')}
              </span>
            </div>
          </div>
        </details>
      </div>
    </div>
  );
}
