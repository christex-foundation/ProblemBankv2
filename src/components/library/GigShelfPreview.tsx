'use client';

import { useState } from 'react';
import { gigEconomyReport } from '@/data/reports/gig-economy-feasibility';

/**
 * Interactive desktop shelf preview for the Gig Economy Feasibility Report.
 * Mirrors CommunityProblemMatrix's focus-and-dim hover grammar: hovering a
 * funnel step keeps it crisp, dims sibling rows, and surfaces that step's
 * one-line finding in the footer without pretending to navigate.
 */
export function GigShelfPreview() {
  const steps = gigEconomyReport.capacitySteps;
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeStep = hoveredId
    ? steps.find((s) => s.id === hoveredId) ?? null
    : null;

  return (
    <div
      className="cursor-default select-none"
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHoveredId(null);
      }}
    >
      <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#156144]">
        National Digital Capacity Funnel &middot; MoCTI 2025
      </div>
      <div className="mt-4 space-y-2">
        {steps.map((s) => {
          const isTerracotta = s.tone === 'terracotta';
          const label = s.eyebrow.replace(/^\d+\s*·\s*/, '');
          const barColor = isTerracotta ? 'var(--accent)' : '#156144';
          const isHovered = hoveredId === s.id;
          const isDimmed = hoveredId !== null && !isHovered;

          return (
            <div
              key={s.id}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHoveredId(s.id);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setHoveredId((cur) => (cur === s.id ? null : cur));
                }
              }}
              className="grid grid-cols-[172px_1fr_48px] gap-3 items-center py-1 transition-[opacity,transform] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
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
                {label}
              </span>
              <div className="h-2.5 bg-foreground/[0.08] overflow-hidden">
                <div
                  className="h-full origin-left transition-transform duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                  style={{
                    width: `${s.pct}%`,
                    backgroundColor: barColor,
                    transform: isHovered ? 'scaleY(1.25)' : 'scaleY(1)',
                  }}
                />
              </div>
              <span
                className="font-mono text-[11px] font-bold tabular-nums text-right"
                style={{ color: barColor }}
              >
                {s.display}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-3.5 border-t border-foreground/12 min-h-[2.25rem] flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted tabular-nums">
        {activeStep ? (
          <span className="text-foreground/80 normal-case font-sans text-xs tracking-normal">
            {activeStep.headline}
          </span>
        ) : (
          <>
            <span>Data cost: #15 / 16 West Africa</span>
            <span className="text-[#156144] font-semibold">
              $1.70T global by 2031
            </span>
          </>
        )}
      </div>
    </div>
  );
}
