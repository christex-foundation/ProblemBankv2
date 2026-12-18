'use client';

import { useState } from 'react';
import type { SectorUseCase } from '@/data/reports/digital-identity';

/**
 * Section 09 — Priority Sector Use Cases Explorer
 * (Social Protection, Agriculture / Feed Salone, Digital Financial Services — §4.1–4.3 & Table 8).
 */
export function SectorUseCaseTabs({
  sectors,
}: {
  sectors: readonly SectorUseCase[];
}) {
  const [activeId, setActiveId] = useState<SectorUseCase['id']>(
    sectors[0]?.id ?? 'social-protection',
  );
  const current = sectors.find((s) => s.id === activeId) ?? sectors[0];

  return (
    <div>
      {/* Sector Selector Tabs */}
      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-2 pb-5 border-b border-foreground/15"
        role="tablist"
        aria-label="Priority sectoral digital identity use cases"
      >
        {sectors.map((sec, idx) => {
          const sel = sec.id === current.id;
          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={sel}
              onClick={() => setActiveId(sec.id)}
              className={`min-h-[44px] px-4 py-2.5 text-left border transition-soft cursor-pointer flex items-baseline justify-between gap-2 ${
                sel
                  ? 'bg-accent border-accent text-paper'
                  : 'border-foreground/18 text-foreground hover:border-foreground/45'
              }`}
            >
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]">
                {sec.label}
              </span>
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  sel ? 'text-paper/80' : 'text-muted'
                }`}
              >
                0{idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Sector Deep-Dive Panel */}
      <div key={current.id} className="mt-6 panel-swap">
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
          {current.eyebrow}
        </div>
        <h3 className="mt-2 font-black tracking-[-0.025em] leading-[1.1] text-2xl sm:text-3xl text-foreground max-w-3xl">
          {current.headline}
        </h3>
        <p className="mt-3 font-serif text-[16.5px] sm:text-lg leading-[1.6] text-foreground/78 max-w-3xl">
          {current.lede}
        </p>

        {/* Sector Key Metrics Strip */}
        <div className="mt-6 border-y border-foreground/15 py-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {current.keyMetrics.map((m) => (
            <div key={m.label}>
              <div className="num font-black text-2xl sm:text-3xl tracking-[-0.03em] text-accent">
                {m.stat}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted leading-snug">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Table 8 Bottlenecks */}
        <ol className="mt-5 divide-y divide-foreground/12">
          {current.bottlenecks.map((b, idx) => (
            <li
              key={b.area}
              className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <div className="md:col-span-4 flex items-baseline gap-2.5">
                <span className="font-mono text-[10px] font-semibold tabular-nums text-[#8E2F22]">
                  0{idx + 1}
                </span>
                <span className="font-bold text-[15px] text-foreground">
                  {b.area}
                </span>
              </div>
              <p className="md:col-span-8 font-serif text-[15px] leading-[1.58] text-foreground/78">
                {b.challenge}
              </p>
            </li>
          ))}
        </ol>

        {/* Live Momentum Callout */}
        <div className="mt-5 pt-4 border-t border-foreground/15 border-l-2 border-l-accent pl-4">
          <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-accent">
            What Unlocks Next
          </div>
          <p className="mt-1 font-serif text-[15px] leading-[1.56] text-foreground/82">
            {current.momentum}
          </p>
        </div>
      </div>
    </div>
  );
}
