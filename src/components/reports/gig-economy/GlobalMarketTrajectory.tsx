'use client';

/**
 * Section 03 — Interactive Scrubbable Global Gig Market Trajectory (2024–2031)
 * with True-Scale MEA Share Contrast (PDF §1.1–1.2, §3.1, pp. 10–12 & 23–25).
 *
 * Visual design:
 * - Chromeless editorial SVG on warm paper (#F4EDE0), zero white boxed cards.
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
const SIGNAL = '#8E2F22';
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

// SVG coordinate frames (desktop 760×330, mobile 380×225 for crisp 1:1 legibility on phones)
const W = 760;
const H = 330;
const PAD_L = 56;
const PAD_R = 32;
const PAD_T = 34;
const PAD_B = 46;
const PLOT_W = W - PAD_L - PAD_R;
const PLOT_H = H - PAD_T - PAD_B;

const MW = 380;
const MH = 225;
const MPAD_L = 42;
const MPAD_R = 16;
const MPAD_T = 28;
const MPAD_B = 34;
const MPLOT_W = MW - MPAD_L - MPAD_R;
const MPLOT_H = MH - MPAD_T - MPAD_B;

const Y_MAX = 1850; // headroom above $1,704.69B

const Y_TICKS = [0, 500, 1000, 1500] as const;

function xFor(idx: number, total: number) {
  return PAD_L + (idx / Math.max(1, total - 1)) * PLOT_W;
}

function yFor(val: number) {
  return PAD_T + PLOT_H - (val / Y_MAX) * PLOT_H;
}

function mxFor(idx: number, total: number) {
  return MPAD_L + (idx / Math.max(1, total - 1)) * MPLOT_W;
}

function myFor(val: number) {
  return MPAD_T + MPLOT_H - (val / Y_MAX) * MPLOT_H;
}

function fmtBillions(val: number): string {
  if (val >= 1000) {
    return `$${(val / 1000).toFixed(2)}T`;
  }
  return `$${val.toFixed(2)}B`;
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
}: {
  series: readonly YearPoint[];
  y2024: number;
  mea2024: number;
  y2031: number;
  cagr: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const mobileSvgRef = useRef<SVGSVGElement>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [activeIdx, setActiveIdx] = useState(series.length - 1);
  const [scrubbing, setScrubbing] = useState(false);
  const [instantMove, setInstantMove] = useState(false);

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

  const mPts = series.map((d, i) => ({
    ...d,
    x: mxFor(i, series.length),
    y: myFor(d.val),
  }));

  const linePath = buildSmoothPath(pts);
  const baseY = yFor(0);
  const areaPath =
    pts.length > 0
      ? `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${baseY.toFixed(1)} L ${pts[0].x.toFixed(1)} ${baseY.toFixed(1)} Z`
      : '';

  const mLinePath = buildSmoothPath(mPts);
  const mBaseY = myFor(0);
  const mAreaPath =
    mPts.length > 0
      ? `${mLinePath} L ${mPts[mPts.length - 1].x.toFixed(1)} ${mBaseY.toFixed(1)} L ${mPts[0].x.toFixed(1)} ${mBaseY.toFixed(1)} Z`
      : '';

  const active = pts[activeIdx] ?? pts[pts.length - 1];
  const mActive = mPts[activeIdx] ?? mPts[mPts.length - 1];
  const multiple = active.val / y2024;
  const addedSince2024 = active.val - y2024;
  const meaSharePct = (mea2024 / y2024) * 100;

  // True-scale MEA 2024 bar height on the SVG plots
  const meaBarH = Math.max(3, (mea2024 / Y_MAX) * PLOT_H);
  const y2024BarH = (y2024 / Y_MAX) * PLOT_H;
  const mMeaBarH = Math.max(3, (mea2024 / Y_MAX) * MPLOT_H);
  const mY2024BarH = (y2024 / Y_MAX) * MPLOT_H;

  const updateFromClientX = (clientX: number, targetSvg?: SVGSVGElement | null, width = W, list = pts) => {
    const svg = targetSvg ?? svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relX = ((clientX - rect.left) / Math.max(1, rect.width)) * width;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < list.length; i++) {
      const dist = Math.abs(list[i].x - relX);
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
      setInstantMove(true);
      setActiveIdx((prev) => Math.min(series.length - 1, prev + 1));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setInstantMove(true);
      setActiveIdx((prev) => Math.max(0, prev - 1));
    }
  };

  const showAnim = inView || reduced;
  const scrubTransition =
    reduced || instantMove
      ? 'none'
      : 'transform 160ms cubic-bezier(0.23, 1, 0.32, 1)';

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
              {fmtBillions(active.val)}
            </span>
          </div>
        </div>

        <div className="md:col-span-7 grid grid-cols-3 gap-2.5 sm:gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-foreground/10">
          <div>
            <div className="font-mono text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-muted">
              Growth vs. 2024
            </div>
            <div className="mt-1 font-black text-lg sm:text-2xl tabular-nums text-accent">
              {multiple.toFixed(2)}×
            </div>
            <div className="font-mono text-[9.5px] sm:text-[10px] text-muted tabular-nums">
              {addedSince2024 > 0 ? `+${fmtBillions(addedSince2024)}` : 'Baseline'}
            </div>
          </div>

          <div>
            <div className="font-mono text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-muted">
              Annual Pace
            </div>
            <div className="mt-1 font-black text-lg sm:text-2xl tabular-nums text-foreground">
              {cagr.toFixed(2)}%
            </div>
            <div className="font-mono text-[9.5px] sm:text-[10px] text-muted">
              CAGR
            </div>
          </div>

          <div>
            <div className="font-mono text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#8E2F22]">
              MEA (2024)
            </div>
            <div className="mt-1 font-black text-lg sm:text-2xl tabular-nums text-[#8E2F22]">
              ${mea2024.toFixed(2)}B
            </div>
            <div className="font-mono text-[9.5px] sm:text-[10px] text-muted tabular-nums">
              {meaSharePct.toFixed(1)}% of global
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
        aria-valuetext={`${active.year}: ${fmtBillions(active.val)}`}
        onKeyDown={handleKeyDown}
      >
        {/* Mobile crisp SVG (380×225) for legible 1:1 typography on phones */}
        <svg
          ref={mobileSvgRef}
          viewBox={`0 0 ${MW} ${MH}`}
          className="sm:hidden w-full h-auto block cursor-ew-resize touch-pan-y"
          onPointerDown={(e) => {
            setScrubbing(true);
            setInstantMove(true);
            e.currentTarget.setPointerCapture?.(e.pointerId);
            updateFromClientX(e.clientX, mobileSvgRef.current, MW, mPts);
          }}
          onPointerMove={(e) => {
            if (scrubbing) {
              setInstantMove(true);
              updateFromClientX(e.clientX, mobileSvgRef.current, MW, mPts);
            }
          }}
          onPointerUp={(e) => {
            setScrubbing(false);
            if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          }}
          onPointerCancel={(e) => {
            setScrubbing(false);
            if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          }}
        >
          <defs>
            <linearGradient id="gig-market-fill-m" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={EMERALD} stopOpacity="0.20" />
              <stop offset="100%" stopColor={EMERALD} stopOpacity="0.01" />
            </linearGradient>
            <clipPath id="gig-market-reveal-m">
              <rect
                x={0}
                y={0}
                width={showAnim ? MW : 0}
                height={MH}
                style={{
                  transition: reduced ? 'none' : `width 1100ms ${EASE}`,
                }}
              />
            </clipPath>
          </defs>

          {Y_TICKS.map((tick) => {
            const y = myFor(tick);
            return (
              <g key={`m-tick-${tick}`}>
                <line
                  x1={MPAD_L}
                  y1={y}
                  x2={MW - MPAD_R}
                  y2={y}
                  stroke="#16130E"
                  strokeOpacity={tick === 0 ? 0.28 : 0.08}
                  strokeWidth={tick === 0 ? 1.1 : 1}
                  strokeDasharray={tick === 0 ? undefined : '3 4'}
                />
                <text
                  x={MPAD_L - 7}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="#16130E"
                  fillOpacity={0.55}
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {tick === 0 ? '$0' : tick >= 1000 ? `$${(tick / 1000).toFixed(1)}T` : `$${tick}B`}
                </text>
              </g>
            );
          })}

          {mPts.map((p, idx) => {
            const isSel = idx === activeIdx;
            const barH = mBaseY - p.y;
            return (
              <rect
                key={`mcol-${p.year}`}
                x={p.x - 10}
                y={p.y}
                width={20}
                height={barH}
                fill={EMERALD}
                fillOpacity={isSel ? 0.14 : 0.035}
              />
            );
          })}

          <g clipPath="url(#gig-market-reveal-m)">
            <path d={mAreaPath} fill="url(#gig-market-fill-m)" />
            <path
              d={mLinePath}
              fill="none"
              stroke={EMERALD}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* True-scale MEA 2024 sliver */}
          <g>
            <rect
              x={mPts[0].x - 4}
              y={mBaseY - mY2024BarH}
              width={8}
              height={mY2024BarH}
              fill={EMERALD}
              fillOpacity={0.22}
            />
            <rect
              x={mPts[0].x - 4}
              y={mBaseY - mMeaBarH}
              width={8}
              height={mMeaBarH}
              fill={SIGNAL}
            />
            <line
              x1={mPts[0].x + 6}
              y1={mBaseY - mMeaBarH / 2}
              x2={mPts[0].x + 34}
              y2={mBaseY - 18}
              stroke={SIGNAL}
              strokeWidth={1}
            />
            <text
              x={mPts[0].x + 38}
              y={mBaseY - 14}
              fill={SIGNAL}
              fontSize="10"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              MEA ’24: $11.2B (2.0%)
            </text>
          </g>

          <g
            style={{
              transform: `translateX(${mActive.x}px)`,
              transition: scrubTransition,
            }}
          >
            <line
              x1={0}
              y1={MPAD_T - 6}
              x2={0}
              y2={mBaseY}
              stroke={EMERALD}
              strokeWidth={1.2}
              strokeDasharray="3 3"
              strokeOpacity={0.7}
            />
          </g>

          <circle
            cx={0}
            cy={0}
            r={10}
            fill={EMERALD}
            fillOpacity={0.14}
            style={{
              transform: `translate(${mActive.x}px, ${mActive.y}px)`,
              transition: scrubTransition,
            }}
          />

          {mPts.map((p, idx) => {
            const isSel = idx === activeIdx;
            const shortYear = idx === 0 || idx === mPts.length - 1 ? String(p.year) : `’${String(p.year).slice(2)}`;
            return (
              <g key={`mpt-${p.year}`}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isSel ? 5 : 3}
                  fill={isSel ? EMERALD : '#F4EDE0'}
                  stroke={EMERALD}
                  strokeWidth={isSel ? 2 : 1.6}
                />
                <text
                  x={p.x}
                  y={mBaseY + 19}
                  textAnchor="middle"
                  fill={isSel ? EMERALD : '#16130E'}
                  fillOpacity={isSel ? 1 : 0.56}
                  fontSize="10"
                  fontWeight={isSel ? '700' : '500'}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {shortYear}
                </text>
              </g>
            );
          })}

          <g
            style={{
              transform: `translate(${Math.min(MW - MPAD_R - 36, Math.max(MPAD_L + 28, mActive.x))}px, ${Math.max(15, mActive.y - 14)}px)`,
              transition: scrubTransition,
            }}
          >
            <text
              textAnchor="middle"
              fill={EMERALD}
              fontSize="11.5"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              {fmtBillions(mActive.val)}
            </text>
          </g>
        </svg>

        {/* Desktop full SVG (760×330) */}
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="hidden sm:block w-full h-auto cursor-ew-resize touch-pan-y"
          onPointerDown={(e) => {
            setScrubbing(true);
            setInstantMove(true);
            e.currentTarget.setPointerCapture?.(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (scrubbing || e.pointerType === 'mouse') {
              setInstantMove(true);
              updateFromClientX(e.clientX);
            }
          }}
          onPointerUp={(e) => {
            setScrubbing(false);
            if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          }}
          onPointerCancel={(e) => {
            setScrubbing(false);
            if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          }}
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
                  stroke="#16130E"
                  strokeOpacity={tick === 0 ? 0.28 : 0.08}
                  strokeWidth={tick === 0 ? 1.1 : 1}
                  strokeDasharray={tick === 0 ? undefined : '3 4'}
                />
                <text
                  x={PAD_L - 10}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="#16130E"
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
                  transition:
                    reduced || instantMove ? 'none' : `fill-opacity 180ms ${EASE}`,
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
              fill="#16130E"
              fillOpacity={0.55}
              fontSize="9.5"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              Middle East &amp; Africa’s current slice
            </text>
          </g>

          {/* Active vertical hairline scrubber */}
          <g
            style={{
              transform: `translateX(${active.x}px)`,
              transition: scrubTransition,
            }}
          >
            <line
              x1={0}
              y1={PAD_T - 8}
              x2={0}
              y2={baseY}
              stroke={EMERALD}
              strokeWidth={1.2}
              strokeDasharray="3 3"
              strokeOpacity={0.7}
            />
          </g>

          {/* Active halo ring */}
          <circle
            cx={0}
            cy={0}
            r={11}
            fill={EMERALD}
            fillOpacity={0.14}
            style={{
              transform: `translate(${active.x}px, ${active.y}px)`,
              transition: scrubTransition,
            }}
          />

          {/* Data nodes */}
          {pts.map((p, idx) => {
            const isSel = idx === activeIdx;
            return (
              <g key={`pt-${p.year}`}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isSel ? 5.2 : 3.2}
                  fill={isSel ? EMERALD : '#F4EDE0'}
                  stroke={EMERALD}
                  strokeWidth={isSel ? 2 : 1.75}
                />
                {/* X-axis year label */}
                <text
                  x={p.x}
                  y={baseY + 22}
                  textAnchor="middle"
                  fill={isSel ? EMERALD : '#16130E'}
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
            style={{
              transform: `translate(${Math.min(W - PAD_R - 72, Math.max(PAD_L + 44, active.x))}px, ${Math.max(18, active.y - 18)}px)`,
              transition: scrubTransition,
            }}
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
              fill="#16130E"
              fillOpacity={0.45}
              fontSize="10"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              2031: {fmtBillions(y2031)}
            </text>
          )}
        </svg>

        {/* Accessible year switcher strip + scrub hint */}
        <div className="mt-2.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2.5 sm:gap-3 pt-2">
          <div
            className="grid grid-cols-4 sm:flex sm:flex-wrap items-center gap-1"
            role="tablist"
            aria-label="Select projection year"
          >
            {series.map((item, idx) => {
              const isSel = idx === activeIdx;
              return (
                <button
                  key={item.year}
                  type="button"
                  role="tab"
                  aria-selected={isSel}
                  onClick={() => {
                    setInstantMove(false);
                    setActiveIdx(idx);
                  }}
                  className={`px-2.5 py-1.5 min-h-[34px] sm:min-h-[28px] font-mono text-[10.5px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.14em] tabular-nums transition-soft active:scale-[0.97] cursor-pointer text-center ${
                    isSel
                      ? 'bg-accent text-background font-semibold'
                      : 'text-muted bg-foreground/[0.03] sm:bg-transparent hover:text-foreground hover:bg-foreground/[0.04]'
                  }`}
                >
                  {item.year}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-muted">
            <span className="sm:hidden">Drag chart or tap a year · Business Research Insights</span>
            <span className="hidden sm:inline">Hover or scrub across years · Source: Business Research Insights (cited by MoCTI)</span>
          </span>
        </div>
      </div>
    </div>
  );
}
