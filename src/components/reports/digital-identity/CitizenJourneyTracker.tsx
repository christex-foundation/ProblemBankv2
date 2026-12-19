'use client';

import { useState } from 'react';
import type { JourneyStep } from '@/data/reports/digital-identity';

/**
 * Section 05 — Interactive Dual Citizen Journey Tracker
 * Rebuilt cleanly from Figure 2 (Birth Registration & Certificate, p. 37)
 * and Figure 3 (National ID Card, p. 44).
 */
export function CitizenJourneyTracker({
  birthJourney,
  nidJourney,
}: {
  birthJourney: readonly JourneyStep[];
  nidJourney: readonly JourneyStep[];
}) {
  const [tab, setTab] = useState<'nid' | 'birth'>('nid');
  const activeSteps = tab === 'nid' ? nidJourney : birthJourney;

  return (
    <div>
      {/* Journey Tab Switcher */}
      <div
        className="flex flex-wrap gap-2 pb-4 border-b border-foreground/15"
        role="tablist"
        aria-label="Citizen identity registration journeys"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'nid'}
          onClick={() => setTab('nid')}
          className={`min-h-[38px] px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] border transition-soft cursor-pointer ${
            tab === 'nid'
              ? 'bg-accent border-accent text-paper font-semibold'
              : 'border-foreground/20 text-foreground/75 hover:border-foreground/45'
          }`}
        >
          National ID Card Journey (7 Steps · Fig. 3)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'birth'}
          onClick={() => setTab('birth')}
          className={`min-h-[38px] px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] border transition-soft cursor-pointer ${
            tab === 'birth'
              ? 'bg-accent border-accent text-paper font-semibold'
              : 'border-foreground/20 text-foreground/75 hover:border-foreground/45'
          }`}
        >
          Birth Certificate Journey (5 Steps · Fig. 2)
        </button>
      </div>

      {/* Stepped Citizen Timeline */}
      <ol
        key={tab}
        className="mt-6 relative panel-swap"
      >
        {activeSteps.map((s, idx) => {
          const isLast = idx === activeSteps.length - 1;
          return (
            <li
              key={`${tab}-${s.step}`}
              className="relative grid grid-cols-[44px_1fr] sm:grid-cols-[64px_1fr] gap-3 sm:gap-5 pb-7 last:pb-0"
            >
              {/* Step Stamp & Vertical Connector */}
              <div className="relative flex flex-col items-center">
                <span className="relative z-10 min-w-[38px] sm:min-w-[46px] h-8 px-1.5 border border-accent bg-background flex items-center justify-center font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-accent">
                  {s.step}
                </span>
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="w-px flex-1 bg-foreground/18 mt-1.5"
                  />
                )}
              </div>

              {/* Step Card Content */}
              <div className="pb-1 border-b border-foreground/10 last:border-b-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="font-bold text-[16px] sm:text-[17px] tracking-[-0.015em] text-foreground">
                    {s.title}
                  </h4>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                    <span className="px-2 py-0.5 bg-accent/10 text-accent font-semibold">
                      Wait: {s.wait}
                    </span>
                    {s.cost && (
                      <span className="px-2 py-0.5 bg-[#6C7F8A]/12 text-[#5F6F7A] font-semibold">
                        {s.cost}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-2 font-serif text-[15px] sm:text-[15.5px] leading-[1.58] text-foreground/78">
                  {s.detail}
                </p>

                {s.friction && (
                  <p className="mt-2.5 pl-3 border-l-2 border-[#D4662A] font-serif text-[14px] leading-[1.5] text-[#D4662A]">
                    <strong className="font-mono text-[9.5px] uppercase tracking-[0.16em] mr-1.5">
                      Friction:
                    </strong>
                    {s.friction}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
