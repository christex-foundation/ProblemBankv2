'use client';

/**
 * Section 04 — National Connectivity Pipeline (Option 04 Sankey Flow)
 * Decluttered editorial version:
 * - Single quiet control row above the Sankey (2019–2023 year pills + live stat).
 * - Clean, breathing Sankey SVG with zero overlapping labels.
 * - ONE focused plain-English explanation block below that translates what the
 *   numbers actually mean—and swaps cleanly when hovering/tapping any bar.
 */

import { useEffect, useRef, useState } from 'react';
import { useAnchoredScrollIndex } from './useAnchoredScrollIndex';

interface TelecomYear {
  readonly year: number;
  readonly total: number;
  readonly orange: number;
  readonly africell: number;
  readonly qcell: number;
}

interface PenYear {
  readonly year: number;
  readonly market: number;
  readonly orange: number;
  readonly africell: number;
  readonly qcell: number;
}

interface BandwidthEntity {
  readonly label: string;
  readonly gbps: number;
  readonly mbps: number;
  readonly group: 'Operator' | 'Other';
}

interface FixedBreakdown {
  readonly orangeFixed: number;
  readonly orangeWll: number;
  readonly africellFixed: number;
  readonly africellFtth: number;
  readonly sigConFtth: number;
  readonly orangeFtth: number;
  readonly diakemFtth: number;
}

type InspectId =
  | 'orange'
  | 'africell'
  | 'qcell'
  | 'isps'
  | 'mobile'
  | 'fixed'
  | 'ftth';

const EMERALD = '#156144';
const SIGNAL = '#8E2F22';
const AMBER = '#8A4B08';
const SLATE = '#6E6A62';
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const YEAR_CAPTIONS: Record<number, { headline: string; body: string }> = {
  2019: {
    headline: 'In 2019, Africell led mobile internet while only 1.21M people were online.',
    body: 'Africell carried 753K mobile data users, more than twice Orange’s 342K, while challenger Qcell entered with 111K. Voice SIMs stood at 6.72M, so fewer than one in five active SIMs used mobile internet.',
  },
  2020: {
    headline: 'In 2020, voice SIMs peaked at 8.12M as mobile internet climbed to 1.52M (17%).',
    body: 'Mobile internet grew +26% in a single year to reach 17% national penetration. More than four in five Sierra Leoneans remained offline.',
  },
  2021: {
    headline: 'In 2021, voice SIMs dropped 19%, while mobile internet jumped +27% to 1.93M.',
    body: 'Total voice lines fell from 8.12M to 6.58M across operators, while active mobile internet users climbed to 21% penetration as Orange grew from 495K to 779K.',
  },
  2022: {
    headline: 'In 2022, Orange overtook Africell in mobile internet.',
    body: 'Orange reached 847K data subscribers while Africell slipped to 733K. Qcell climbed to 416K, and national mobile internet penetration reached 23%.',
  },
  2023: {
    headline: 'In 2023, 2.27 million mobile internet users shared 69.13 Gbps.',
    body: 'Divide Sierra Leone’s 69.13 Gbps of international bandwidth by 2.27 million active mobile internet users and you get about 30 kbps per person at peak. Because 1,619 premises have fiber nationwide (1,404 mobile users for every fiber line), remote workers pay per gigabyte on mobile networks with no flat-rate home Wi-Fi.',
  },
};

function fmtK(k: number): string {
  return k >= 1000 ? `${(k / 1000).toFixed(2)}M` : `${k}K`;
}

function ribbonPath(
  x1: number,
  y1: number,
  h1: number,
  x2: number,
  y2: number,
  h2: number,
): string {
  const cx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2} L ${x2} ${y2 + h2} C ${cx} ${y2 + h2}, ${cx} ${y1 + h1}, ${x1} ${y1 + h1} Z`;
}

function vRibbonPath(
  x1: number,
  w1: number,
  x2: number,
  w2: number,
  h: number,
): string {
  const cy = h * 0.52;
  return `M ${x1.toFixed(1)} 0 C ${x1.toFixed(1)} ${cy.toFixed(1)}, ${x2.toFixed(1)} ${cy.toFixed(1)}, ${x2.toFixed(1)} ${h} L ${(x2 + w2).toFixed(1)} ${h} C ${(x2 + w2).toFixed(1)} ${cy.toFixed(1)}, ${(x1 + w1).toFixed(1)} ${cy.toFixed(1)}, ${(x1 + w1).toFixed(1)} 0 Z`;
}

export function ConnectivityPipelineScene({
  mobileTelephonyK,
  mobileInternetK,
  penetrationPct,
  bandwidth2023,
  fixed2023,
}: {
  mobileTelephonyK: readonly TelecomYear[];
  mobileInternetK: readonly TelecomYear[];
  penetrationPct: readonly PenYear[];
  bandwidth2023: readonly BandwidthEntity[];
  fixed2023: FixedBreakdown;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState<InspectId | null>(null);
  const [hovered, setHovered] = useState<InspectId | null>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const focused = pinned ?? hovered;
  const clearFocus = () => {
    setPinned(null);
    setHovered(null);
  };
  const interactProps = (id: InspectId) => ({
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === 'mouse') setHovered(id);
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType === 'mouse') {
        setHovered((cur) => (cur === id ? null : cur));
      }
    },
    onClick: () => setPinned((prev) => (prev === id ? null : id)),
  });
  const ribbonStyle = {
    transition: reduced ? 'none' : `fill-opacity 240ms ${EASE}`,
  };
  const barStyle = {
    transition: reduced ? 'none' : `opacity 200ms ${EASE}`,
  };
  const [yearIdx, selectYear] = useAnchoredScrollIndex({
    trackRef,
    count: mobileInternetK.length,
    reduced,
    initialIndex: mobileInternetK.length - 1,
  });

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
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [inView]);

  const activeNet = mobileInternetK[yearIdx] ?? mobileInternetK[mobileInternetK.length - 1];
  const activeVoice = mobileTelephonyK[yearIdx] ?? mobileTelephonyK[mobileTelephonyK.length - 1];
  const activePen = penetrationPct.find((p) => p.year === activeNet.year);

  const totalBwGbps = bandwidth2023.reduce((s, d) => s + d.gbps, 0);
  const ispTotalGbps = bandwidth2023
    .filter((d) => d.group === 'Other')
    .reduce((s, d) => s + d.gbps, 0);

  const totalFixedLines = fixed2023.orangeFixed + fixed2023.africellFixed;
  const totalFtthLines =
    fixed2023.africellFtth +
    fixed2023.sigConFtth +
    fixed2023.orangeFtth +
    fixed2023.diakemFtth;

  const net2019 = mobileInternetK[0]?.total ?? 1205;
  const netGrowthPct = Math.round(((activeNet.total - net2019) / net2019) * 100);

  // SVG Layout geometry
  const W = 960;
  const H = 360;
  const topY = 48;
  const availH = 274;
  const gap = 10;
  const xL = 162;
  const wBar = 16;
  const xM = 506;
  const xR = 768;

  const leftInputs = [
    { id: 'orange' as const, label: 'Orange SL', val: 23.0, sub: '23.0 Gbps · 33%', color: EMERALD },
    { id: 'africell' as const, label: 'Africell SL', val: 17.5, sub: '17.5 Gbps · 25%', color: SIGNAL },
    { id: 'qcell' as const, label: 'Qcell SL', val: 9.0, sub: '9.0 Gbps · 13%', color: AMBER },
    { id: 'isps' as const, label: 'GoSL & 5 ISPs', val: ispTotalGbps, sub: '19.6 Gbps · 28%', color: SLATE },
  ];

  let curY = topY;
  const leftNodes = leftInputs.map((d) => {
    const h = (d.val / totalBwGbps) * (availH - gap * 3);
    const node = { ...d, y: curY, h };
    curY += h + gap;
    return node;
  });

  const peakNet = mobileInternetK[mobileInternetK.length - 1]?.total ?? 2273;
  const midScaleH = (activeNet.total / peakNet) * (availH - 36);
  let mY = topY + (availH - midScaleH) / 2;
  const midInputs = [
    { id: 'orange' as const, label: 'Orange', val: activeNet.orange, color: EMERALD },
    { id: 'africell' as const, label: 'Africell', val: activeNet.africell, color: SIGNAL },
    { id: 'qcell' as const, label: 'Qcell', val: activeNet.qcell, color: AMBER },
  ];
  const midNodes = midInputs.map((d) => {
    const h = Math.max(14, (d.val / activeNet.total) * (midScaleH - 12));
    const node = { ...d, y: mY, h };
    mY += h + 6;
    return node;
  });

  const mobilePctShare =
    ((activeNet.total * 1000) / (activeNet.total * 1000 + totalFixedLines + totalFtthLines)) * 100;
  const rMobile = {
    id: 'mobile' as const,
    y: topY + 4,
    h: 204,
    label: 'Mobile Internet',
    stat: `${fmtK(activeNet.total)} · ${mobilePctShare.toFixed(1)}%`,
    color: EMERALD,
  };
  const rFixed = {
    id: 'fixed' as const,
    y: topY + 226,
    h: 14,
    label: 'Fixed / WLL (2023)',
    stat: `${totalFixedLines.toLocaleString('en-US')} · 1.0%`,
    color: AMBER,
  };
  const rFtth = {
    id: 'ftth' as const,
    y: topY + 268,
    h: 4,
    label: 'Fiber FTTH (2023)',
    stat: `${totalFtthLines.toLocaleString('en-US')} · 0.07%`,
    color: SIGNAL,
  };

  // Single focused caption that explains what the active view or hovered/tapped bar means
  const getCaption = () => {
    if (focused === 'orange') {
      return {
        eyebrow: `Orange SL · ${activeNet.year}`,
        tone: EMERALD,
        headline: `Tripled its data users (+202% from 2019–2023) and carries one-third of Sierra Leone’s bandwidth.`,
        body: `Serves ${fmtK(activeNet.orange)} mobile internet users out of ${fmtK(activeVoice.orange)} voice SIMs on 23.0 Gbps international capacity, plus 20,628 fixed lines (20,367 WLL) and 110 FTTH fiber lines.`,
      };
    }
    if (focused === 'africell') {
      return {
        eyebrow: `Africell SL · ${activeNet.year}`,
        tone: SIGNAL,
        headline: `Still holds two-thirds of Sierra Leone’s fiber lines (1,100 FTTH), while mobile internet dipped 1%.`,
        body: `Serves ${fmtK(activeNet.africell)} mobile internet users alongside ${fmtK(activeVoice.africell)} voice SIMs on 17.5 Gbps bandwidth. Voice lines fell 43% between 2019 and 2023 while mobile data slipped from its 831K peak in 2021.`,
      };
    }
    if (focused === 'qcell') {
      return {
        eyebrow: `Qcell SL · ${activeNet.year}`,
        tone: AMBER,
        headline: `Grew 347% since 2019, and 100% of its SIMs are active on mobile internet.`,
        body: `All ${fmtK(activeNet.qcell)} Qcell lines in ${activeNet.year} are data-active on 9.0 Gbps of capacity. Between 2019 and 2023, Qcell expanded from 111K to 496K accounts.`,
      };
    }
    if (focused === 'isps') {
      return {
        eyebrow: 'Government & 5 ISPs · 19.63 Gbps (28.4%)',
        tone: SLATE,
        headline: 'Six non-mobile holders share 19.63 Gbps outside the three cellular networks.',
        body: '2023 breakdown: GoSL 4.91 Gbps · K3 Telecom 4.20 Gbps · Other ISP 4.12 Gbps · MOHCOM 2.60 Gbps · Afcom 2.00 Gbps · Limeline 1.81 Gbps.',
      };
    }
    if (focused === 'mobile') {
      return {
        eyebrow: `Mobile Internet · ${activeNet.year}`,
        tone: EMERALD,
        headline: '99% of Sierra Leone’s internet runs over metered cellular towers.',
        body: `Mobile internet grew +89% from 2019 (1.21M) to 2023 (2.27M), and penetration rose from 17% in 2020 to 25% in 2023. With scarce home fiber, per-GB mobile bundle costs take a direct cut from gig workers’ earnings.`,
      };
    }
    if (focused === 'fixed') {
      return {
        eyebrow: 'Fixed & Wireless Local Loop · 2023',
        tone: AMBER,
        headline: 'Only 22,606 fixed and WLL connections exist nationwide.',
        body: 'Orange operates 20,628 fixed lines (20,367 via wireless local loop) and Africell operates 1,978. Together they cover 1% of internet connections nationwide.',
      };
    }
    if (focused === 'ftth') {
      return {
        eyebrow: 'Fiber-to-the-Home (FTTH) · 2023',
        tone: SIGNAL,
        headline: 'Only 1,619 premises nationwide have fiber: 1,404 mobile users for every fiber line.',
        body: 'All four providers combined: Africell 1,100 · SigCon 375 · Orange 110 · Diakem 34. This scarcity is why MoCTI prioritizes shared bring-your-own-device (BYOD) Gig Campuses rather than waiting for residential fiber.',
      };
    }
    const yCap = YEAR_CAPTIONS[activeNet.year] ?? YEAR_CAPTIONS[2023];
    return {
      eyebrow: `${activeNet.year} · Pipeline Summary`,
      tone: EMERALD,
      headline: yCap.headline,
      body: yCap.body,
    };
  };

  const caption = getCaption();
  const isDimmed = (id: InspectId) => focused !== null && focused !== id;

  // Mobile vertical 3-tier pipeline geometry (viewBox width 360 aligns 1:1 with percentage bars)
  const MW = 360;
  let m1Cursor = 0;
  const mobileStage1 = leftInputs.map((d) => {
    const pct = (d.val / totalBwGbps) * 100;
    const w = (d.val / totalBwGbps) * MW;
    const item = { ...d, pct, x: m1Cursor, w };
    m1Cursor += w;
    return item;
  });

  const stage2TotalPct = (activeNet.total / peakNet) * 100;
  const stage2TotalW = (activeNet.total / peakNet) * MW;
  let m2Cursor = (MW - stage2TotalW) / 2;
  const mobileStage2 = midInputs.map((d) => {
    const sharePct = (d.val / activeNet.total) * 100;
    const w = (d.val / activeNet.total) * stage2TotalW;
    const item = { ...d, sharePct, x: m2Cursor, w };
    m2Cursor += w;
    return item;
  });

  const mobileStage3MobileW = MW * 0.955;

  return (
    <div ref={wrapRef}>
      <div
        ref={trackRef}
        className={reduced ? 'relative' : 'relative h-[210vh] md:h-[175vh]'}
      >
        <div
          className={
            reduced
              ? 'relative py-2'
              : 'sticky top-[56px] sm:top-[64px] py-2 md:py-1'
          }
        >
          {/* Single quiet top bar: Year pills left, concise live stat right */}
          <div className="py-1.5 sm:py-2.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2 sm:gap-4">
            <div
              className="grid grid-cols-5 sm:flex items-center gap-1"
              role="tablist"
              aria-label="Select NatCA year"
            >
              {mobileInternetK.map((item, idx) => {
                const sel = idx === yearIdx;
                return (
                  <button
                    key={item.year}
                    type="button"
                    role="tab"
                    aria-selected={sel}
                    onClick={() => {
                      selectYear(idx);
                      clearFocus();
                    }}
                    className={`px-2 sm:px-3 py-1.5 min-h-[34px] sm:min-h-[28px] font-mono text-[11px] tabular-nums transition-soft active:scale-[0.97] cursor-pointer text-center ${
                      sel
                        ? 'bg-accent text-background font-semibold'
                        : 'text-muted hover:text-foreground bg-foreground/[0.03] sm:bg-transparent hover:bg-foreground/[0.05]'
                    }`}
                  >
                    {item.year}
                  </button>
                );
              })}
            </div>

            <div className="font-mono text-[11px] tabular-nums text-foreground/70 flex flex-wrap items-center gap-x-2.5 sm:gap-x-4 gap-y-0.5">
              <span>
                <strong className="text-accent font-bold">{fmtK(activeNet.total)}</strong> mobile internet
                {netGrowthPct > 0 ? ` (+${netGrowthPct}%)` : ''}
              </span>
              <span aria-hidden="true" className="text-foreground/30">·</span>
              <span>
                Voice: <strong className="text-foreground">{fmtK(activeVoice.total)}</strong>
              </span>
              {activePen && (
                <>
                  <span aria-hidden="true" className="text-foreground/30">·</span>
                  <span>{activePen.market}% pen.</span>
                </>
              )}
            </div>
          </div>

          {/* Mobile-native Vertical 3-Stage Flow Pipeline (1:1 crisp typography on phones) */}
          <div className="md:hidden pt-2 pb-1 select-none">
            {/* Stage 1: International Pipe */}
            <div>
              <div className="flex items-baseline justify-between gap-2 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-foreground/55">
                <span>1 · Int’l Pipe (2023)</span>
                <span className="tabular-nums text-foreground/75">69.13 Gbps</span>
              </div>

              <div className="mt-1.5 flex w-full h-3.5 gap-[2px] overflow-hidden">
                {mobileStage1.map((d) => (
                  <button
                    key={`m1-bar-${d.id}`}
                    type="button"
                    aria-label={`${d.label}: ${d.sub}`}
                    onClick={() => setPinned((prev) => (prev === d.id ? null : d.id))}
                    className="h-full cursor-pointer transition-opacity duration-200"
                    style={{
                      width: `${d.pct}%`,
                      backgroundColor: d.color,
                      opacity: isDimmed(d.id) ? 0.25 : 1,
                    }}
                  />
                ))}
              </div>

              <div className="mt-1.5 grid grid-cols-4 gap-1">
                {mobileStage1.map((d) => {
                  const active = focused === d.id;
                  return (
                    <button
                      key={`m1-lbl-${d.id}`}
                      type="button"
                      onClick={() => setPinned((prev) => (prev === d.id ? null : d.id))}
                      className={`text-left py-0.5 px-1 transition-soft cursor-pointer ${
                        active ? 'bg-foreground/[0.06]' : ''
                      }`}
                      style={{ opacity: isDimmed(d.id) ? 0.4 : 1 }}
                    >
                      <span className="flex items-center gap-1 font-mono text-[9.5px] font-bold text-foreground truncate">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0"
                          style={{ backgroundColor: d.color }}
                        />
                        {d.id === 'isps' ? 'ISPs' : d.label.replace(' SL', '')}
                      </span>
                      <span className="block font-mono text-[9.5px] tabular-nums text-muted">
                        {d.val.toFixed(1)}G
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vertical Flow Ribbons: Stage 1 → Stage 2 */}
            <svg
              viewBox={`0 0 ${MW} 32`}
              preserveAspectRatio="none"
              className="w-full h-7 block my-0.5"
              aria-hidden="true"
            >
              {mobileStage1.slice(0, 3).map((s1, idx) => {
                const s2 = mobileStage2[idx];
                const activeFlow = focused === null || focused === s1.id || focused === 'mobile';
                return (
                  <path
                    key={`mv12-${s1.id}`}
                    d={vRibbonPath(s1.x, s1.w, s2.x, s2.w, 32)}
                    fill={s1.color}
                    fillOpacity={inView ? (activeFlow ? 0.26 : 0.05) : 0}
                    style={ribbonStyle}
                  />
                );
              })}
            </svg>

            {/* Stage 2: Operator Data Base (scales dynamically across 2019–2023) */}
            <div>
              <div className="flex items-baseline justify-between gap-2 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em]">
                <span className="text-accent">2 · Operator Data Base ({activeNet.year})</span>
                <span className="tabular-nums text-accent">{fmtK(activeNet.total)}</span>
              </div>

              <div className="mt-1.5 w-full bg-foreground/[0.05] h-4 flex items-center justify-center">
                <div
                  className="h-full flex gap-[2px]"
                  style={{
                    width: `${stage2TotalPct}%`,
                  }}
                >
                  {mobileStage2.map((d) => {
                    const dim = focused !== null && focused !== d.id && focused !== 'mobile';
                    return (
                      <button
                        key={`m2-bar-${d.id}`}
                        type="button"
                        aria-label={`${d.label}: ${fmtK(d.val)} mobile internet users in ${activeNet.year}`}
                        onClick={() => setPinned((prev) => (prev === d.id ? null : d.id))}
                        className="h-full cursor-pointer transition-opacity duration-200"
                        style={{
                          width: `${d.sharePct}%`,
                          backgroundColor: d.color,
                          opacity: dim ? 0.25 : 1,
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {mobileStage2.map((d) => {
                  const active = focused === d.id;
                  const dim = focused !== null && focused !== d.id && focused !== 'mobile';
                  return (
                    <button
                      key={`m2-lbl-${d.id}`}
                      type="button"
                      onClick={() => setPinned((prev) => (prev === d.id ? null : d.id))}
                      className={`text-left py-1 px-1.5 border transition-soft cursor-pointer ${
                        active
                          ? 'border-foreground/45 bg-foreground/[0.05]'
                          : 'border-foreground/10'
                      }`}
                      style={{ opacity: dim ? 0.4 : 1 }}
                    >
                      <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0"
                          style={{ backgroundColor: d.color }}
                        />
                        {d.label}
                      </span>
                      <span className="block font-mono text-[13px] font-bold tabular-nums text-foreground leading-tight mt-0.5">
                        {fmtK(d.val)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vertical Flow Ribbons: Stage 2 → Stage 3 */}
            <svg
              viewBox={`0 0 ${MW} 26`}
              preserveAspectRatio="none"
              className="w-full h-6 block my-0.5"
              aria-hidden="true"
            >
              {(() => {
                let offset = 0;
                return mobileStage2.map((s2) => {
                  const targetW = (s2.val / activeNet.total) * mobileStage3MobileW;
                  const d = vRibbonPath(s2.x, s2.w, offset, targetW, 26);
                  offset += targetW;
                  const activeFlow = focused === null || focused === s2.id || focused === 'mobile';
                  return (
                    <path
                      key={`mv23-${s2.id}`}
                      d={d}
                      fill={s2.color}
                      fillOpacity={inView ? (activeFlow ? 0.26 : 0.05) : 0}
                      style={ribbonStyle}
                    />
                  );
                });
              })()}
            </svg>

            {/* Stage 3: How It Reaches People */}
            <div>
              <div className="flex items-baseline justify-between gap-2 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-foreground/55">
                <span>3 · How It Reaches People</span>
                <span className="text-[#8E2F22] tabular-nums">99% cellular</span>
              </div>

              <div className="mt-1.5 flex w-full h-3.5 gap-[2px] overflow-hidden">
                <button
                  type="button"
                  aria-label={`Mobile Internet: ${rMobile.stat}`}
                  onClick={() => setPinned((prev) => (prev === 'mobile' ? null : 'mobile'))}
                  className="h-full cursor-pointer transition-opacity duration-200"
                  style={{
                    width: '95.5%',
                    backgroundColor: EMERALD,
                    opacity: isDimmed('mobile') ? 0.25 : 1,
                  }}
                />
                <button
                  type="button"
                  aria-label={`Fixed and WLL: ${rFixed.stat}`}
                  onClick={() => setPinned((prev) => (prev === 'fixed' ? null : 'fixed'))}
                  className="h-full cursor-pointer transition-opacity duration-200"
                  style={{
                    width: '3.2%',
                    backgroundColor: AMBER,
                    opacity: isDimmed('fixed') ? 0.25 : 1,
                  }}
                />
                <button
                  type="button"
                  aria-label={`Fiber FTTH: ${rFtth.stat}`}
                  onClick={() => setPinned((prev) => (prev === 'ftth' ? null : 'ftth'))}
                  className="h-full cursor-pointer transition-opacity duration-200"
                  style={{
                    width: '1.3%',
                    backgroundColor: SIGNAL,
                    opacity: isDimmed('ftth') ? 0.25 : 1,
                  }}
                />
              </div>

              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {[
                  { id: 'mobile' as const, name: 'Mobile', count: fmtK(activeNet.total), pct: `${mobilePctShare.toFixed(1)}%`, color: EMERALD },
                  { id: 'fixed' as const, name: 'Fixed / WLL', count: '22,606', pct: '1.0%', color: AMBER },
                  { id: 'ftth' as const, name: 'Fiber FTTH', count: '1,619', pct: '0.07%', color: SIGNAL },
                ].map((tier) => {
                  const active = focused === tier.id;
                  return (
                    <button
                      key={`m3-${tier.id}`}
                      type="button"
                      onClick={() => setPinned((prev) => (prev === tier.id ? null : tier.id))}
                      className={`text-left py-1 px-1.5 border transition-soft cursor-pointer ${
                        active
                          ? 'border-foreground/45 bg-foreground/[0.05]'
                          : tier.id === 'ftth'
                            ? 'border-[#8E2F22]/35 bg-[#8E2F22]/[0.05]'
                            : 'border-foreground/10'
                      }`}
                      style={{ opacity: isDimmed(tier.id) ? 0.4 : 1 }}
                    >
                      <span
                        className="block font-mono text-[9px] font-bold uppercase tracking-[0.06em] truncate"
                        style={{ color: tier.id === 'ftth' ? SIGNAL : undefined }}
                      >
                        {tier.name}
                      </span>
                      <span
                        className="block font-mono text-[12px] font-bold tabular-nums leading-tight mt-0.5"
                        style={{ color: tier.color }}
                      >
                        {tier.count}
                      </span>
                      <span className="block font-mono text-[9.5px] tabular-nums text-muted">
                        {tier.pct}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Desktop Horizontal Sankey Pipeline SVG */}
          <div className="hidden md:block py-3">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto max-h-[34vh] sm:max-h-[42vh] lg:max-h-[360px] block select-none"
              role="img"
              aria-label={`National connectivity pipeline showing 69.13 Gbps international bandwidth flowing into ${fmtK(activeNet.total)} mobile internet subscribers, 22,606 fixed lines, and 1,619 fiber-to-home lines in ${activeNet.year}`}
            >
          {/* Column Headers */}
          <text
            x={10}
            y={20}
            textAnchor="start"
            fontSize="9.5"
            fontWeight="700"
            fill="#16130E"
            fillOpacity={0.48}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            1 · INT’L PIPE (2023 · 69.13 Gbps)
          </text>
          <text
            x={xM + wBar / 2}
            y={20}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill={EMERALD}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            2 · OPERATOR DATA BASE ({activeNet.year})
          </text>
          <text
            x={xR}
            y={20}
            textAnchor="start"
            fontSize="9.5"
            fontWeight="700"
            fill="#16130E"
            fillOpacity={0.48}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            3 · HOW IT REACHES PEOPLE
          </text>

          {/* Flow Ribbons: Left MNOs → Middle */}
          {leftNodes.slice(0, 3).map((ln, idx) => {
            const mn = midNodes[idx];
            const activeFlow = focused === null || focused === ln.id || focused === 'mobile';
            return (
              <path
                key={`lm-${ln.id}`}
                d={ribbonPath(xL + wBar, ln.y, ln.h, xM, mn.y, mn.h)}
                fill={ln.color}
                fillOpacity={inView ? (activeFlow ? 0.24 : 0.05) : 0}
                className="cursor-pointer"
                style={ribbonStyle}
                {...interactProps(ln.id)}
              />
            );
          })}

          {/* Flow Ribbons: GoSL & ISPs → Fixed & FTTH */}
          <path
            d={ribbonPath(xL + wBar, leftNodes[3].y, leftNodes[3].h * 0.72, xR, rFixed.y, rFixed.h)}
            fill={SLATE}
            fillOpacity={
              inView ? (focused === null || focused === 'isps' || focused === 'fixed' ? 0.16 : 0.04) : 0
            }
            className="cursor-pointer"
            style={ribbonStyle}
            {...interactProps('fixed')}
          />
          <path
            d={ribbonPath(
              xL + wBar,
              leftNodes[3].y + leftNodes[3].h * 0.72,
              leftNodes[3].h * 0.28,
              xR,
              rFtth.y,
              rFtth.h,
            )}
            fill={SIGNAL}
            fillOpacity={
              inView ? (focused === null || focused === 'isps' || focused === 'ftth' ? 0.3 : 0.06) : 0
            }
            className="cursor-pointer"
            style={ribbonStyle}
            {...interactProps('ftth')}
          />

          {/* Flow Ribbons: Middle → Mobile Access */}
          {(() => {
            let rOffset = rMobile.y;
            return midNodes.map((mn) => {
              const rh = (mn.val / activeNet.total) * rMobile.h;
              const path = ribbonPath(xM + wBar, mn.y, mn.h, xR, rOffset, rh);
              rOffset += rh;
              const activeFlow = focused === null || focused === mn.id || focused === 'mobile';
              return (
                <path
                  key={`mr-${mn.id}`}
                  d={path}
                  fill={mn.color}
                  fillOpacity={inView ? (activeFlow ? 0.24 : 0.05) : 0}
                  className="cursor-pointer"
                  style={ribbonStyle}
                  {...interactProps(mn.id)}
                />
              );
            });
          })()}

          {/* Stage 1 Bars */}
          {leftNodes.map((d) => (
            <g
              key={`left-${d.id}`}
              className="cursor-pointer"
              opacity={isDimmed(d.id) ? 0.3 : 1}
              style={barStyle}
              {...interactProps(d.id)}
            >
              <rect x={xL} y={d.y} width={wBar} height={d.h} fill={d.color} />
              <text x={xL - 12} y={d.y + d.h / 2 - 2} textAnchor="end" fontSize="12" fontWeight="800" fill="#16130E">
                {d.label}
              </text>
              <text
                x={xL - 12}
                y={d.y + d.h / 2 + 12}
                textAnchor="end"
                fontSize="10"
                fill="#16130E"
                fillOpacity={0.55}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {d.sub}
              </text>
            </g>
          ))}

          {/* Stage 2 Bars */}
          {midNodes.map((d) => {
            const dim = focused !== null && focused !== d.id && focused !== 'mobile';
            return (
              <g
                key={`mid-${d.id}`}
                className="cursor-pointer"
                opacity={dim ? 0.3 : 1}
                style={barStyle}
                {...interactProps(d.id)}
              >
                <rect x={xM} y={d.y} width={wBar} height={d.h} fill={d.color} />
                <text
                  x={xM + wBar + 10}
                  y={d.y + d.h / 2 + 4}
                  textAnchor="start"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#16130E"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {d.label} {fmtK(d.val)}
                </text>
              </g>
            );
          })}

          {/* Stage 3 Bars */}
          {[rMobile, rFixed, rFtth].map((d) => (
            <g
              key={`right-${d.id}`}
              className="cursor-pointer"
              opacity={isDimmed(d.id) ? 0.3 : 1}
              style={barStyle}
              {...interactProps(d.id)}
            >
              <rect x={xR} y={d.y} width={wBar} height={d.h} fill={d.color} />
              <text
                x={xR + wBar + 12}
                y={d.y + d.h / 2 - 1}
                fontSize="12"
                fontWeight="800"
                fill={d.id === 'ftth' ? SIGNAL : '#16130E'}
              >
                {d.label}
              </text>
              <text
                x={xR + wBar + 12}
                y={d.y + d.h / 2 + 13}
                fontSize="10"
                fill={d.id === 'ftth' ? SIGNAL : '#16130E'}
                fillOpacity={d.id === 'ftth' ? 0.85 : 0.58}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {d.stat}
              </text>
            </g>
          ))}
        </svg>
      </div>

          {/* ONE single focused plain-English explanation visible simultaneously below the graph */}
          <div
            key={focused ?? `year-${activeNet.year}`}
            className="mt-2.5 md:mt-5 panel-swap max-w-3xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
              <span
                className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: caption.tone }}
              >
                {caption.eyebrow}
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                {focused ? (
                  <button
                    type="button"
                    onClick={clearFocus}
                    className="text-accent underline underline-offset-4 cursor-pointer"
                  >
                    Reset view
                  </button>
                ) : (
                  'Scroll years or tap any bar · NatCA'
                )}
              </span>
            </div>
            <h3 className="mt-1 md:mt-1.5 font-bold tracking-[-0.02em] leading-[1.22] text-[15px] sm:text-lg text-foreground">
              {caption.headline}
            </h3>
            <p className="mt-1 md:mt-1.5 font-serif text-[13.5px] sm:text-[16px] leading-[1.48] sm:leading-[1.58] text-foreground/75">
              {caption.body}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
