'use client';

import { useEffect, useRef, useState } from 'react';
import { AcuteArc } from '@/components/AcuteArc';
import type { HeadlineDial } from '@/data/reports/gig-economy-feasibility';

const EMERALD = '#156144';
const SIGNAL = '#C8442A';

function tickCoords(pct: number, rInner: number, rOuter: number) {
  const rad = ((-90 + (pct / 100) * 360) * Math.PI) / 180;
  return {
    x1: (Math.cos(rad) * rInner).toFixed(2),
    y1: (Math.sin(rad) * rInner).toFixed(2),
    x2: (Math.cos(rad) * rOuter).toFixed(2),
    y2: (Math.sin(rad) * rOuter).toFixed(2),
  };
}

/**
 * Chromeless radial dials built natively on Problem Bank's <AcuteArc /> geometry.
 * Sits directly on warm #F8F0E7 paper with staggered clockwise sweep on reveal.
 */
export function HeadlineRadialDials({
  items,
}: {
  items: readonly HeadlineDial[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState<number[]>(() => items.map(() => 0));

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setInView(true);
      setProgress(items.map(() => 1));
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(items.map(() => 1));
      return;
    }

    let raf = 0;
    const duration = 950;
    const stagger = 110;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      let allDone = true;
      const next = items.map((_, i) => {
        const local = Math.max(0, elapsed - i * stagger);
        const raw = Math.min(1, local / duration);
        if (raw < 1) allDone = false;
        // Cubic ease-out
        return 1 - Math.pow(1 - raw, 3);
      });
      setProgress(next);
      if (!allDone) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, items]);

  return (
    <div
      ref={containerRef}
      role="list"
      aria-label="Key headline indicators"
      className="mt-12 w-full max-w-[960px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 md:gap-x-8"
    >
      {items.map((item, i) => {
        const isSignal = item.tone === 'terracotta';
        const strokeColor = isSignal ? SIGNAL : EMERALD;
        const valueColor =
          i === 0 ? 'var(--foreground)' : isSignal ? SIGNAL : EMERALD;
        const currentPct = item.arcPct * (progress[i] ?? 0);
        const showBenchmark =
          item.benchmarkPct != null && item.benchmarkPct > item.arcPct;
        const bench = showBenchmark
          ? tickCoords(item.benchmarkPct!, 53, 66)
          : null;

        return (
          <div
            key={item.key}
            role="listitem"
            className="group flex flex-col items-center text-center transition-transform duration-300 ease-out hover:-translate-y-0.5"
          >
            <div className="relative w-[132px] h-[132px] md:w-[144px] md:h-[144px]">
              <svg
                viewBox="0 0 152 152"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <g transform="translate(76 76)">
                  {/* Hairline base track */}
                  <circle
                    cx={0}
                    cy={0}
                    r={60}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity={0.11}
                    strokeWidth={2.5}
                    strokeDasharray={item.dashedTrack ? '3.6 5.8' : undefined}
                    className="transition-opacity duration-300 group-hover:opacity-90"
                  />

                  {/* Subtle 12 o'clock origin tick */}
                  <line
                    x1={0}
                    y1={-65}
                    x2={0}
                    y2={-55}
                    stroke="currentColor"
                    strokeOpacity={0.22}
                    strokeWidth={1.25}
                  />

                  {/* Optional regional shortfall benchmark tick (e.g. 43% Africa median) */}
                  {bench && (
                    <line
                      x1={bench.x1}
                      y1={bench.y1}
                      x2={bench.x2}
                      y2={bench.y2}
                      stroke="currentColor"
                      strokeOpacity={0.48}
                      strokeWidth={1.5}
                    />
                  )}

                  {/* Native Problem Bank AcuteArc */}
                  <AcuteArc
                    r={60}
                    pct={currentPct}
                    color={strokeColor}
                    strokeWidth={3.8}
                  />
                </g>
              </svg>

              {/* Center numeral readout */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span
                  className="num font-black tracking-[-0.035em] text-[24px] md:text-[27px] leading-none"
                  style={{ color: valueColor }}
                >
                  {item.stat}
                </span>
              </div>
            </div>

            <div
              className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: strokeColor }}
            >
              {item.key}
            </div>
            <p className="mt-1.5 max-w-[20ch] text-[12px] text-foreground/60 leading-snug">
              {item.note}
            </p>
          </div>
        );
      })}
    </div>
  );
}
