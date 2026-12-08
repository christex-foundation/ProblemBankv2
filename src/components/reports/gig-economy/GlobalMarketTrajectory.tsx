'use client';

/**
 * Section 03 — Interactive Scrubbable Global Gig Market Trajectory (2024–2031)
 * with True-Scale MEA Share Contrast (PDF §1.1–1.2, §3.1, pp. 10–12 & 23–25).
 *
 * Visual design:
 * - Chromeless editorial SVG on warm paper (#F8F0E7), zero white boxed cards.
 * - Scrubbable via pointer move, click, touch, keyboard arrows, or year pills.
 * - Shows MEA's 2024 $11.22B share (2.0% of $561.25B) at true scale right on
 *   the 2024 column in Terracotta, contrasting Africa's current sliver against
 *   the $1.70T global wave.
 */

import { useEffect, useRef, useState } from 'react';

interface YearPoint {
  readonly year: number;
  readonly val: number;
}

const EMERALD = '#156144';
const SIGNAL = '#C8442A';
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

// SVG coordinate frame
const W = 760;
const H = 330;
const PAD_L = 56;
const PAD_R = 32;
const PAD_T = 34;
const PAD_B = 46;
const PLOT_W = W - PAD_L - PAD_R;
const PLOT_H = H - PAD_T - PAD_B;
const Y_MAX = 1850; // headroom above $1,704.69B

const Y_TICKS = [0, 500, 1000, 1500] as const;

function xFor(idx: number, total: number) {
  return PAD_L + (idx / Math.max(1, total - 1)) * PLOT_W;
}

function yFor(val: number) {
  return PAD_T + PLOT_H - (val / Y_MAX) * PLOT_H;
}

function fmtBillions(val: number): string {
  if (val >= 1000) {
    return `$${(val / 1000).toFixed(2)}T`;
  }
  return `$${val.toFixed(2)}B`;
}

function fmtBillionsExact(val: number): string {
  return `$${val.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}B`;
}

/** Build a smooth Catmull-Rom-like monotone cubic bezier path through data points. */
function buildSmoothPath(pts: Array<{ x: number; y: number }>): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export function GlobalMarketTrajectory({
  series,
  y2024,
  mea2024,
  y2031,
  cagr,
  usEuShare,
}: {
  series: readonly YearPoint[];
  y2024: number;
  mea2024: number;
  y2031: number;
  cagr: number;
  usEuShare: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [activeIdx, setActiveIdx] = useState(series.length - 1);
  const [scrubbing, setScrubbing] = useState(false);

  useEffect(() => {
    if (typeof matchMedia === 'undefined') return;
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver === 'undefined') {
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
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [inView]);

  const pts = series.map((d, i) => ({
    ...d,
    x: xFor(i, series.length),
    y: yFor(d.val),
  }));

  const linePath = buildSmoothPath(pts);
  const baseY = yFor(0);
  const areaPath =
    pts.length > 0
      ? `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${baseY.toFixed(1)} L ${pts[0].x.toFixed(1)} ${baseY.toFixed(1)} Z`
      : '';

  const active = pts[activeIdx] ?? pts[pts.length - 1];
  const multiple = active.val / y2024;
  const addedSince2024 = active.val - y2024;
  const meaSharePct = (mea2024 / y2024) * 100;

  // True-scale MEA 2024 bar height on the SVG plot
  const meaBarH = Math.max(3, (mea2024 / Y_MAX) * PLOT_H);
  const y2024BarH = (y2024 / Y_MAX) * PLOT_H;

  const updateFromClientX = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * W;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < pts.length; i++) {
      const dist = Math.abs(pts[i].x - relX);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    setActiveIdx(best);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) => Math.min(series.length - 1, prev + 1));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((prev) => Math.max(0, prev - 1));
    }
  };

  const showAnim = inView || reduced;

  return (
    <div ref={wrapRef}>
      {/* Live editorial readout bar above the curve */}
      <div className="border-t border-foreground/20 pt-6 pb-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        <div className="md:col-span-5">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
            Global Gig Economy Trajectory · {active.year === 2024 ? '2024 Baseline' : `${active.year} Projection`}
          </div>
          <div className="mt-2 flex items-baseline gap-3 flex-wrap">
            <span className="font-black tracking-[-0.04em] leading-none text-4xl sm:text-5xl tabular-nums text-foreground">
              {fmtBillionsExact(active.val)}
            </span>
            {active.val >= 1000 && (
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                ({fmtBillions(active.val)})
              </span>
            )}
          </div>
        </div>

        <div className="md:col-span-7 grid grid-cols-3 gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-foreground/10">
          <div>
            <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-foreground/45">
              Growth vs. 2024
            </div>
            <div className="mt-1 font-black text-xl sm:text-2xl tabular-nums text-accent">
              {multiple.toFixed(2)}×
            </div>
            <div className="font-mono text-[10px] text-foreground/50 tabular-nums">
              {addedSince2024 > 0 ? `+${fmtBillions(addedSince2024)} added` : 'Starting year'}
            </div>
          </div>

          <div>
            <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-foreground/45">
              Annual Pace
            </div>
            <div className="mt-1 font-black text-xl sm:text-2xl tabular-nums text-foreground">
              {cagr.toFixed(2)}%
            </div>
            <div className="font-mono text-[10px] text-foreground/50">
              Compound (CAGR)
            </div>
          </div>

          <div>
            <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#C8442A]">
              MEA Share (2024)
            </div>
            <div className="mt-1 font-black text-xl sm:text-2xl tabular-nums text-[#C8442A]">
              ${mea2024.toFixed(2)}B
            </div>
            <div className="font-mono text-[10px] text-foreground/55 tabular-nums">
              Only {meaSharePct.toFixed(1)}% of global
            </div>
          </div>
        </div>
      </div>

      {/* Scrubbable SVG Trajectory Chart */}
      <div
        className="relative select-none"
        role="slider"
        tabIndex={0}
        aria-label="Global gig economy valuation from 2024 to 2031"
        aria-valuemin={series[0]?.year ?? 2024}
        aria-valuemax={series[series.length - 1]?.year ?? 2031}
        aria-valuenow={active.year}
        aria-valuetext={`${active.year}: ${fmtBillionsExact(active.val)}`}
        onKeyDown={handleKeyDown}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto block cursor-ew-resize touch-pan-y"
          onPointerDown={(e) => {
            setScrubbing(true);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (scrubbing || e.pointerType === 'mouse') {
              updateFromClientX(e.clientX);
            }
          }}
          onPointerUp={() => setScrubbing(false)}
          onPointerLeave={() => setScrubbing(false)}
        >
          <defs>
            <linearGradient id="gig-market-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={EMERALD} stopOpacity="0.20" />
              <stop offset="100%" stopColor={EMERALD} stopOpacity="0.01" />
            </linearGradient>
            <clipPath id="gig-market-reveal">
              <rect
                x={0}
                y={0}
                width={showAnim ? W : 0}
                height={H}
                style={{
                  transition: reduced ? 'none' : `width 1100ms ${EASE}`,
                }}
              />
            </clipPath>
          </defs>

          {/* Horizontal hairline gridlines */}
          {Y_TICKS.map((tick) => {
            const y = yFor(tick);
            return (
              <g key={tick}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={W - PAD_R}
                  y2={y}
                  stroke="#0E0E0D"
                  strokeOpacity={tick === 0 ? 0.28 : 0.08}
                  strokeWidth={tick === 0 ? 1.1 : 1}
                  strokeDasharray={tick === 0 ? undefined : '3 4'}
                />
                <text
                  x={PAD_L - 10}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="#0E0E0D"
                  fillOpacity={0.45}
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {tick === 0 ? '$0' : tick >= 1000 ? `$${(tick / 1000).toFixed(1)}T` : `$${tick}B`}
                </text>
              </g>
            );
          })}

          {/* Subtle background comparison bars for each year */}
          {pts.map((p, idx) => {
            const isSel = idx === activeIdx;
            const barH = baseY - p.y;
            return (
              <rect
                key={`col-${p.year}`}
                x={p.x - 14}
                y={p.y}
                width={28}
                height={barH}
                fill={EMERALD}
                fillOpacity={isSel ? 0.14 : 0.035}
                style={{
                  transition: reduced ? 'none' : `fill-opacity 240ms ${EASE}`,
                }}
              />
            );
          })}

          {/* Area fill + primary trajectory curve (animated left-to-right clip) */}
          <g clipPath="url(#gig-market-reveal)">
            <path d={areaPath} fill="url(#gig-market-fill)" />
            <path
              d={linePath}
              fill="none"
              stroke={EMERALD}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* True-scale 2024 Global vs MEA ($11.22B) callout anchored directly at 2024 */}
          <g>
            {/* 2024 Global column outline for honest visual scale */}
            <rect
              x={pts[0].x - 5}
              y={baseY - y2024BarH}
              width={10}
              height={y2024BarH}
              fill={EMERALD}
              fillOpacity={0.22}
            />
            {/* True-scale MEA $11.22B sliver (literally 2.0% of 2024 height) */}
            <rect
              x={pts[0].x - 5}
              y={baseY - meaBarH}
              width={10}
              height={meaBarH}
              fill={SIGNAL}
            />
            {/* Leader line & plain-English label for MEA sliver */}
            <line
              x1={pts[0].x + 7}
              y1={baseY - meaBarH / 2}
              x2={pts[0].x + 58}
              y2={baseY - 22}
              stroke={SIGNAL}
              strokeWidth={1}
            />
            <circle cx={pts[0].x + 7} cy={baseY - meaBarH / 2} r={2} fill={SIGNAL} />
            <text
              x={pts[0].x + 64}
              y={baseY - 24}
              fill={SIGNAL}
              fontSize="10"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              MEA 2024: $11.22B (2.0% TO SCALE)
            </text>
            <text
              x={pts[0].x + 64}
              y={baseY - 11}
              fill="#0E0E0D"
              fillOpacity={0.55}
              fontSize="9.5"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              Middle East &amp; Africa’s current slice
            </text>
          </g>

          {/* Active vertical hairline scrubber */}
          <line
            x1={active.x}
            y1={PAD_T - 8}
            x2={active.x}
            y2={baseY}
            stroke={EMERALD}
            strokeWidth={1.2}
            strokeDasharray="3 3"
            strokeOpacity={0.7}
          />

          {/* Data nodes */}
          {pts.map((p, idx) => {
            const isSel = idx === activeIdx;
            return (
              <g key={`pt-${p.year}`}>
                {isSel && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={11}
                    fill={EMERALD}
                    fillOpacity={0.14}
                  />
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isSel ? 5.2 : 3.2}
                  fill={isSel ? EMERALD : '#F8F0E7'}
                  stroke={EMERALD}
                  strokeWidth={isSel ? 2 : 1.75}
                />
                {/* X-axis year label */}
                <text
                  x={p.x}
                  y={baseY + 22}
                  textAnchor="middle"
                  fill={isSel ? EMERALD : '#0E0E0D'}
                  fillOpacity={isSel ? 1 : 0.52}
                  fontSize="10.5"
                  fontWeight={isSel ? '700' : '500'}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {p.year}
                </text>
              </g>
            );
          })}

          {/* Direct value pill floating cleanly near active point */}
          <g
            transform={`translate(${Math.min(W - PAD_R - 72, Math.max(PAD_L + 44, active.x))}, ${Math.max(18, active.y - 18)})`}
          >
            <text
              textAnchor="middle"
              fill={EMERALD}
              fontSize="11"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {fmtBillions(active.val)}
            </text>
          </g>

          {/* 2031 target annotation when hovering an earlier year */}
          {activeIdx !== pts.length - 1 && (
            <text
              x={pts[pts.length - 1].x}
              y={pts[pts.length - 1].y - 12}
              textAnchor="end"
              fill="#0E0E0D"
              fillOpacity={0.45}
              fontSize="10"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              2031: ${y2031.toLocaleString('en-US', { maximumFractionDigits: 2 })}B
            </text>
          )}
        </svg>

        {/* Accessible year switcher strip + scrub hint */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-foreground/12 pt-3">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Select projection year">
            {series.map((item, idx) => {
              const isSel = idx === activeIdx;
              return (
                <button
                  key={item.year}
                  type="button"
                  role="tab"
                  aria-selected={isSel}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-2 py-1 font-mono text-[10px] tracking-[0.14em] tabular-nums transition-colors cursor-pointer ${
                    isSel
                      ? 'bg-accent text-background font-semibold'
                      : 'text-foreground/55 hover:text-foreground'
                  }`}
                >
                  {item.year}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-foreground/45">
            Hover or scrub across years · Source: Business Research Insights / MoCTI §1.1 &amp; §3.1
          </span>
        </div>
      </div>

      {/* Three plain-English takeaways directly below (chromeless hairline columns) */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-foreground/15 pt-7">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
            3.04× in Seven Years
          </div>
          <p className="mt-2 font-serif text-[15.5px] leading-relaxed text-foreground/75">
            Global gig work is projected to expand from{' '}
            <strong className="font-semibold text-foreground">$561.25B (2024)</strong> to{' '}
            <strong className="font-semibold text-foreground">$1,704.69B (2031)</strong> at{' '}
            <strong className="font-semibold text-foreground">17.20% CAGR</strong>—adding over $1.14 trillion in annual digital and on-demand spending.
          </p>
        </div>

        <div className="md:border-l md:border-foreground/12 md:pl-7">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8442A]">
            Africa’s 2.0% Headroom
          </div>
          <p className="mt-2 font-serif text-[15.5px] leading-relaxed text-foreground/75">
            The entire Middle East &amp; Africa region accounts for only{' '}
            <strong className="font-semibold text-foreground">$11.22B</strong> today. For Sierra Leone, capturing even a tiny fraction of remote demand can transform youth earnings.
          </p>
        </div>

        <div className="md:border-l md:border-foreground/12 md:pl-7">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/60">
            Mature Demand Anchor
          </div>
          <p className="mt-2 font-serif text-[15.5px] leading-relaxed text-foreground/75">
            Roughly{' '}
            <strong className="font-semibold text-foreground">{usEuShare}</strong> of the US and European workforce already participates in independent work—meaning global buyers are already comfortable hiring remote talent across borders.
          </p>
        </div>
      </div>
    </div>
  );
}
