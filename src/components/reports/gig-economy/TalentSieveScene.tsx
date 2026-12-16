'use client';

/**
 * Section 01 Signature Visual — Live Particle Sieve (National Talent Filtration).
 *
 * A pinned scroll scene directly on Problem Bank's warm #F4EDE0 paper (zero card box).
 * Particles enter across a 74.5%-wide demographic inflow and stream downward through
 * three physical barrier gates whose centered apertures match exact published figures:
 *   - Inflow: 74.5% Youth < 35 (IOM 2023)
 *   - Gate 1: 66.7% Mobile Subscriptions (NatCA 2023 · 5.86M)
 *   - Gate 2: 26.4% Internet Access (NatCA 2023 · 2.32M) — flanked by dashed 43% Africa median posts
 *   - Gate 3:  9.0% Active Social Media (DataReportal Jan 2023 · 779.8K)
 *
 * Physically honest filtration:
 * - Surviving particles steer organically through each centered aperture.
 * - Blocked particles strike the solid barrier wings and deflect outward in exact
 *   published proportions (89.5% pass Gate 1, 35.4% pass Gate 2, 12.1% pass Gate 3).
 *
 * Guardrails (design-effects):
 * - DPR capped at 2.
 * - Pauses RAF completely when scrolled offscreen or tab is hidden.
 * - Honors prefers-reduced-motion with a crisp static architectural snapshot.
 * - Full keyboard/screen-reader parity (button tablist + canvas click + sr-only data list).
 */

import { useEffect, useRef, useState } from 'react';
import type { CapacityStep } from '@/data/reports/gig-economy-feasibility';
import { useAnchoredScrollIndex } from './useAnchoredScrollIndex';

const EMERALD = '#156144';
const SIGNAL = '#8E2F22';

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

interface GateSpec {
  stepIdx: number;
  y: number;
  openFrac: number; // Exact fraction of 100% population width
  label: string;
  compactLabel: string;
  pctLabel: string;
  dropLabel: string;
  compactDrop: string;
  color: string;
  medianFrac?: number;
}

const GATES: readonly GateSpec[] = [
  {
    stepIdx: 1,
    y: 0.30,
    openFrac: 0.667,
    label: 'GATE 01 · MOBILE REACH',
    compactLabel: '01 · MOBILE',
    pctLabel: '66.7%',
    dropLabel: '−7.8 pts',
    compactDrop: '−7.8',
    color: EMERALD,
  },
  {
    stepIdx: 2,
    y: 0.57,
    openFrac: 0.264,
    label: 'GATE 02 · INTERNET ACCESS',
    compactLabel: '02 · INTERNET',
    pctLabel: '26.4%',
    dropLabel: '−40.3 pts cliff',
    compactDrop: '−40.3',
    color: SIGNAL,
    medianFrac: 0.43,
  },
  {
    stepIdx: 3,
    y: 0.83,
    openFrac: 0.09,
    label: 'GATE 03 · ACTIVE DIGITAL',
    compactLabel: '03 · ACTIVE DIGITAL',
    pctLabel: '9.0%',
    dropLabel: '−17.4 pts',
    compactDrop: '−17.4',
    color: SIGNAL,
  },
];

// Normalized horizontal geometry (fraction of canvas width)
const FUNNEL_SPAN = 0.88; // 100% population spans 88% of canvas width, centered
const INFLOW_FRAC = 0.745;

// Exact survival ratios relative to the 74.5% youth cohort entering at the top
const PASS_MOBILE_PROB = 66.7 / 74.5; // 0.8953
const PASS_INTERNET_PROB = 26.4 / 74.5; // 0.3544
const PASS_SOCIAL_PROB = 9.0 / 74.5; // 0.1208

interface Particle {
  x: number; // 0..1 normalized canvas width
  y: number; // 0..1 normalized canvas height
  vx: number;
  vy: number;
  /** 0 = blocked at Mobile, 1 = blocked at Internet, 2 = blocked at Social, 3 = survives all */
  tier: 0 | 1 | 2 | 3;
  /** Pre-chosen slot inside each gate opening (or barrier wing for blocking gate) */
  slotTargets: [number, number, number];
  deflected: boolean;
  deflectedAtGate: number;
  alpha: number;
  size: number;
  wobblePhase: number;
}

function apertureHalf(openFrac: number) {
  return (openFrac * FUNNEL_SPAN) / 2;
}

function pickInsideAperture(openFrac: number) {
  const half = apertureHalf(openFrac) * 0.88;
  return 0.5 + (Math.random() * 2 - 1) * half;
}

function pickOnBarrierWing(openFrac: number, prevFrac: number) {
  const innerHalf = apertureHalf(openFrac) + 0.014;
  const outerHalf = Math.max(innerHalf + 0.03, apertureHalf(prevFrac) * 0.96);
  const side = Math.random() < 0.5 ? -1 : 1;
  const offset = innerHalf + Math.random() * (outerHalf - innerHalf);
  return clamp(0.5 + side * offset, 0.06, 0.94);
}

function createParticle(seedRandomY: boolean): Particle {
  const r = Math.random();
  let tier: 0 | 1 | 2 | 3;
  if (r < PASS_SOCIAL_PROB) tier = 3;
  else if (r < PASS_INTERNET_PROB) tier = 2;
  else if (r < PASS_MOBILE_PROB) tier = 1;
  else tier = 0;

  // Choose realistic horizontal targets per gate so survivors thread openings
  // and blocked particles physically collide with the barrier wings.
  const t0 =
    tier > 0
      ? pickInsideAperture(GATES[0].openFrac)
      : pickOnBarrierWing(GATES[0].openFrac, INFLOW_FRAC);
  const t1 =
    tier > 1
      ? pickInsideAperture(GATES[1].openFrac)
      : pickOnBarrierWing(GATES[1].openFrac, GATES[0].openFrac);
  const t2 =
    tier > 2
      ? pickInsideAperture(GATES[2].openFrac)
      : pickOnBarrierWing(GATES[2].openFrac, GATES[1].openFrac);

  const startX = pickInsideAperture(INFLOW_FRAC);

  let y = 0.055 - Math.random() * 0.14;
  let x = startX;

  if (seedRandomY) {
    // Seed particles cleanly across their valid vertical lifetime so first paint looks rich
    const maxY = tier === 3 ? 0.98 : GATES[tier].y - 0.015;
    y = 0.06 + Math.random() * Math.max(0.08, maxY - 0.06);
    if (y > GATES[1].y) x = t2;
    else if (y > GATES[0].y) x = t1;
    else x = t0;
  }

  return {
    x,
    y,
    vx: 0,
    vy: 0.0021 + Math.random() * 0.0012,
    tier,
    slotTargets: [t0, t1, t2],
    deflected: false,
    deflectedAtGate: -1,
    alpha: 1,
    size: tier === 3 ? 3.2 : 2.45,
    wobblePhase: Math.random() * Math.PI * 2,
  };
}

export function TalentSieveScene({
  steps,
}: {
  steps: readonly CapacityStep[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [reduced, setReduced] = useState(false);
  const [activeIdx, selectIndex] = useAnchoredScrollIndex({
    trackRef,
    count: steps.length,
    reduced,
  });

  const stateRef = useRef({
    activeIdx: 0,
    inView: true,
    particles: [] as Particle[],
    frame: 0,
  });

  useEffect(() => {
    stateRef.current.activeIdx = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    if (typeof matchMedia === 'undefined') return;
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
    };
  }, []);

  // 60fps Canvas Live Particle Sieve loop (pauses when offscreen or tab hidden)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = window.innerWidth < 768 ? 115 : 185;
    stateRef.current.particles = Array.from({ length: count }, () =>
      createParticle(true),
    );

    let raf = 0;
    let hidden = document.hidden;

    const drawFrame = (advancePhysics: boolean) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;

      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const st = stateRef.current;
      const active = st.activeIdx;
      st.frame += 1;

      const funnelLeft = ((1 - FUNNEL_SPAN) / 2) * w;
      const funnelRight = (1 - (1 - FUNNEL_SPAN) / 2) * w;
      const funnelW = funnelRight - funnelLeft;
      const isCompact = w < 480;
      const textLeft = isCompact ? 2 : funnelLeft + 4;
      const textRight = isCompact ? w - 2 : funnelRight - 4;
      const labelFontPx = isCompact ? 10 : 9.5;

      // 1. Subtle 100% population architectural boundary rails
      ctx.save();
      ctx.strokeStyle = 'rgba(14, 14, 13, 0.11)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(funnelLeft, 24);
      ctx.lineTo(funnelLeft, h - 18);
      ctx.moveTo(funnelRight, 24);
      ctx.lineTo(funnelRight, h - 18);
      ctx.stroke();
      ctx.restore();

      // 2. Subtle active-zone highlight wash + left accent rail so scrolling visibly spotlights each tier
      const zoneBounds: [number, number][] = [
        [0.05, GATES[0].y],
        [GATES[0].y, GATES[1].y],
        [GATES[1].y, GATES[2].y],
        [GATES[2].y, 0.97],
      ];
      const [zTop, zBot] = zoneBounds[active] ?? zoneBounds[0];
      ctx.fillStyle =
        active >= 2 ? 'rgba(142, 47, 34, 0.065)' : 'rgba(21, 97, 68, 0.065)';
      ctx.fillRect(funnelLeft, zTop * h, funnelW, (zBot - zTop) * h);
      ctx.fillStyle = active >= 2 ? SIGNAL : EMERALD;
      ctx.fillRect(funnelLeft, zTop * h, 2.5, (zBot - zTop) * h);

      // 3. Top inflow bracket (74.5% Youth Supply)
      const inflowHalfPx = apertureHalf(INFLOW_FRAC) * w;
      const inflowL = w / 2 - inflowHalfPx;
      const inflowR = w / 2 + inflowHalfPx;
      const inflowY = isCompact ? 0.075 * h : 0.055 * h;
      const isYouthActive = active === 0;

      ctx.strokeStyle = isYouthActive ? EMERALD : 'rgba(21, 97, 68, 0.45)';
      ctx.lineWidth = isYouthActive ? 2 : 1.25;
      ctx.beginPath();
      ctx.moveTo(inflowL, inflowY + 7);
      ctx.lineTo(inflowL, inflowY);
      ctx.lineTo(inflowR, inflowY);
      ctx.lineTo(inflowR, inflowY + 7);
      ctx.stroke();

      ctx.fillStyle = isYouthActive ? EMERALD : 'rgba(14, 14, 13, 0.56)';
      ctx.font = `600 ${labelFontPx}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'left';
      ctx.fillText(isCompact ? 'YOUTH < 35' : 'INFLOW · YOUTH < 35', inflowL, inflowY - 7);
      ctx.textAlign = 'right';
      ctx.fillText('74.5%', inflowR, inflowY - 7);

      // 4. Draw the three physical sieve gates
      GATES.forEach((gate, gi) => {
        const gy = gate.y * h;
        const halfGap = apertureHalf(gate.openFrac) * w;
        const gapL = w / 2 - halfGap;
        const gapR = w / 2 + halfGap;
        const isHighlighted = active === gate.stepIdx;

        // If Gate 2 (Internet), draw the 43% Africa Median shortfall reference posts
        if (gate.medianFrac) {
          const medHalf = apertureHalf(gate.medianFrac) * w;
          const medL = w / 2 - medHalf;
          const medR = w / 2 + medHalf;

          // Subtle hatched shortfall band between 26.4% actual opening and 43% Africa median
          ctx.fillStyle = isHighlighted
            ? 'rgba(142, 47, 34, 0.14)'
            : 'rgba(142, 47, 34, 0.06)';
          ctx.fillRect(medL, gy - 5, gapL - medL, 10);
          ctx.fillRect(gapR, gy - 5, medR - gapR, 10);

          ctx.save();
          ctx.strokeStyle = isHighlighted
            ? 'rgba(14, 14, 13, 0.72)'
            : 'rgba(14, 14, 13, 0.36)';
          ctx.lineWidth = 1.25;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(medL, gy - 12);
          ctx.lineTo(medL, gy + 12);
          ctx.moveTo(medR, gy - 12);
          ctx.lineTo(medR, gy + 12);
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = isHighlighted
            ? 'rgba(14, 14, 13, 0.78)'
            : 'rgba(14, 14, 13, 0.48)';
          ctx.font = `500 ${isCompact ? 9 : 8.5}px "JetBrains Mono", ui-monospace, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(
            isCompact ? '43% AFRICA MEDIAN' : '43% AFRICA MEDIAN SPAN',
            w / 2,
            gy + (isCompact ? 20 : 24),
          );
        }

        // Solid barrier wings left & right of aperture
        ctx.strokeStyle = isHighlighted
          ? 'rgba(14, 14, 13, 0.78)'
          : 'rgba(14, 14, 13, 0.3)';
        ctx.lineWidth = isHighlighted ? 2.4 : 1.6;
        ctx.beginPath();
        ctx.moveTo(funnelLeft, gy);
        ctx.lineTo(gapL, gy);
        ctx.moveTo(gapR, gy);
        ctx.lineTo(funnelRight, gy);
        ctx.stroke();

        // Crisp colored aperture posts marking exact opening width
        ctx.fillStyle = gate.color;
        const postH = isHighlighted ? 12 : 9;
        ctx.fillRect(gapL - 2, gy - postH / 2, 3.5, postH);
        ctx.fillRect(gapR - 1.5, gy - postH / 2, 3.5, postH);

        // Gate typography (left: label, right: percentage + drop-off)
        ctx.font = `${isHighlighted ? '700' : '600'} ${labelFontPx}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = isHighlighted ? gate.color : 'rgba(14, 14, 13, 0.56)';
        ctx.textAlign = 'left';
        ctx.fillText(isCompact ? gate.compactLabel : gate.label, textLeft, gy - 9);

        ctx.textAlign = 'right';
        ctx.fillStyle = isHighlighted ? gate.color : 'rgba(14, 14, 13, 0.62)';
        ctx.fillText(
          isCompact
            ? `${gate.pctLabel} (${gate.compactDrop})`
            : `${gate.pctLabel}  ·  ${gate.dropLabel}`,
          textRight,
          gy - 9,
        );

        // Faint flow guide lines connecting previous aperture to current aperture
        if (gi === 0) {
          ctx.strokeStyle = 'rgba(21, 97, 68, 0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(inflowL, inflowY);
          ctx.lineTo(gapL, gy);
          ctx.moveTo(inflowR, inflowY);
          ctx.lineTo(gapR, gy);
          ctx.stroke();
        } else {
          const prev = GATES[gi - 1];
          const prevHalf = apertureHalf(prev.openFrac) * w;
          ctx.strokeStyle =
            gi === 1 ? 'rgba(200, 68, 42, 0.1)' : 'rgba(200, 68, 42, 0.12)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(w / 2 - prevHalf, prev.y * h);
          ctx.lineTo(gapL, gy);
          ctx.moveTo(w / 2 + prevHalf, prev.y * h);
          ctx.lineTo(gapR, gy);
          ctx.stroke();
        }
      });

      // 5. Bottom floor collector line
      const floorY = 0.965 * h;
      ctx.strokeStyle = 'rgba(14, 14, 13, 0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(funnelLeft, floorY);
      ctx.lineTo(funnelRight, floorY);
      ctx.stroke();

      const survivingHalf = apertureHalf(GATES[2].openFrac) * w;
      ctx.fillStyle = SIGNAL;
      ctx.fillRect(w / 2 - survivingHalf, floorY - 2, survivingHalf * 2, 4);

      // 6. Update & render particles
      const particles = st.particles;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (advancePhysics) {
          if (!p.deflected) {
            // Determine next upcoming gate
            let nextGateIdx = 0;
            if (p.y > GATES[1].y) nextGateIdx = 2;
            else if (p.y > GATES[0].y) nextGateIdx = 1;

            const targetX = p.slotTargets[nextGateIdx];
            const drift = Math.sin(st.frame * 0.03 + p.wobblePhase) * 0.00035;
            p.x += (targetX - p.x) * 0.045 + drift;
            p.y += p.vy;

            // Check collision with the particle's blocking gate
            if (p.tier < 3) {
              const blockGate = GATES[p.tier];
              if (p.y >= blockGate.y - 0.009) {
                p.y = blockGate.y - 0.009;
                p.deflected = true;
                p.deflectedAtGate = p.tier;
                const dir = p.x < 0.5 ? -1 : 1;
                p.vx = dir * (0.0028 + Math.random() * 0.0026);
                p.vy = -(0.001 + Math.random() * 0.0014);
              }
            }
          } else {
            // Deflected particle arcs outward & dissolves cleanly
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.00009; // gentle gravity arc after bounce
            p.vx *= 0.985;
            p.alpha -= 0.02;
          }

          if (p.y > 0.97 || p.alpha <= 0.02 || p.x < 0.02 || p.x > 0.98) {
            particles[i] = createParticle(false);
            continue;
          }
        }

        const px = p.x * w;
        const py = p.y * h;
        const pastInternet = p.y > GATES[1].y;
        const pastMobile = p.y > GATES[0].y;

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);

        if (p.deflected) {
          // Deflected particles flash terracotta on the Internet cliff, muted ink elsewhere
          if (p.deflectedAtGate === 1) {
            ctx.fillStyle = `rgba(200, 68, 42, ${(p.alpha * 0.55).toFixed(2)})`;
          } else {
            ctx.fillStyle = `rgba(14, 14, 13, ${(p.alpha * 0.34).toFixed(2)})`;
          }
        } else if (pastInternet) {
          ctx.fillStyle = `rgba(200, 68, 42, ${(p.alpha * 0.94).toFixed(2)})`;
        } else if (pastMobile) {
          ctx.fillStyle = `rgba(21, 97, 68, ${(p.alpha * 0.88).toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(21, 97, 68, ${(p.alpha * 0.78).toFixed(2)})`;
        }
        ctx.fill();
      }
    };

    const loop = () => {
      raf = 0;
      if (!stateRef.current.inView || hidden) return;
      drawFrame(true);
      raf = requestAnimationFrame(loop);
    };

    const syncLoop = () => {
      if (reduced) return;
      if (stateRef.current.inView && !hidden) {
        if (!raf) raf = requestAnimationFrame(loop);
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              stateRef.current.inView = entries.some((e) => e.isIntersecting);
              syncLoop();
            },
            { rootMargin: '140px' },
          )
        : null;
    io?.observe(canvas);

    const onVis = () => {
      hidden = document.hidden;
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVis);

    if (reduced) {
      drawFrame(false);
    } else {
      syncLoop();
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  const handleSelectStep = (idx: number) => {
    selectIndex(idx);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const yFrac = (e.clientY - rect.top) / Math.max(1, rect.height);
    if (yFrac < GATES[0].y - 0.04) handleSelectStep(0);
    else if (yFrac < GATES[1].y - 0.04) handleSelectStep(1);
    else if (yFrac < GATES[2].y - 0.04) handleSelectStep(2);
    else handleSelectStep(3);
  };

  const current = steps[activeIdx] ?? steps[0];
  const isSignal = current.tone === 'terracotta';

  return (
    <div
      ref={trackRef}
      className={reduced ? 'relative py-8' : 'relative h-[220vh] lg:h-[230vh]'}
    >
      <div
        className={
          reduced
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center'
            : 'sticky top-[56px] lg:top-[64px] py-3 lg:py-6 lg:min-h-[calc(100vh-64px)] flex items-center'
        }
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center">
          {/* Narrative spotlight — below fixed-height canvas on mobile so canvas never jumps during scroll */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div key={current.id} className="panel-swap">
              <div className="flex items-baseline justify-between gap-3 lg:block">
                <div
                  className="font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] transition-colors duration-200"
                  style={{ color: isSignal ? SIGNAL : EMERALD }}
                >
                  {current.eyebrow}
                </div>

                <div
                  className="lg:mt-4 num font-black tracking-[-0.045em] leading-[0.88] text-[2.25rem] sm:text-5xl lg:text-[clamp(3.6rem,7.2vw,6.2rem)] transition-colors duration-200 shrink-0"
                  style={{ color: isSignal ? SIGNAL : EMERALD }}
                >
                  {current.display}
                </div>
              </div>

              <h2 className="mt-2 sm:mt-3 lg:mt-6 font-black tracking-[-0.03em] leading-[1.1] lg:leading-[1.06] text-[1.15rem] sm:text-2xl lg:text-[clamp(1.65rem,3vw,2.45rem)] text-foreground">
                {current.headline}
              </h2>

              <p className="mt-2 sm:mt-3 lg:mt-5 font-serif text-[14.5px] sm:text-base lg:text-[20px] leading-[1.48] lg:leading-[1.58] text-foreground/75 max-w-[44ch]">
                {current.body}
              </p>

              <p className="mt-2 sm:mt-3 lg:mt-4 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-muted">
                {current.source}
              </p>
            </div>

            {/* Interactive step switcher */}
            <div
              role="tablist"
              aria-label="National capacity filtration stages"
              className="mt-3.5 sm:mt-5 lg:mt-8 flex flex-wrap items-center gap-1.5 sm:gap-2"
            >
              {steps.map((s, idx) => {
                const active = idx === activeIdx;
                const toneColor = s.tone === 'terracotta' ? SIGNAL : EMERALD;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectStep(idx)}
                    className="cursor-pointer min-h-[34px] sm:min-h-[36px] px-2.5 sm:px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] border transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97]"
                    style={
                      active
                        ? {
                            backgroundColor: toneColor,
                            borderColor: toneColor,
                            color: '#F4EDE0',
                          }
                        : {
                            backgroundColor: 'transparent',
                            borderColor: 'rgba(14,14,13,0.22)',
                            color: 'rgba(22,19,14,0.74)',
                          }
                    }
                  >
                    {s.display}
                  </button>
                );
              })}
            </div>

            {!reduced && (
              <p className="mt-2.5 lg:mt-4 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                Scroll or tap any gate to inspect the drop-off
              </p>
            )}
          </div>

          {/* Chromeless Live Particle Sieve directly on warm paper */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col items-center">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              aria-hidden="true"
              className="w-full h-[255px] sm:h-[360px] md:h-[420px] lg:h-[520px] block cursor-pointer"
            />
            <div className="mt-1.5 sm:mt-3 w-full max-w-[94%] lg:max-w-[88%] flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 font-mono text-[9px] sm:text-[9.5px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-muted">
              <span>Live Talent Sieve · 100% Span</span>
              <span style={{ color: SIGNAL }}>Only 9.0% pass all three gates</span>
            </div>
          </div>
        </div>
      </div>

      {/* Screen-reader semantic equivalent */}
      <ol className="sr-only">
        {steps.map((s) => (
          <li key={s.id}>
            {s.eyebrow}: {s.display}. {s.headline} {s.body} ({s.source})
          </li>
        ))}
      </ol>
    </div>
  );
}
