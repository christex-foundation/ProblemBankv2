'use client';

import { useState } from 'react';

const METERS = [
  {
    id: 'nin',
    label: 'Citizen NINs',
    display: '73%',
    pct: 73,
    color: '#183B56',
    finding: '6.42M deduplicated citizen NINs out of 8.79M population (Findex admin).',
  },
  {
    id: 'cards',
    label: 'Valid NID Cards',
    display: '5%',
    pct: 5.2,
    color: '#8E2F22',
    finding: 'Only 455,591 new biometric cards issued since Jan 2023; prior cards void.',
  },
  {
    id: 'legal',
    label: 'Legal Safeguards',
    display: '3 / 23',
    pct: 13,
    color: '#9B6B22',
    finding: 'Only 3 of 23 global ID good practices are fully reflected in the 2016 Act.',
  },
  {
    id: 'archives',
    label: 'CRVS Digitized',
    display: '10%',
    pct: 10,
    color: '#8E2F22',
    finding: '90% of paper civil registries remain un-digitized; <5% of clinics linked.',
  },
] as const;

/**
 * Interactive desktop shelf preview for the Sierra Leone ID4D Diagnostic.
 * Mirrors GigShelfPreview and CommunityProblemMatrix focus-and-dim hover grammar.
 */
export function DigitalIdentityShelfPreview() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const active = hoveredId ? METERS.find((m) => m.id === hoveredId) ?? null : null;

  return (
    <div
      className="cursor-default select-none"
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHoveredId(null);
      }}
    >
      <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#183B56]">
        National Identity Readiness Ledger &middot; World Bank 2025
      </div>

      <div className="mt-4 space-y-2">
        {METERS.map((m) => {
          const isHovered = hoveredId === m.id;
          const isDimmed = hoveredId !== null && !isHovered;

          return (
            <div
              key={m.id}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHoveredId(m.id);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setHoveredId((cur) => (cur === m.id ? null : cur));
                }
              }}
              className="grid grid-cols-[152px_1fr_54px] gap-3 items-center py-1 transition-[opacity,transform] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
              style={{
                opacity: isDimmed ? 0.32 : 1,
                transform: isHovered ? 'translateX(3px)' : 'translateX(0)',
              }}
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.12em] truncate transition-colors duration-[180ms] ${
                  isHovered ? 'text-foreground font-semibold' : 'text-foreground/65'
                }`}
              >
                {m.label}
              </span>
              <div className="h-2.5 bg-foreground/[0.08] overflow-hidden">
                <div
                  className="h-full origin-left transition-transform duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                  style={{
                    width: `${m.pct}%`,
                    backgroundColor: m.color,
                    transform: isHovered ? 'scaleY(1.25)' : 'scaleY(1)',
                  }}
                />
              </div>
              <span
                className="font-mono text-[11px] font-bold tabular-nums text-right"
                style={{ color: m.color }}
              >
                {m.display}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3.5 border-t border-foreground/12 min-h-[2.25rem] flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted tabular-nums">
        {active ? (
          <span className="text-foreground/80 normal-case font-sans text-xs tracking-normal">
            {active.finding}
          </span>
        ) : (
          <>
            <span>527,061 duplicate records</span>
            <span className="text-[#183B56] font-semibold">
              145 nLe ($6.33) card fee
            </span>
          </>
        )}
      </div>
    </div>
  );
}
