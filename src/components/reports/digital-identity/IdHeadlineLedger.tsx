'use client';

import { useEffect, useRef, useState } from 'react';
import type { IdHeadlineStat } from '@/data/reports/digital-identity';

const TONE_COLOR: Record<IdHeadlineStat['tone'], string> = {
  civic: '#183B56',
  brass: '#9B6B22',
  terracotta: '#8E2F22',
};

/**
 * Civic Registry Specimen strip — 4 precision-stamped ledger meters
 * anchoring the ID4D cover tension on warm archival paper (#F4EDE0).
 */
export function IdHeadlineLedger({
  items,
}: {
  items: readonly IdHeadlineStat[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq =
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    if (mq?.matches) {
      setReduced(true);
      setInView(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="list"
      aria-label="Key diagnostic indicators"
      className="mt-10 sm:mt-12 w-full max-w-[1040px] mx-auto border-y border-foreground/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-foreground/12 text-left"
    >
      {items.map((item, idx) => {
        const col = TONE_COLOR[item.tone];
        return (
          <div
            key={item.code}
            role="listitem"
            className={`py-5 sm:py-6 sm:px-5 lg:first:pl-0 lg:last:pr-0 flex flex-col justify-between ${
              idx >= 2 ? 'sm:border-t lg:border-t-0 border-foreground/12' : ''
            } ${idx % 2 === 1 ? 'sm:border-l lg:border-l-0 border-foreground/12' : ''}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em]">
                <span style={{ color: col }} className="font-bold">
                  {item.key}
                </span>
                <span className="text-muted tabular-nums">{item.code}</span>
              </div>

              <div
                className="mt-2.5 num font-black tracking-[-0.04em] leading-none text-[2.35rem] sm:text-[2.6rem]"
                style={{ color: col }}
              >
                {item.stat}
              </div>

              {/* Calibrated hairline registry gauge */}
              <div
                aria-hidden="true"
                className="mt-3.5 h-1.5 w-full bg-foreground/[0.08] overflow-hidden"
              >
                <div
                  className="h-full origin-left"
                  style={{
                    backgroundColor: col,
                    width: inView ? `${item.fillPct}%` : '0%',
                    transition: reduced
                      ? 'none'
                      : `width 820ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 90}ms`,
                  }}
                />
              </div>
            </div>

            <p className="mt-3 text-[12.5px] leading-snug text-foreground/70">
              {item.note}
            </p>
          </div>
        );
      })}
    </div>
  );
}
