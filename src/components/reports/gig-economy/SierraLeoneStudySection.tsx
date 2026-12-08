'use client';

/**
 * Section 02 — Readability-First Research Design, Scroll-Choreographed Official
 * Sierra Leone 5-Province Map Tour, and Human-Scale Sample Ratios (PDF pp. 18–22).
 *
 * Structure:
 * 1. Top 3-column plain-English fieldwork summary (zero clicks required).
 * 2. Pinned scroll-tour of Sierra Leone's 5 administrative regions (h-[320vh]):
 *    - Right: Large, cartographically accurate GADM v4.1 Sierra Leone 14-district map
 *      that smoothly pans & zooms across each region as you scroll, tracing a dashed
 *      fieldwork route from Freetown → Bo → Kenema → Makeni → Port Loko.
 *    - Left corner: Clean editorial dossier for the active region (exact surveyed age
 *      span + inline median ruler, hubs, ground reality, and clickable 5-region switcher).
 * 3. Below the map: Compact 4-column "Out of every 10 people surveyed..." human ratios
 *    (Figure 2) + 10-institution desk evidence colophon.
 */

import { useEffect, useRef, useState } from 'react';
import type { SampleRegion } from '@/data/reports/gig-economy-feasibility';
import {
  SL_DISTRICTS,
  SL_HUB_CITIES,
  SL_MAP_GRATICULE,
} from '@/data/reports/sierra-leone-map';

const EMERALD = '#156144';
const SIGNAL = '#C8442A';
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

const AXIS_MIN = 15;
const AXIS_MAX = 60;
const pctPos = (age: number) => ((age - AXIS_MIN) / (AXIS_MAX - AXIS_MIN)) * 100;

interface CameraBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

// Gentle 1.25x regional camera frames keeping Sierra Leone's national silhouette visible
const REGION_CAMERAS: Record<string, CameraBox> = {
  'Western Area': { x: -18, y: 65, w: 345, h: 345 },
  'Southern Province': { x: 45, y: 100, w: 360, h: 360 },
  'Eastern Province': { x: 100, y: 72, w: 348, h: 348 },
  'Northern Province': { x: 52, y: -4, w: 368, h: 368 },
  'North-Western Province': { x: -12, y: 16, w: 344, h: 344 },
};

const FULL_CAMERA: CameraBox = { x: 0, y: 0, w: 440, h: 440 };

interface ProvinceLabelPos {
  region: string;
  label: string;
  x: number;
  y: number;
}

const PROVINCE_LABELS: readonly ProvinceLabelPos[] = [
  { region: 'North-Western Province', label: 'NORTH-WEST', x: 92, y: 130 },
  { region: 'Northern Province', label: 'NORTHERN', x: 242, y: 108 },
  { region: 'Eastern Province', label: 'EASTERN', x: 334, y: 222 },
  { region: 'Southern Province', label: 'SOUTHERN', x: 184, y: 326 },
];

// Tour sequence matches regions array order: Western → Southern → Eastern → Northern → North-Western
const TOUR_CITY_ORDER = ['Freetown', 'Bo', 'Kenema', 'Makeni', 'Port Loko'] as const;

interface HumanRatio {
  id: string;
  headline: string;
  stat: string;
  detail: string;
  filled: number;
  halfDot?: boolean;
  tone: 'emerald' | 'terracotta';
}

export function SierraLeoneStudySection({
  womenPct,
  menPct,
  neetPct,
  pwdPct,
  medianAge,
  peakCohort,
  regions,
  deskSources,
}: {
  womenPct: number;
  menPct: number;
  neetPct: number;
  pwdPct: number;
  medianAge: string;
  peakCohort: string;
  regions: readonly SampleRegion[];
  deskSources: readonly string[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const ratiosRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [ratiosInView, setRatiosInView] = useState(false);

  // Smooth camera state (interpolates SVG viewBox directly without React re-renders)
  const camRef = useRef<CameraBox>({ ...(REGION_CAMERAS['Western Area'] ?? FULL_CAMERA) });
  const targetCamRef = useRef<CameraBox>({ ...(REGION_CAMERAS['Western Area'] ?? FULL_CAMERA) });
  const camRafRef = useRef<number>(0);

  useEffect(() => {
    if (typeof matchMedia === 'undefined') return;
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Scroll listener drives active region (0..4) across the pinned map runway
  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduced) return;

    const onScroll = () => {
      if (manualLock) return;
      const rect = track.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp(-rect.top / span, 0, 1);
      const nextIdx = Math.min(regions.length - 1, Math.floor(progress * regions.length));
      setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [regions.length, manualLock, reduced]);

  // Release manual click lock once user scrolls meaningfully again
  useEffect(() => {
    if (!manualLock) return;
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 70) {
        setManualLock(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [manualLock]);

  // Smooth RAF camera glide whenever activeIdx changes (0% CPU once settled)
  useEffect(() => {
    const activeName = regions[activeIdx]?.name ?? 'Western Area';
    const nextCam = reduced
      ? FULL_CAMERA
      : (REGION_CAMERAS[activeName] ?? FULL_CAMERA);
    targetCamRef.current = { ...nextCam };

    const svg = svgRef.current;
    if (!svg) return;

    if (reduced) {
      camRef.current = { ...nextCam };
      svg.setAttribute(
        'viewBox',
        `${nextCam.x} ${nextCam.y} ${nextCam.w} ${nextCam.h}`,
      );
      return;
    }

    if (camRafRef.current) cancelAnimationFrame(camRafRef.current);

    const step = () => {
      const c = camRef.current;
      const t = targetCamRef.current;
      const dx = t.x - c.x;
      const dy = t.y - c.y;
      const dw = t.w - c.w;
      const dh = t.h - c.h;

      if (
        Math.abs(dx) < 0.15 &&
        Math.abs(dy) < 0.15 &&
        Math.abs(dw) < 0.15 &&
        Math.abs(dh) < 0.15
      ) {
        camRef.current = { ...t };
        svg.setAttribute('viewBox', `${t.x.toFixed(1)} ${t.y.toFixed(1)} ${t.w.toFixed(1)} ${t.h.toFixed(1)}`);
        camRafRef.current = 0;
        return;
      }

      c.x += dx * 0.11;
      c.y += dy * 0.11;
      c.w += dw * 0.11;
      c.h += dh * 0.11;
      svg.setAttribute(
        'viewBox',
        `${c.x.toFixed(1)} ${c.y.toFixed(1)} ${c.w.toFixed(1)} ${c.h.toFixed(1)}`,
      );
      camRafRef.current = requestAnimationFrame(step);
    };

    camRafRef.current = requestAnimationFrame(step);
    return () => {
      if (camRafRef.current) cancelAnimationFrame(camRafRef.current);
    };
  }, [activeIdx, regions, reduced]);

  // Trigger human-ratio dot animation when scrolled into view
  useEffect(() => {
    const node = ratiosRef.current;
    if (!node || ratiosInView) return;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setRatiosInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRatiosInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [ratiosInView, reduced]);

  const handleSelectRegion = (regionName: string) => {
    const idx = regions.findIndex((r) => r.name === regionName);
    if (idx >= 0) {
      setManualLock(true);
      setActiveIdx(idx);
    }
  };

  const activeRegion = regions[activeIdx] ?? regions[0];
  const activeIsNW = activeRegion.medianAge <= 23;
  const activeAccent = activeIsNW ? SIGNAL : EMERALD;

  // Ordered hub cities for the progressive fieldwork tour route
  const tourCities = TOUR_CITY_ORDER.map((name) =>
    SL_HUB_CITIES.find((c) => c.name === name),
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const freetown = SL_HUB_CITIES.find((c) => c.name === 'Freetown');

  const humanRatios: HumanRatio[] = [
    {
      id: 'age',
      headline: 'Over 5 were in their 20s',
      stat: `${peakCohort} · median ${medianAge}`,
      detail: 'Ages ranged 15–59 nationwide, peaking sharply in 20–29.',
      filled: 5,
      halfDot: true,
      tone: 'emerald',
    },
    {
      id: 'women',
      headline: '3 were women',
      stat: `${womenPct}% Women · ${menPct}% Men`,
      detail: 'Nearly one-third female across online and paper surveys.',
      filled: 3,
      tone: 'emerald',
    },
    {
      id: 'neet',
      headline: '2 were NEET',
      stat: `${neetPct}% NEET`,
      detail: 'Not in Education, Employment, or Training.',
      filled: 2,
      tone: 'terracotta',
    },
    {
      id: 'pwd',
      headline: '1 was a person with a disability',
      stat: `${pwdPct}% PWDs`,
      detail: 'Deliberate outreach to surface accessibility barriers.',
      filled: 1,
      tone: 'emerald',
    },
  ];

  const initCam = reduced ? FULL_CAMERA : (REGION_CAMERAS['Western Area'] ?? FULL_CAMERA);

  return (
    <div>
      {/* 1. Editorial Header + Plain-English 3-Pillar Fieldwork Summary (Zero clicks required) */}
      <div className="max-w-[52rem]">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
          Section 02 · Research Design, Sample &amp; 5 Regions (PDF pp. 18–22)
        </div>
        <h2 className="mt-3 font-black tracking-[-0.035em] leading-[0.98] text-[clamp(2.2rem,5vw,3.75rem)]">
          How MoCTI studied the whole country—not just Freetown.
        </h2>
        <p className="mt-4 font-serif text-lg md:text-xl leading-relaxed text-foreground/72 max-w-[60ch]">
          Before acting on any national study, founders need to know how the data was gathered, where fieldwork reached, and who actually answered.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8 border-t-[1.5px] border-b border-foreground/20 py-7">
        <div className="md:pr-6 md:border-r md:border-foreground/12">
          <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-accent">
            01 · On the ground
          </div>
          <div className="mt-2 font-black tracking-[-0.03em] text-2xl md:text-[26px] leading-tight">
            700+ surveyed{' '}
            <span className="font-normal text-foreground/45 text-lg">+ Rural FGDs</span>
          </div>
          <p className="mt-2 font-serif text-[15.5px] leading-relaxed text-foreground/70">
            Administered online and on paper in offline districts across all five regions, paired with rural focus groups for youth, women, and persons with disabilities.
          </p>
        </div>

        <div className="md:pr-6 md:border-r md:border-foreground/12 pt-5 md:pt-0 border-t md:border-t-0 border-foreground/12">
          <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-accent">
            02 · Inside institutions
          </div>
          <div className="mt-2 font-black tracking-[-0.03em] text-2xl md:text-[26px] leading-tight">
            50+ interviews{' '}
            <span className="font-normal text-foreground/45 text-lg">(KIIs)</span>
          </div>
          <p className="mt-2 font-serif text-[15.5px] leading-relaxed text-foreground/70">
            In-depth interviews across four pillars: Public Sector MDAs, private employers, digital training hubs, and civil society advocates.
          </p>
        </div>

        <div className="pt-5 md:pt-0 border-t md:border-t-0 border-foreground/12">
          <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-foreground/75">
            03 · Beyond borders
          </div>
          <div className="mt-2 font-black tracking-[-0.03em] text-2xl md:text-[26px] leading-tight">
            11 peer nations{' '}
            <span className="font-normal text-foreground/45 text-lg">+ 10 sources</span>
          </div>
          <p className="mt-2 font-serif text-[15.5px] leading-relaxed text-foreground/70">
            Benchmarked against 5 African gig leaders (GH, NG, UG, KE, ZA), 6 ECOWAS neighbors, and 10 global research institutions.
          </p>
        </div>
      </div>

      {/* 2. Pinned Scroll-Choreographed Sierra Leone 5-Region Map Tour */}
      <div
        ref={trackRef}
        className={reduced ? 'relative py-12' : 'relative h-[320vh] mt-4'}
      >
        <div
          className={
            reduced
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 items-end'
              : 'sticky top-0 min-h-screen flex items-center py-10 md:py-12'
          }
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            {/* Left/Bottom Corner (5 cols): Editorial Region Explanation */}
            <div className="lg:col-span-5 order-2 lg:order-1 pb-2">
              <div className="flex items-center justify-between gap-3">
                <span
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] transition-colors duration-300"
                  style={{ color: activeAccent }}
                >
                  Region {String(activeIdx + 1).padStart(2, '0')} of 05 · Fieldwork Tour
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-foreground/40">
                  {activeRegion.range} yrs
                </span>
              </div>

              <div key={activeRegion.name} className="mt-4 panel-swap">
                <h3 className="font-black tracking-[-0.035em] leading-[0.98] text-[clamp(2rem,4vw,3.1rem)] text-foreground">
                  {activeRegion.name}
                </h3>

                {/* Single clean inline age-span ruler right inside the region dossier */}
                <div className="mt-5 border-y border-foreground/14 py-3.5">
                  <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-foreground/50">Surveyed age span (15–60y)</span>
                    <span className="font-bold num" style={{ color: activeAccent }}>
                      Ages {activeRegion.range} · Median {activeRegion.medianApprox}
                    </span>
                  </div>
                  <div className="mt-2.5 relative h-3.5 w-full">
                    <div className="absolute inset-x-0 top-1/2 h-px bg-foreground/15 -translate-y-1/2" />
                    <div
                      className="absolute top-1/2 h-[3px] -translate-y-1/2"
                      style={{
                        left: `${pctPos(activeRegion.minAge)}%`,
                        width: `${pctPos(activeRegion.maxAge) - pctPos(activeRegion.minAge)}%`,
                        backgroundColor: activeAccent,
                      }}
                    />
                    <span
                      className="absolute top-1/2 h-3 w-3 rounded-full border-2 border-background"
                      style={{
                        left: `${pctPos(activeRegion.medianAge)}%`,
                        backgroundColor: activeAccent,
                        transform: 'translate(-50%, -50%)',
                      }}
                    />
                  </div>
                </div>

                <p className="mt-5 font-serif text-lg md:text-[20px] leading-[1.55] text-foreground/80 max-w-[42ch]">
                  {activeRegion.note}
                </p>

                <div className="mt-4">
                  <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-foreground/42">
                    Regional Hub Anchors
                  </div>
                  <div className="mt-1 font-mono text-[11px] leading-relaxed text-foreground/72">
                    {activeRegion.hubs}
                  </div>
                </div>
              </div>

              {/* Interactive 5-region step pills */}
              <div
                role="tablist"
                aria-label="Sierra Leone administrative regions"
                className="mt-7 flex flex-wrap gap-2"
              >
                {regions.map((r, idx) => {
                  const isAct = idx === activeIdx;
                  const col = r.medianAge <= 23 ? SIGNAL : EMERALD;
                  return (
                    <button
                      key={r.name}
                      type="button"
                      role="tab"
                      aria-selected={isAct}
                      onClick={() => handleSelectRegion(r.name)}
                      className="cursor-pointer px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] border transition-all duration-200"
                      style={
                        isAct
                          ? {
                              backgroundColor: col,
                              borderColor: col,
                              color: '#F8F0E7',
                            }
                          : {
                              backgroundColor: 'transparent',
                              borderColor: 'rgba(14,14,13,0.18)',
                              color: 'rgba(14,14,13,0.58)',
                            }
                      }
                    >
                      0{idx + 1} · {r.shortName}
                    </button>
                  );
                })}
              </div>

              {!reduced && (
                <p className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.2em] text-foreground/40">
                  Scroll to pan across all 5 provinces · or click any region on the map
                </p>
              )}
            </div>

            {/* Right Side (7 cols): Large Pinned Cartographic Sierra Leone Map */}
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-center">
              <div className="w-full max-w-[580px]">
                <svg
                  ref={svgRef}
                  viewBox={`${initCam.x} ${initCam.y} ${initCam.w} ${initCam.h}`}
                  className="w-full h-auto max-h-[68vh] overflow-hidden select-none"
                  role="img"
                  aria-label="Cartographically accurate administrative map of Sierra Leone panning across all five regions"
                >
                  {/* Subtle lat/lon graticule hairlines */}
                  <g aria-hidden="true" opacity={0.4}>
                    <line
                      x1={-40}
                      y1={SL_MAP_GRATICULE.lat9}
                      x2={480}
                      y2={SL_MAP_GRATICULE.lat9}
                      stroke="currentColor"
                      strokeOpacity={0.14}
                      strokeDasharray="2 5"
                    />
                    <line
                      x1={-40}
                      y1={SL_MAP_GRATICULE.lat8}
                      x2={480}
                      y2={SL_MAP_GRATICULE.lat8}
                      stroke="currentColor"
                      strokeOpacity={0.14}
                      strokeDasharray="2 5"
                    />
                    <line
                      x1={SL_MAP_GRATICULE.lon12}
                      y1={-40}
                      x2={SL_MAP_GRATICULE.lon12}
                      y2={480}
                      stroke="currentColor"
                      strokeOpacity={0.14}
                      strokeDasharray="2 5"
                    />
                    <line
                      x1={SL_MAP_GRATICULE.lon11}
                      y1={-40}
                      x2={SL_MAP_GRATICULE.lon11}
                      y2={480}
                      stroke="currentColor"
                      strokeOpacity={0.14}
                      strokeDasharray="2 5"
                    />
                    <text
                      x={46}
                      y={372}
                      className="font-serif italic"
                      fontSize={10}
                      fill="currentColor"
                      fillOpacity={0.42}
                    >
                      Atlantic Ocean
                    </text>
                  </g>

                  {/* Official GADM v4.1 14 districts grouped by 5 provinces */}
                  {SL_DISTRICTS.map((dist) => {
                    const isSelected = dist.region === activeRegion.name;
                    const isNW = dist.region === 'North-Western Province';
                    const fill = isNW ? SIGNAL : EMERALD;
                    const fillOpacity = isSelected ? 0.86 : 0.1;

                    return (
                      <path
                        key={dist.id}
                        d={dist.d}
                        fill={fill}
                        fillOpacity={fillOpacity}
                        stroke={isSelected ? '#0E0E0D' : 'rgba(14,14,13,0.3)'}
                        strokeWidth={isSelected ? 1.05 : 0.65}
                        strokeLinejoin="round"
                        className="cursor-pointer transition-[fill-opacity,stroke] duration-500"
                        onClick={() => handleSelectRegion(dist.region)}
                      >
                        <title>{`${dist.name} District (${dist.region})`}</title>
                      </path>
                    );
                  })}

                  {/* Progressive fieldwork route connecting visited hub cities */}
                  {tourCities.map((city, idx) => {
                    if (idx === 0) return null;
                    const prev = tourCities[idx - 1];
                    const reached = idx <= activeIdx;
                    return (
                      <line
                        key={`${prev.name}-${city.name}`}
                        x1={prev.x}
                        y1={prev.y}
                        x2={city.x}
                        y2={city.y}
                        stroke={idx === 4 ? SIGNAL : EMERALD}
                        strokeOpacity={reached ? 0.55 : 0.12}
                        strokeWidth={reached ? 1.35 : 0.9}
                        strokeDasharray="3 4"
                        className="pointer-events-none transition-opacity duration-500"
                      />
                    );
                  })}

                  {/* Province labels (4 large provinces) */}
                  {PROVINCE_LABELS.map((pl) => {
                    const isAct = pl.region === activeRegion.name;
                    const reg = regions.find((r) => r.name === pl.region);
                    return (
                      <g key={pl.region} className="pointer-events-none">
                        <text
                          x={pl.x}
                          y={pl.y}
                          textAnchor="middle"
                          className="font-mono transition-colors duration-300"
                          fontSize={isAct ? 9.5 : 8}
                          fontWeight={isAct ? 800 : 600}
                          letterSpacing="0.09em"
                          fill={isAct ? '#FAF8F3' : 'rgba(14,14,13,0.5)'}
                        >
                          {pl.label}
                        </text>
                        {isAct && reg && (
                          <text
                            x={pl.x}
                            y={pl.y + 11}
                            textAnchor="middle"
                            className="font-mono"
                            fontSize={7.5}
                            fontWeight={600}
                            fill="rgba(250,248,243,0.9)"
                          >
                            median {reg.medianApprox}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Western Area (Freetown) dedicated Atlantic leader callout */}
                  {freetown && (
                    <g
                      className="cursor-pointer"
                      onClick={() => handleSelectRegion('Western Area')}
                    >
                      <line
                        x1={freetown.x - 4}
                        y1={freetown.y + 4}
                        x2={20}
                        y2={278}
                        stroke={activeRegion.name === 'Western Area' ? EMERALD : 'rgba(14,14,13,0.35)'}
                        strokeWidth={activeRegion.name === 'Western Area' ? 1.4 : 0.9}
                      />
                      <text
                        x={6}
                        y={292}
                        className="font-mono"
                        fontSize={activeRegion.name === 'Western Area' ? 9 : 7.8}
                        fontWeight={800}
                        letterSpacing="0.08em"
                        fill={activeRegion.name === 'Western Area' ? EMERALD : 'rgba(14,14,13,0.52)'}
                      >
                        WESTERN AREA
                      </text>
                      <text
                        x={6}
                        y={303}
                        className="font-mono"
                        fontSize={7.5}
                        fill="rgba(14,14,13,0.55)"
                      >
                        Freetown · ~25 yrs
                      </text>
                    </g>
                  )}

                  {/* 5 Hub City Pins with crisp focus beacon on active region */}
                  {SL_HUB_CITIES.map((city) => {
                    const isAct = city.region === activeRegion.name;
                    const isFreetown = city.name === 'Freetown';
                    const col = city.region === 'North-Western Province' ? SIGNAL : EMERALD;
                    return (
                      <g
                        key={city.name}
                        className="cursor-pointer"
                        onClick={() => handleSelectRegion(city.region)}
                      >
                        {isFreetown && (
                          <circle cx={city.x} cy={city.y} r={22} fill="transparent" />
                        )}
                        {isAct && (
                          <>
                            <circle
                              cx={city.x}
                              cy={city.y}
                              r={13}
                              fill="none"
                              stroke={col}
                              strokeOpacity={0.35}
                              strokeWidth={1.1}
                            />
                            <circle
                              cx={city.x}
                              cy={city.y}
                              r={7.5}
                              fill="none"
                              stroke="#FAF8F3"
                              strokeOpacity={0.92}
                              strokeWidth={1.4}
                            />
                          </>
                        )}
                        <circle
                          cx={city.x}
                          cy={city.y}
                          r={isAct ? 3.8 : 2.6}
                          fill={isAct ? '#FAF8F3' : '#0E0E0D'}
                          stroke={isAct ? '#0E0E0D' : '#FAF8F3'}
                          strokeWidth={1.2}
                        />
                        {!isFreetown && (
                          <text
                            x={city.x}
                            y={city.y + 12}
                            textAnchor="middle"
                            className="pointer-events-none font-mono"
                            fontSize={isAct ? 8.2 : 7.2}
                            fontWeight={isAct ? 700 : 500}
                            fill={isAct ? '#FAF8F3' : 'rgba(14,14,13,0.58)'}
                          >
                            {city.name}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-2 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.16em] text-foreground/40">
                  <span>Sierra Leone · GADM v4.1 (14 Districts · 5 Regions)</span>
                  <span>Mercator Projection</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Screen-reader parity for all 5 regions */}
        <ol className="sr-only">
          {regions.map((r) => (
            <li key={r.name}>
              {r.name}: ages {r.range}, median {r.medianApprox}. {r.note} Hubs: {r.hubs}.
            </li>
          ))}
        </ol>
      </div>

      {/* 3. Human-Scale Sample Ratios ("Out of every 10 people surveyed..." — Figure 2) */}
      <div
        ref={ratiosRef}
        className="mt-8 md:mt-12 border-t border-foreground/20 pt-10"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
              Who answered the 700+ surveys (Figure 2, p. 20)
            </div>
            <h3 className="mt-2 font-black tracking-[-0.03em] leading-[1.06] text-2xl md:text-3xl text-foreground">
              Out of every 10 people surveyed…
            </h3>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/45">
            Online &amp; offline districts · All 5 regions
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {humanRatios.map((item, rowIdx) => {
            const col = item.tone === 'terracotta' ? SIGNAL : EMERALD;
            return (
              <div key={item.id} className="border-t border-foreground/15 pt-4">
                <div
                  className="font-mono num text-[11px] font-bold uppercase tracking-[0.12em]"
                  style={{ color: col }}
                >
                  {item.stat}
                </div>
                <div className="mt-1.5 text-[16px] font-extrabold tracking-[-0.015em] leading-snug text-foreground">
                  {item.headline}
                </div>
                <p className="mt-1.5 font-serif text-[14.5px] leading-snug text-foreground/65">
                  {item.detail}
                </p>

                {/* 10-person proportional dot strip */}
                <div className="mt-3.5 flex items-center gap-1.5" aria-hidden="true">
                  {Array.from({ length: 10 }).map((_, dotIdx) => {
                    const isFull = dotIdx < item.filled;
                    const isHalf = item.halfDot && dotIdx === item.filled;
                    const delay = rowIdx * 80 + dotIdx * 25;
                    return (
                      <span
                        key={dotIdx}
                        className="h-3.5 w-3.5 rounded-full border-[1.5px]"
                        style={{
                          borderColor:
                            isFull || isHalf ? col : 'rgba(14,14,13,0.2)',
                          background: !ratiosInView
                            ? 'transparent'
                            : isFull
                              ? col
                              : isHalf
                                ? `linear-gradient(90deg, ${col} 50%, transparent 50%)`
                                : 'transparent',
                          transform: ratiosInView ? 'scale(1)' : 'scale(0.65)',
                          transition: `transform 360ms ${EASE} ${delay}ms, background 240ms ease ${delay}ms`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desk Review Institutional Colophon */}
      <div className="mt-12 pt-5 border-t border-foreground/12 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-foreground/62">
        <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-foreground/80">
          Desk Evidence Base (10):
        </span>
        <span className="font-serif text-[15px] leading-relaxed">
          {deskSources.join(' · ')}
        </span>
      </div>
    </div>
  );
}
