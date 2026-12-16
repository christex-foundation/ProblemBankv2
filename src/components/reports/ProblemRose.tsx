"use client";

/**
 * Problem Rose — a Nightingale / polar-area bloom on desktop, paired with two
 * bespoke mobile-first editorial visualizations below 768px:
 *   - `mosaic`: Area-proportional squarified ink poster that steps focus across
 *     each tile as the reader scrolls (with direct tap-to-focus).
 *   - `dial`: Editorial compass rose with concentric scale rings and a hollow
 *     center hub displaying the active slice's numeral & label (scroll-stepped
 *     and directly tap-inspectable, no legend wall beneath).
 */

import { useEffect, useId, useMemo, useRef, useState } from "react";

import { accentHex, paletteHex } from "@/design/tokens";

export interface RoseItem {
  label: string;
  value: number;
}

export type MobileChartVariant = "mosaic" | "dial";

const ACCENT = accentHex;
const BRASS = paletteHex.brass;

/**
 * Scroll-linked reveal progress centered on the viewport middle: 0 when the
 * element's center sits in the lower viewport, 0.5 exactly at the viewport
 * center, 1 once it has risen into the upper viewport. Drives desktop petals
 * so they bloom one at a time as the section passes through the centre.
 */
function useScrollProgress<T extends Element>(enabled: boolean) {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node || !enabled) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const center = rect.top + rect.height / 2;
      const start = vh * 0.6;
      const end = vh * 0.4;
      const p = (start - center) / (start - end);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);
  return { ref, progress };
}

/** True on phone-width viewports (<768px). */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof matchMedia === "undefined") return;
    const mq = matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const on = () => setIsMobile(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return isMobile;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof matchMedia === "undefined") return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/**
 * Steps active focus across items [0..count-1] as the mobile chart travels
 * through the viewport, while allowing direct tap overrides (which clear
 * cleanly if the user scrolls far away).
 */
function useMobileScrollFocus(
  ref: React.RefObject<HTMLDivElement | null>,
  count: number,
  enabled: boolean,
  reduced: boolean,
) {
  const [scrollIdx, setScrollIdx] = useState(0);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);
  const pinnedScrollY = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled || reduced || count <= 0) return;
    const node = ref.current;
    if (!node) return;
    let raf = 0;

    const measure = () => {
      raf = 0;
      if (
        pinnedScrollY.current !== null &&
        Math.abs(window.scrollY - pinnedScrollY.current) > 160
      ) {
        pinnedScrollY.current = null;
        setPinnedIdx(null);
      }
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.78;
      const end = vh * 0.14;
      const span = Math.max(1, start - end + rect.height * 0.25);
      const p = Math.min(1, Math.max(0, (start - rect.top) / span));
      const next = Math.min(count - 1, Math.floor(p * count));
      setScrollIdx((cur) => (cur === next ? cur : next));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, count, enabled, reduced]);

  const togglePin = (index: number | null) => {
    if (index === null) {
      pinnedScrollY.current = null;
      setPinnedIdx(null);
      return;
    }
    setPinnedIdx((cur) => {
      const next = cur === index ? null : index;
      pinnedScrollY.current = next !== null ? window.scrollY : null;
      return next;
    });
  };

  const activeIdx =
    pinnedIdx !== null ? pinnedIdx : reduced ? null : scrollIdx;

  return { activeIdx, togglePin };
}

function petalPath(
  cx: number,
  cy: number,
  a0: number,
  a1: number,
  r: number,
  sweep = 1,
) {
  const x0 = (cx + Math.cos(a0) * r).toFixed(2);
  const y0 = (cy + Math.sin(a0) * r).toFixed(2);
  const x1 = (cx + Math.cos(a1) * r).toFixed(2);
  const y1 = (cy + Math.sin(a1) * r).toFixed(2);
  const rr = r.toFixed(2);
  return `M${cx} ${cy} L${x0} ${y0} A${rr} ${rr} 0 0 ${sweep} ${x1} ${y1} Z`;
}

function annularWedge(
  cx: number,
  cy: number,
  a0: number,
  a1: number,
  rIn: number,
  rOut: number,
) {
  const x0o = (cx + Math.cos(a0) * rOut).toFixed(2);
  const y0o = (cy + Math.sin(a0) * rOut).toFixed(2);
  const x1o = (cx + Math.cos(a1) * rOut).toFixed(2);
  const y1o = (cy + Math.sin(a1) * rOut).toFixed(2);
  const x1i = (cx + Math.cos(a1) * rIn).toFixed(2);
  const y1i = (cy + Math.sin(a1) * rIn).toFixed(2);
  const x0i = (cx + Math.cos(a0) * rIn).toFixed(2);
  const y0i = (cy + Math.sin(a0) * rIn).toFixed(2);
  const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
  return `M${x0i} ${y0i} L${x0o} ${y0o} A${rOut.toFixed(2)} ${rOut.toFixed(2)} 0 ${large} 1 ${x1o} ${y1o} L${x1i} ${y1i} A${rIn.toFixed(2)} ${rIn.toFixed(2)} 0 ${large} 0 ${x0i} ${y0i} Z`;
}

function arcPath(cx: number, cy: number, a0: number, a1: number, r: number) {
  const x0 = (cx + Math.cos(a0) * r).toFixed(2);
  const y0 = (cy + Math.sin(a0) * r).toFixed(2);
  const x1 = (cx + Math.cos(a1) * r).toFixed(2);
  const y1 = (cy + Math.sin(a1) * r).toFixed(2);
  const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
  return `M${x0} ${y0} A${r.toFixed(2)} ${r.toFixed(2)} 0 ${large} 1 ${x1} ${y1}`;
}

/** Labels we always keep on a single line on desktop, regardless of length. */
const SINGLE_LINE = new Set(["Water, sanitation & waste"]);

/** Up to two label lines, wrapped on a word boundary near the middle. */
function twoLines(label: string, ignoreSingleLine = false): [string, string?] {
  if (!ignoreSingleLine && SINGLE_LINE.has(label)) return [label];
  const clean = label.replace(" / ", "/");
  const words = clean.split(" ");
  if (words.length === 1) return [words[0]];
  let best = 1;
  let bestDiff = Infinity;
  const total = clean.length;
  let acc = 0;
  for (let i = 0; i < words.length - 1; i++) {
    acc += words[i].length + 1;
    const diff = Math.abs(acc - total / 2);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i + 1;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/** Wrap a label cleanly into 1–3 short lines that fit inside a mosaic tile. */
function wrapTileLabel(label: string, maxChars: number): string[] {
  const clean = label.replace(" / ", "/");
  const words = clean.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length <= maxChars || !line) {
      line = candidate;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

interface MosaicRect extends RoseItem {
  idx: number;
  area: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Squarified treemap layout for area-proportional mobile mosaic tiles. */
function squarify(
  items: RoseItem[],
  x: number,
  y: number,
  w: number,
  h: number,
): MosaicRect[] {
  const total = items.reduce((s, d) => s + d.value, 0) || 1;
  const scale = (w * h) / total;
  const nodes = items.map((d, idx) => ({ ...d, idx, area: d.value * scale }));
  const rects: MosaicRect[] = [];

  const worst = (row: typeof nodes, side: number) => {
    if (!row.length || side <= 0) return Infinity;
    const sum = row.reduce((s, d) => s + d.area, 0);
    const max = Math.max(...row.map((d) => d.area));
    const min = Math.min(...row.map((d) => d.area));
    const s2 = side * side;
    return Math.max((s2 * max) / (sum * sum), (sum * sum) / (s2 * min));
  };

  const layoutRow = (
    row: typeof nodes,
    rx: number,
    ry: number,
    rw: number,
    rh: number,
  ) => {
    const sum = row.reduce((s, d) => s + d.area, 0);
    if (rw >= rh) {
      const colW = sum / rh;
      let cy = ry;
      for (const d of row) {
        const tileH = d.area / colW;
        rects.push({ ...d, x: rx, y: cy, w: colW, h: tileH });
        cy += tileH;
      }
      return { x: rx + colW, y: ry, w: rw - colW, h: rh };
    }
    const rowH = sum / rw;
    let cx = rx;
    for (const d of row) {
      const tileW = d.area / rowH;
      rects.push({ ...d, x: cx, y: ry, w: tileW, h: rowH });
      cx += tileW;
    }
    return { x: rx, y: ry + rowH, w: rw, h: rh - rowH };
  };

  let rem = { x, y, w, h };
  let row: typeof nodes = [];
  let i = 0;
  while (i < nodes.length) {
    const side = Math.min(rem.w, rem.h);
    const candidate = [...row, nodes[i]];
    if (row.length === 0 || worst(candidate, side) <= worst(row, side)) {
      row = candidate;
      i++;
    } else {
      rem = layoutRow(row, rem.x, rem.y, rem.w, rem.h);
      row = [];
    }
  }
  if (row.length) layoutRow(row, rem.x, rem.y, rem.w, rem.h);
  return rects;
}

function mosaicPalette(ratio: number) {
  if (ratio >= 0.78)
    return { bg: "#8E2F22", fg: "#F4EDE0", sub: "rgba(244,237,224,0.9)" };
  if (ratio >= 0.55)
    return { bg: "#A64837", fg: "#FAF6EE", sub: "rgba(250,246,238,0.9)" };
  if (ratio >= 0.38)
    return { bg: "#C67B68", fg: "#16130E", sub: "rgba(22,19,14,0.82)" };
  if (ratio >= 0.25)
    return { bg: "#DFB9A8", fg: "#16130E", sub: "rgba(22,19,14,0.78)" };
  return { bg: "#EAE0D0", fg: "#16130E", sub: "#8E2F22" };
}

export function ProblemRose({
  items,
  className,
  progress: externalProgress,
  flip = false,
  unit = "%",
  mobileVariant = "dial",
}: {
  items: RoseItem[];
  className?: string;
  /** When provided, drives the bloom externally (e.g. a pinned scene) and the
   * internal scroll measurement is ignored. */
  progress?: number;
  /** Lay petals out counter-clockwise, so the biggest sit on the left. */
  flip?: boolean;
  /** Suffix on each petal's value (default '%'; pass '' for raw counts). */
  unit?: string;
  /** Mobile (<768px) editorial visualization style. Desktop always uses the
   * full scroll-blooming Nightingale rose. */
  mobileVariant?: MobileChartVariant;
}) {
  const internal = useScrollProgress<HTMLDivElement>(
    externalProgress === undefined,
  );
  const ref = internal.ref;
  const progress = externalProgress ?? internal.progress;
  const clipPrefix = useId();

  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const { activeIdx, togglePin } = useMobileScrollFocus(
    ref,
    items.length,
    isMobile,
    reduced,
  );

  const labelFont = 8;
  const lineGap = labelFont * 1.25;
  const reveal = progress;

  const W = 620;
  const cx = W / 2;
  const cy = W / 2;
  const maxR = 232;
  const n = items.length;
  const gap = 0.035;
  const maxV = useMemo(() => Math.max(...items.map((i) => i.value)), [items]);

  const dir = flip ? -1 : 1;
  const sweep = flip ? 0 : 1;
  const petals = useMemo(
    () =>
      items.map((it, i) => {
        const a0 = dir * ((i / n) * Math.PI * 2) - Math.PI / 2 + dir * gap;
        const a1 =
          dir * (((i + 1) / n) * Math.PI * 2) - Math.PI / 2 - dir * gap;
        const aMid = (a0 + a1) / 2;
        const r = Math.sqrt(it.value / maxV) * maxR;
        return { ...it, a0, a1, aMid, r };
      }),
    [items, n, maxV, dir],
  );

  const ariaLabel = useMemo(
    () =>
      `Problems named, as a polar-area bloom. Highest: ${items
        .slice()
        .sort((a, b) => b.value - a.value)
        .slice(0, 3)
        .map((p) => `${p.label} ${p.value}${unit}`)
        .join(", ")}.`,
    [items, unit],
  );

  const mosaicBoxW = 330;
  const mosaicBoxH = items.length >= 8 ? 320 : 276;
  const mosaicRects = useMemo(
    () => squarify(items, 4, 4, mosaicBoxW - 8, mosaicBoxH - 8),
    [items, mosaicBoxW, mosaicBoxH],
  );

  return (
    <div ref={ref} className={className}>
      {isMobile && mobileVariant === "mosaic" ? (
        <svg
          viewBox={`0 0 ${mosaicBoxW} ${mosaicBoxH}`}
          className="w-full h-auto block select-none"
          role="img"
          aria-label={ariaLabel}
        >
          <defs>
            {mosaicRects.map((r) => (
              <clipPath key={r.idx} id={`${clipPrefix}-t-${r.idx}`}>
                <rect
                  x={(r.x + 1.5).toFixed(1)}
                  y={(r.y + 1.5).toFixed(1)}
                  width={Math.max(0, r.w - 3).toFixed(1)}
                  height={Math.max(0, r.h - 3).toFixed(1)}
                />
              </clipPath>
            ))}
          </defs>
          <rect
            x="0.5"
            y="0.5"
            width={mosaicBoxW - 1}
            height={mosaicBoxH - 1}
            fill="var(--background)"
            stroke="rgba(22,19,14,0.2)"
            strokeWidth="1"
          />
          {mosaicRects.map((r) => {
            const ratio = r.value / maxV;
            const pal = mosaicPalette(ratio);
            const isActive = activeIdx === r.idx;
            const isDimmed = activeIdx !== null && !isActive;
            const rx = r.x + 1.5;
            const ry = r.y + 1.5;
            const rw = Math.max(0, r.w - 3);
            const rh = Math.max(0, r.h - 3);
            const compact = rw < 94 || rh < 64;
            const tiny = rw < 72 || rh < 50;
            const padX = tiny ? 6 : 9;
            const padY = tiny ? 6 : 9;
            const valSize = rw > 135 && rh > 102 ? 28 : compact ? 15 : 21;
            const lblSize = tiny ? 9 : compact ? 10 : 11.5;
            const lblGap = lblSize * 1.18;
            const maxChars = Math.max(
              7,
              Math.floor((rw - padX * 2) / (lblSize * 0.56)),
            );
            const lines = wrapTileLabel(r.label, maxChars);
            const bottomY = ry + rh - padY - (lines.length - 1) * lblGap;
            const tileCx = rx + rw / 2;
            const tileCy = ry + rh / 2;

            return (
              <g
                key={r.label}
                onClick={() => togglePin(r.idx)}
                style={{
                  cursor: "pointer",
                  opacity: isDimmed ? 0.6 : 1,
                  transform: isActive ? "scale(1.012)" : "scale(1)",
                  transformOrigin: `${tileCx.toFixed(1)}px ${tileCy.toFixed(1)}px`,
                  transition: reduced
                    ? "none"
                    : "opacity 220ms cubic-bezier(0.23, 1, 0.32, 1), transform 220ms cubic-bezier(0.23, 1, 0.32, 1)",
                }}
              >
                <g clipPath={`url(#${clipPrefix}-t-${r.idx})`}>
                  <rect
                    x={rx.toFixed(1)}
                    y={ry.toFixed(1)}
                    width={rw.toFixed(1)}
                    height={rh.toFixed(1)}
                    fill={pal.bg}
                  />
                  <text
                    x={(rx + padX).toFixed(1)}
                    y={(ry + padY + valSize * 0.85).toFixed(1)}
                    fill={pal.fg}
                    className="num"
                    style={{
                      fontSize: valSize,
                      fontWeight: 900,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {r.value}
                    {unit}
                  </text>
                  <text
                    x={(rx + padX).toFixed(1)}
                    y={bottomY.toFixed(1)}
                    fill={pal.sub}
                    style={{
                      fontSize: lblSize,
                      fontWeight: 600,
                    }}
                  >
                    {lines.map((ln, li) => (
                      <tspan
                        key={li}
                        x={(rx + padX).toFixed(1)}
                        dy={li === 0 ? 0 : lblGap}
                      >
                        {ln}
                      </tspan>
                    ))}
                  </text>
                </g>
                {isActive && (
                  <rect
                    x={(rx + 1).toFixed(1)}
                    y={(ry + 1).toFixed(1)}
                    width={Math.max(0, rw - 2).toFixed(1)}
                    height={Math.max(0, rh - 2).toFixed(1)}
                    fill="none"
                    stroke="var(--foreground)"
                    strokeWidth="2"
                  />
                )}
              </g>
            );
          })}
        </svg>
      ) : isMobile ? (
        (() => {
          const dialW = 340;
          const dCx = dialW / 2;
          const dCy = dialW / 2;
          const rIn = 62;
          const dMaxR = 144;
          const dGap = 0.03;
          const focusIdx = activeIdx ?? 0;
          const active = items[focusIdx] ?? items[0];
          const hubLines = twoLines(active?.label ?? "", true);

          return (
            <svg
              viewBox={`0 0 ${dialW} ${dialW}`}
              className="w-full max-w-[330px] mx-auto h-auto block select-none overflow-visible"
              role="img"
              aria-label={ariaLabel}
            >
              {[0.42, 0.72, 1.0].map((f) => {
                const rr = rIn + f * (dMaxR - rIn);
                return (
                  <circle
                    key={f}
                    cx={dCx}
                    cy={dCy}
                    r={rr.toFixed(1)}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity={0.11}
                    strokeWidth={0.75}
                    strokeDasharray="2 4"
                  />
                );
              })}
              <line
                x1={dCx}
                y1={dCy - dMaxR - 8}
                x2={dCx}
                y2={dCy - rIn}
                stroke="currentColor"
                strokeOpacity={0.09}
                strokeWidth={0.75}
              />

              {items.map((it, i) => {
                const a0 = (i / n) * Math.PI * 2 - Math.PI / 2 + dGap;
                const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - dGap;
                const aMid = (a0 + a1) / 2;
                const rOut = rIn + Math.sqrt(it.value / maxV) * (dMaxR - rIn);
                const isFocused = i === focusIdx;
                const baseOp = 0.28 + 0.62 * (it.value / maxV);
                const fillOp = isFocused
                  ? 0.96
                  : Math.max(0.22, baseOp * 0.46);
                const numR = rOut + 13;
                const nx = +(dCx + Math.cos(aMid) * numR).toFixed(1);
                const ny = +(dCy + Math.sin(aMid) * numR + 3.5).toFixed(1);

                return (
                  <g
                    key={it.label}
                    onClick={() => togglePin(i)}
                    style={{
                      cursor: "pointer",
                      transform: isFocused ? "scale(1.035)" : "scale(1)",
                      transformOrigin: `${dCx}px ${dCy}px`,
                      transition: reduced
                        ? "none"
                        : "transform 200ms cubic-bezier(0.23, 1, 0.32, 1)",
                    }}
                  >
                    {/* Generous transparent tap wedge so small slices are easy to tap */}
                    <path
                      d={annularWedge(dCx, dCy, a0 - dGap, a1 + dGap, rIn, dMaxR + 18)}
                      fill="transparent"
                    />
                    <path
                      d={annularWedge(dCx, dCy, a0, a1, rIn + 3, rOut)}
                      fill={ACCENT}
                      fillOpacity={fillOp}
                      style={{
                        transition: reduced ? "none" : "fill-opacity 180ms ease",
                      }}
                    />
                    {isFocused && (
                      <path
                        d={arcPath(dCx, dCy, a0, a1, rOut + 3.5)}
                        fill="none"
                        stroke={BRASS}
                        strokeWidth={2.3}
                        strokeLinecap="round"
                      />
                    )}
                    <text
                      x={nx}
                      y={ny}
                      textAnchor="middle"
                      className="num pointer-events-none"
                      fill={isFocused ? ACCENT : "var(--muted)"}
                      style={{
                        fontSize: 9.5,
                        fontWeight: isFocused ? 800 : 600,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </text>
                  </g>
                );
              })}

              {/* Hollow precision center hub — tap to release pinned focus */}
              <g
                onClick={() => togglePin(null)}
                style={{ cursor: "pointer" }}
              >
                <circle
                  cx={dCx}
                  cy={dCy}
                  r={rIn}
                  fill="var(--paper)"
                  stroke="rgba(22,19,14,0.14)"
                  strokeWidth={1}
                />
                <text
                  x={dCx}
                  y={dCy - 25}
                  textAnchor="middle"
                  className="num"
                  fill="var(--muted)"
                  style={{
                    fontSize: 8.5,
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                  }}
                >
                  № {String(focusIdx + 1).padStart(2, "0")} /{" "}
                  {String(n).padStart(2, "0")}
                </text>
                <text
                  x={dCx}
                  y={dCy + 4}
                  textAnchor="middle"
                  className="num"
                  fill={ACCENT}
                  style={{
                    fontSize: 28,
                    fontWeight: 900,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {active?.value}
                  {unit}
                </text>
                <text
                  x={dCx}
                  y={dCy + 20}
                  textAnchor="middle"
                  className="fill-foreground"
                  style={{ fontSize: 9.5, fontWeight: 600 }}
                >
                  {hubLines[0]}
                </text>
                {hubLines[1] && (
                  <text
                    x={dCx}
                    y={dCy + 31}
                    textAnchor="middle"
                    className="fill-foreground"
                    style={{ fontSize: 9.5, fontWeight: 600 }}
                  >
                    {hubLines[1]}
                  </text>
                )}
              </g>
            </svg>
          );
        })()
      ) : (
        <svg
          viewBox={`0 0 ${W} ${W}`}
          className="w-full h-auto block select-none overflow-visible"
          role="img"
          aria-label={ariaLabel}
        >
          {petals.map((p, i) => {
            const lr = p.r + labelFont + 12;
            const lx = +(cx + Math.cos(p.aMid) * lr).toFixed(2);
            const ly = +(cy + Math.sin(p.aMid) * lr).toFixed(2);
            const anchor =
              Math.cos(p.aMid) > 0.25
                ? "start"
                : Math.cos(p.aMid) < -0.25
                  ? "end"
                  : "middle";
            const lines = twoLines(p.label);
            const ty =
              ly -
              (lines.length === 2 ? labelFont * 0.75 : 0) -
              (Math.sin(p.aMid) < -0.6 ? labelFont : 0);
            const t = Math.min(1, Math.max(0, reveal * n - i));
            const eased = 1 - Math.pow(1 - t, 2);
            return (
              <g key={p.label}>
                <path
                  className="rose-petal"
                  d={petalPath(cx, cy, p.a0, p.a1, p.r, sweep)}
                  fill={ACCENT}
                  fillOpacity={0.32 + 0.58 * (p.value / maxV)}
                  style={{
                    transform: `scale(${0.02 + 0.98 * eased})`,
                    transformOrigin: `${cx}px ${cy}px`,
                  }}
                />
                <g className="rose-label" style={{ opacity: t }}>
                  <text
                    x={lx}
                    y={ty}
                    textAnchor={anchor}
                    className="fill-foreground"
                    style={{ fontSize: labelFont, fontWeight: 600 }}
                  >
                    {lines[0]}
                  </text>
                  {lines[1] && (
                    <text
                      x={lx}
                      y={ty + lineGap}
                      textAnchor={anchor}
                      className="fill-foreground"
                      style={{ fontSize: labelFont, fontWeight: 600 }}
                    >
                      {lines[1]}
                    </text>
                  )}
                  <text
                    x={lx}
                    y={ty + (lines[1] ? lineGap * 2 : lineGap)}
                    textAnchor={anchor}
                    fill={ACCENT}
                    style={{ fontSize: labelFont, fontWeight: 800 }}
                  >
                    {p.value}
                    {unit}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      )}

      {/* accessible fallback */}
      <ul className="sr-only">
        {items.map((it) => (
          <li key={it.label}>
            {it.label}: {it.value}
            {unit}
          </li>
        ))}
      </ul>
    </div>
  );
}
