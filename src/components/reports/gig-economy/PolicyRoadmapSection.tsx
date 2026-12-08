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

const PHASE_NOTES: readonly string[] = [
  'Launch immediately without waiting for heavy CapEx: adapt Kenya’s NTSA 8h/4h fatigue cap, flex NASSIT for irregular earnings, simplify NRA freelancer tax via mobile-money APIs, and urgently pass a Data Protection Act (informed by the 2016 Uber 57M-record breach).',
  'Upgrade hubs and co-fund demand-driven skills PPPs with MBSSE, DSTI, NYS, and private platforms—expanding regional Gig Hubs outside Freetown with UDL accessibility for women and PWDs.',
  'Deploy capital-intensive foundations in parallel: rural solar power, telco mast collocation, segmented urban/rural broadband pricing, computer/smartphone duty waivers, and earnings-backed FinTech device loans.',
  'Sustain momentum through joint family/SME awareness campaigns, niche pilot funds (Krio media & regional AI annotation), continuous worker-rights monitoring, and lifelong AI reskilling.',
];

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
        className="relative border-y border-foreground/20 py-12 md:py-16"
      >
        {/* Background hairline track */}
        <div
          aria-hidden
          className="absolute left-[22px] md:left-1/2 md:-ml-px top-14 bottom-14 w-[2px] bg-foreground/12"
        />
        {/* Active scroll-drawn emerald → amber → ink thread */}
        <div
          aria-hidden
          className="absolute left-[22px] md:left-1/2 md:-ml-px top-14 bottom-14 w-[2px] origin-top"
          style={{
            background:
              'linear-gradient(to bottom, #156144 0%, #156144 48%, #B46916 76%, #0E0E0D 100%)',
            transform: `scaleY(${reduced ? 1 : progress})`,
            transition: reduced ? 'none' : `transform 120ms linear`,
          }}
        />

        <ol className="space-y-12 md:space-y-16">
          {roadmap.map((phase, idx) => {
            const isLeft = idx % 2 === 0;
            const threshold = idx / Math.max(1, roadmap.length - 0.5);
            const lit = reduced || progress >= threshold * 0.85;
            const nodeTone = phase.cost
              ? lit
                ? 'border-[#B46916] bg-[#B46916] text-background'
                : 'border-[#B46916]/50 bg-background text-[#B46916]'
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
                  style={{ transition: `all 320ms ${EASE}` }}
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
                      phase.cost ? 'text-[#B46916]' : 'text-accent'
                    }`}
                  >
                    Phase {phase.step} · {phase.horizon}
                    {phase.cost ? ' · Capital-Intensive' : ' · Policy & Hub Quick Win'}
                  </div>

                  <h3 className="mt-2 font-black tracking-[-0.03em] leading-[1.08] text-2xl sm:text-3xl text-foreground">
                    {phase.title}
                  </h3>

                  <ul className="mt-3.5 space-y-1.5 font-serif text-[15.5px] leading-[1.55] text-foreground/80">
                    {phase.items.map((item) => (
                      <li key={item}>
                        {isLeft ? (
                          <>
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

                  <p className="mt-3.5 font-serif text-[14.5px] leading-[1.58] text-foreground/60">
                    {PHASE_NOTES[idx]}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Single unified closing paragraph blending §5.1–§5.2 execution & Annex II validation consensus */}
      <div className="mt-14 max-w-3xl">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
          Shared Execution &amp; Validation Consensus (§5 &amp; Annex II)
        </div>
        <p className="mt-3 font-serif text-[17.5px] md:text-[18.5px] leading-[1.64] text-foreground/80">
          Delivering this roadmap takes a clear split of work: government sets the legal floor and incentives—streamlining CAC registration, simplifying NRA freelancer taxes, granting{' '}
          <strong className="font-semibold text-foreground">
            import duty waivers on laptops and accessible PWD devices
          </strong>
          , and offering tax credits to SMEs hiring local youth—while telcos, banks, NGOs, and platforms co-build{' '}
          <strong className="font-semibold text-foreground">
            regional solar Gig Hubs, telco mast collocation, low-interest hub loans, earnings-backed device credit, and swift FinTech payment rails
          </strong>{' '}
          to back up qualified local trainers.
        </p>
      </div>
    </div>
  );
}
