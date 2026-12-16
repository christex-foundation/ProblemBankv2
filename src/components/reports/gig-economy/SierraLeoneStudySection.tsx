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
import { useAnchoredScrollIndex } from './useAnchoredScrollIndex';
import {
  SL_DISTRICTS,
  SL_HUB_CITIES,
  SL_MAP_GRATICULE,
} from '@/data/reports/sierra-leone-map';

const EMERALD = '#156144';
const SIGNAL = '#8E2F22';
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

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
}: {
  womenPct: number;
  menPct: number;
  neetPct: number;
  pwdPct: number;
  medianAge: string;
  peakCohort: string;
  regions: readonly SampleRegion[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const ratiosRef = useRef<HTMLDivElement>(null);

  const [reduced, setReduced] = useState(false);
  const [ratiosInView, setRatiosInView] = useState(false);
  const [activeIdx, selectIndex] = useAnchoredScrollIndex({
    trackRef,
    count: regions.length,
    reduced,
  });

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

    let lastTime = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const alpha = 1 - Math.exp(-7 * dt);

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

      c.x += dx * alpha;
      c.y += dy * alpha;
      c.w += dw * alpha;
      c.h += dh * alpha;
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
    if (idx >= 0) selectIndex(idx);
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
      headline: 'More than 5 are in their 20s',
      stat: `${peakCohort} · median ${medianAge}`,
      detail: 'Respondents ranged from 15 to 59 across all five regions, with over half aged 20 to 29.',
      filled: 5,
      halfDot: true,
      tone: 'emerald',
    },
    {
      id: 'women',
      headline: '3 are women',
      stat: `${womenPct}% Women · ${menPct}% Men`,
      detail: 'Women accounted for close to a third of responses across online and paper surveys.',
      filled: 3,
      tone: 'emerald',
    },
    {
      id: 'neet',
      headline: '2 are NEET',
      stat: `${neetPct}% NEET`,
      detail: 'Not in Education, Employment, or Training, reached across online and paper forms.',
      filled: 2,
      tone: 'terracotta',
    },
    {
      id: 'pwd',
      headline: '1 is a person with a disability',
      stat: `${pwdPct}% PWDs`,
      detail: 'Targeted outreach brought persons with disabilities into the sample to record access barriers.',
      filled: 1,
      tone: 'emerald',
    },
  ];

  const initCam = reduced ? FULL_CAMERA : (REGION_CAMERAS['Western Area'] ?? FULL_CAMERA);

  return (
    <div>
      {/* 1. Editorial Header + Plain-English 3-Pillar Fieldwork Summary (Zero clicks required) */}
      <div className="max-w-[52rem]">
        <h2 className="font-black tracking-[-0.035em] leading-[0.98] text-[clamp(2.2rem,5vw,3.75rem)]">
          How this study was conducted across Sierra Leone.
        </h2>
      </div>

      <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8 border-t border-foreground/15 py-6">
        <div className="md:pr-6 md:border-r md:border-foreground/12">
          <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-accent">
            01 · Field surveys &amp; FGDs
          </div>
          <div className="mt-2 font-black tracking-[-0.03em] text-2xl md:text-[26px] leading-tight">
            700+ surveys{' '}
            <span className="font-normal text-muted text-lg">+ Rural FGDs</span>
          </div>
          <p className="mt-2 font-serif text-[15.5px] leading-relaxed text-foreground/70">
            Enumerators ran online forms and printed questionnaires across offline districts in all five regions. Rural focus groups brought youth, women, and persons with disabilities into the sample.
          </p>
        </div>

        <div className="md:pr-6 md:border-r md:border-foreground/12 pt-5 md:pt-0 border-t md:border-t-0 border-foreground/12">
          <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-accent">
            02 · Stakeholder interviews
          </div>
          <div className="mt-2 font-black tracking-[-0.03em] text-2xl md:text-[26px] leading-tight">
            50+ interviews{' '}
            <span className="font-normal text-muted text-lg">(KIIs)</span>
          </div>
          <p className="mt-2 font-serif text-[15.5px] leading-relaxed text-foreground/70">
            Researchers interviewed leaders across four stakeholder groups: public ministries and agencies, private employers, digital training hubs, and civil society advocates.
          </p>
        </div>

        <div className="pt-5 md:pt-0 border-t md:border-t-0 border-foreground/12">
          <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-foreground/75">
            03 · Benchmarks &amp; desk review
          </div>
          <div className="mt-2 font-black tracking-[-0.03em] text-2xl md:text-[26px] leading-tight">
            9 peer nations{' '}
            <span className="font-normal text-muted text-lg">+ 10 sources</span>
          </div>
          <p className="mt-2 font-serif text-[15.5px] leading-relaxed text-foreground/70">
            Analysts benchmarked Sierra Leone against 5 African gig leaders (GH, NG, UG, KE, ZA) and 6 ECOWAS neighbors (including Ghana and Nigeria), alongside 10 global research institutions.
          </p>
        </div>
      </div>

      {/* 2. Pinned Scroll-Choreographed Sierra Leone 5-Region Map Tour */}
      <div
        ref={trackRef}
        className={reduced ? 'relative py-6' : 'relative h-[220vh] md:h-[230vh] mt-2'}
      >
        <div
          className={
            reduced
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-end'
              : 'sticky top-[56px] sm:top-[64px] py-2 lg:py-3'
          }
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-10 items-end">
            {/* Left/Bottom Corner (5 cols): Editorial Region Explanation */}
            <div className="lg:col-span-5 order-2 lg:order-1 pb-1 lg:pb-2">
              {/* Compact tappable 5-region switcher on mobile/tablet so touch users can also jump directly */}
              <div
                className="lg:hidden mb-2.5 flex items-center gap-1 overflow-x-auto pb-0.5"
                role="tablist"
                aria-label="Select Sierra Leone region"
              >
                {regions.map((r, idx) => {
                  const sel = idx === activeIdx;
                  const shortName = r.name
                    .replace(' Province', '')
                    .replace(' Area', '')
                    .replace('North-Western', 'N-West');
                  const tone = r.medianAge <= 23 ? SIGNAL : EMERALD;
                  return (
                    <button
                      key={`tab-${r.name}`}
                      type="button"
                      role="tab"
                      aria-selected={sel}
                      onClick={() => selectIndex(idx)}
                      className="shrink-0 min-h-[30px] px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] border transition-soft cursor-pointer"
                      style={
                        sel
                          ? { backgroundColor: tone, borderColor: tone, color: '#F4EDE0' }
                          : {
                              backgroundColor: 'transparent',
                              borderColor: 'rgba(14,14,13,0.18)',
                              color: 'rgba(22,19,14,0.7)',
                            }
                      }
                    >
                      {shortName}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] transition-colors duration-300"
                  style={{ color: activeAccent }}
                >
                  Region {String(activeIdx + 1).padStart(2, '0')} of 05
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-muted">
                  Ages {activeRegion.range} · Median {activeRegion.medianApprox}
                </span>
              </div>

              <div key={activeRegion.name} className="mt-2 sm:mt-3 lg:mt-4 panel-swap">
                <h3 className="font-black tracking-[-0.035em] leading-[1.02] text-[1.55rem] sm:text-3xl lg:text-[clamp(2rem,4vw,3.1rem)] text-foreground">
                  {activeRegion.name}
                </h3>

                <p className="mt-2 sm:mt-3 lg:mt-5 font-serif text-[14.5px] sm:text-lg md:text-[20px] leading-[1.48] lg:leading-[1.55] text-foreground/80 max-w-[42ch]">
                  {activeRegion.note}
                </p>

                <div className="mt-2.5 sm:mt-4">
                  <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    Regional Hub Anchors
                  </div>
                  <div className="mt-0.5 sm:mt-1 font-mono text-[10.5px] sm:text-[11px] leading-relaxed text-foreground/72">
                    {activeRegion.hubs}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side (7 cols): Large Pinned Cartographic Sierra Leone Map */}
            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-center">
              <div className="w-full max-w-[580px]">
                <svg
                  ref={svgRef}
                  viewBox={`${initCam.x} ${initCam.y} ${initCam.w} ${initCam.h}`}
                  className="w-full h-auto max-h-[34vh] sm:max-h-[42vh] lg:max-h-[64vh] overflow-hidden select-none"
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
                        stroke={isSelected ? '#16130E' : 'rgba(14,14,13,0.3)'}
                        strokeWidth={isSelected ? 1.05 : 0.65}
                        strokeLinejoin="round"
                        className="cursor-pointer transition-[fill-opacity,stroke] duration-200 ease-out motion-reduce:transition-none"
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
                        className="pointer-events-none transition-[stroke-opacity] duration-250 ease-out motion-reduce:transition-none"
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
                          className="font-mono transition-colors duration-200 motion-reduce:transition-none"
                          fontSize={isAct ? 10.5 : 8.5}
                          fontWeight={isAct ? 800 : 600}
                          letterSpacing="0.09em"
                          fill={isAct ? '#FAF6EE' : 'rgba(14,14,13,0.52)'}
                        >
                          {pl.label}
                        </text>
                        {isAct && reg && (
                          <text
                            x={pl.x}
                            y={pl.y + 12}
                            textAnchor="middle"
                            className="font-mono"
                            fontSize={8.5}
                            fontWeight={600}
                            fill="rgba(250,248,243,0.92)"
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
                        fontSize={activeRegion.name === 'Western Area' ? 10 : 8.5}
                        fontWeight={800}
                        letterSpacing="0.08em"
                        fill={activeRegion.name === 'Western Area' ? EMERALD : 'rgba(14,14,13,0.52)'}
                      >
                        WESTERN AREA
                      </text>
                      <text
                        x={6}
                        y={304}
                        className="font-mono"
                        fontSize={8.5}
                        fill="rgba(14,14,13,0.58)"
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
                              stroke="#FAF6EE"
                              strokeOpacity={0.92}
                              strokeWidth={1.4}
                            />
                          </>
                        )}
                        <circle
                          cx={city.x}
                          cy={city.y}
                          r={isAct ? 3.8 : 2.6}
                          fill={isAct ? '#FAF6EE' : '#16130E'}
                          stroke={isAct ? '#16130E' : '#FAF6EE'}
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
                            fill={isAct ? '#FAF6EE' : 'rgba(14,14,13,0.58)'}
                          >
                            {city.name}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-2 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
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

      {/* 3. Human-Scale Sample Ratios ("Out of every 10 people interviewed..." — Figure 2) */}
      <div
        ref={ratiosRef}
        className="mt-6 md:mt-8 pt-2"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Inside the 700+ sample
            </div>
            <h3 className="mt-2 font-normal tracking-[-0.02em] leading-[1.12] text-2xl md:text-3xl text-foreground">
              Out of every 10 people interviewed…
            </h3>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Online &amp; offline districts · All 5 regions
          </span>
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {humanRatios.map((item, rowIdx) => {
            const col = item.tone === 'terracotta' ? SIGNAL : EMERALD;
            return (
              <div key={item.id} className="pt-1">
                <div
                  className="font-mono num text-[11px] font-normal uppercase tracking-[0.12em]"
                  style={{ color: col }}
                >
                  {item.stat}
                </div>
                <div className="mt-1.5 text-[16px] font-normal tracking-[-0.01em] leading-snug text-foreground">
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
                          transform: ratiosInView ? 'scale(1)' : 'scale(0.85)',
                          opacity: ratiosInView ? 1 : 0.45,
                          transition: reduced
                            ? 'none'
                            : `transform 300ms ${EASE} ${delay}ms, opacity 240ms ease ${delay}ms`,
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
    </div>
  );
}
