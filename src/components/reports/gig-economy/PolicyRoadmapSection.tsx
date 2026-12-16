'use client';

/**
 * Section 10 — National Implementation Roadmap (Fig 4, §5 & Annex II, PDF p. 6, pp. 40–43, p. 49)
 * Option 01: Scroll-drawn vertical Serpentine 4-Phase Implementation Chain
 * followed by a calm, focused plain-English execution summary (zero sprawling reference walls).
 */

import { useEffect, useRef, useState } from 'react';

interface RoadmapPhase {
  readonly step: string;
  readonly horizon: string;
  readonly title: string;
  readonly cost: boolean;
  readonly items: readonly string[];
}

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function PolicyRoadmapSection({
  roadmap,
}: {
  roadmap: readonly RoadmapPhase[];
}) {
  const chainRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof matchMedia === 'undefined') return;
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduced) {
      setProgress(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = chainRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Draw spine smoothly from when top enters 75% viewport until bottom reaches 55% viewport
      const total = Math.max(1, rect.height);
      const passed = vh * 0.72 - rect.top;
      const p = Math.max(0, Math.min(1, passed / total));
      setProgress(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div>
      {/* 1. Scroll-Linked Serpentine 4-Phase Implementation Chain (Figure 4) */}
      <div
        ref={chainRef}
        className="relative border-y border-foreground/20 py-8 md:py-10"
      >
        {/* Background hairline track */}
        <div
          aria-hidden
          className="absolute left-[22px] md:left-1/2 md:-ml-px top-10 bottom-10 w-[2px] bg-foreground/12"
        />
        {/* Active scroll-drawn emerald → amber → ink thread */}
        <div
          aria-hidden
          className="absolute left-[22px] md:left-1/2 md:-ml-px top-10 bottom-10 w-[2px] origin-top"
          style={{
            background:
              'linear-gradient(to bottom, #156144 0%, #156144 48%, #8A4B08 76%, #16130E 100%)',
            transform: `scaleY(${reduced ? 1 : progress})`,
            transition: reduced ? 'none' : `transform 120ms linear`,
          }}
        />

        <ol className="space-y-8 md:space-y-12">
          {roadmap.map((phase, idx) => {
            const isLeft = idx % 2 === 0;
            const isOngoing = phase.step === '04' || phase.horizon === 'Long-Term';
            const isCapital = phase.cost && !isOngoing;
            const badgeLabel = isCapital
              ? ' · Capital-Intensive'
              : isOngoing
                ? ' · Ongoing Governance'
                : ' · Policy & Hub Quick Win';
            const threshold = idx / Math.max(1, roadmap.length - 0.5);
            const lit = reduced || progress >= threshold * 0.85;
            const nodeTone = isCapital
              ? lit
                ? 'border-[#8A4B08] bg-[#8A4B08] text-background'
                : 'border-[#8A4B08]/50 bg-background text-[#8A4B08]'
              : isOngoing
                ? lit
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-foreground/45 bg-background text-foreground'
                : lit
                  ? 'border-accent bg-accent text-background'
                  : 'border-accent/50 bg-background text-accent';

            return (
              <li
                key={phase.step}
                className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-20 pl-14 md:pl-0"
              >
                {/* Center / Left Spine Node */}
                <div
                  className={`absolute left-[11px] md:left-1/2 md:-ml-3 top-1 h-6 w-6 rounded-full border-2 flex items-center justify-center font-mono text-[9.5px] font-bold tabular-nums ${nodeTone}`}
                  style={{
                    transition: reduced
                      ? 'none'
                      : `background-color 260ms ${EASE}, border-color 260ms ${EASE}, color 260ms ${EASE}`,
                  }}
                >
                  {phase.step}
                </div>

                {/* Phase Content — alternates Left / Right cleanly on desktop */}
                <div
                  className={
                    isLeft
                      ? 'md:col-start-1 md:text-right'
                      : 'md:col-start-2 md:text-left'
                  }
                >
                  <div
                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${
                      isCapital
                        ? 'text-[#8A4B08]'
                        : isOngoing
                          ? 'text-foreground/70'
                          : 'text-accent'
                    }`}
                  >
                    Phase {phase.step} · {phase.horizon}
                    {badgeLabel}
                  </div>

                  <h3 className="mt-2 font-black tracking-[-0.03em] leading-[1.08] text-2xl sm:text-3xl text-foreground">
                    {phase.title}
                  </h3>

                  <ul className="mt-3.5 space-y-2 font-serif text-[15.5px] leading-[1.58] text-foreground/80">
                    {phase.items.map((item) => (
                      <li key={item}>
                        {isLeft ? (
                          <>
                            <span className="md:hidden text-accent mr-2">·</span>
                            <span>{item}</span>
                            <span className="hidden md:inline text-accent ml-2">·</span>
                          </>
                        ) : (
                          <>
                            <span className="text-accent mr-2">·</span>
                            <span>{item}</span>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Single unified closing paragraph covering validation-workshop consensus not repeated above */}
      <div className="mt-10 max-w-3xl">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
          Shared Execution &amp; Stakeholder Consensus
        </div>
        <p className="mt-3 font-serif text-[17.5px] md:text-[18.5px] leading-[1.64] text-foreground/80">
          Across all four national validation workshops, stakeholders backed a clear split between government rules and private investment.{' '}
          <strong className="font-semibold text-foreground">Ministries and Parliament</strong>{' '}
          clear business friction through faster CAC platform registration, targeted tax holidays, and tax credits for Sierra Leonean SMEs hiring local youth.{' '}
          <strong className="font-semibold text-foreground">Banks, FinTechs, and NGOs</strong>{' '}
          supply zero- or low-interest loans for SMEs building Digital Skill Hubs, swift cross-border payment rails, and a stronger pipeline of qualified local trainers.
        </p>
      </div>
    </div>
  );
}
