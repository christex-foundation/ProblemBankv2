'use client';

/**
 * Section 05: West Africa Data Cost Shock (Annex I, PDF pp. 47–48)
 * Style 02: Tufte-inspired Marginalia Essay ("Text Left, Little Proofs in the Margin")
 * followed by a calm, compact 16-country verbatim Annex I raw-stats reference list.
 *
 * Rules strictly observed:
 * - Every Annex I figure and rank (#1–#16) is verbatim from MoCTI PDF pp. 47–48.
 * - Never re-sorted; includes a transparent note on the published non-monotonic ordering.
 * - Zero boxed card walls; chromeless hairlines on warm paper (#F8F0E7).
 */

import { useEffect, useRef, useState } from 'react';
import type { AnnexCountry } from '@/data/reports/gig-economy-feasibility';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const MULTIPLIER_PEERS = [
  { rank: '#01', name: 'Ghana', pct: 0.19, mult: '1.0×', widthPct: 11.4, tone: 'emerald' as const },
  { rank: '#02', name: 'Nigeria', pct: 0.21, mult: '1.1×', widthPct: 12.6, tone: 'emerald' as const },
  { rank: '#05', name: 'Senegal', pct: 0.40, mult: '2.1×', widthPct: 24.0, tone: 'amber' as const },
  { rank: '#15', name: 'Sierra Leone', pct: 1.67, mult: '8.8×', widthPct: 100, tone: 'signal' as const },
] as const;

export function DataCostEssaySection({
  countries,
}: {
  countries: readonly AnnexCountry[];
}) {
  const multRef = useRef<HTMLDivElement>(null);
  const [multInView, setMultInView] = useState(false);

  useEffect(() => {
    const el = multRef.current;
    if (!el || multInView) return;
    if (typeof IntersectionObserver === 'undefined') {
      setMultInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMultInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [multInView]);

  const leftHalf = countries.slice(0, 8);
  const rightHalf = countries.slice(8, 16);

  return (
    <div>
      {/* ─── STYLE 02: THREE-BEAT MARGINALIA ESSAY ─── */}
      <div className="divide-y divide-foreground/15 border-y border-foreground/20">
        {/* Beat 01: The Sticker-Price Illusion */}
        <div className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/45">
              01 · The Sticker-Price Illusion
            </div>
            <p className="mt-3 font-serif text-xl md:text-[23px] leading-[1.58] text-foreground/82">
              On a telco tariff sheet, Sierra Leone looks competitive. At{' '}
              <strong className="font-bold text-foreground">$0.71 per GB</strong>, mobile data undercuts eleven West African neighbors, including Côte d’Ivoire ($0.74), Liberia ($0.90), and Cabo Verde ($1.13). Measured against monthly income, that same gigabyte places Sierra Leone{' '}
              <strong className="font-bold text-[#C8442A]">#15 out of 16</strong> in West Africa at 1.67% of monthly GNI.
            </p>
          </div>

          <aside className="lg:col-span-5 lg:border-l lg:border-foreground/12 lg:pl-8">
            <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-foreground/45 mb-3">
              1 GB Sticker Price vs. Monthly GNI Share
            </div>
            <div className="divide-y divide-dashed divide-foreground/18 font-mono text-xs tabular-nums">
              <div className="py-2 flex items-baseline justify-between gap-3">
                <span className="text-foreground/70">#04 Cabo Verde</span>
                <span>
                  $1.13/GB → <strong className="text-accent">0.35% GNI</strong>
                </span>
              </div>
              <div className="py-2 flex items-baseline justify-between gap-3">
                <span className="text-foreground/70">#03 Côte d’Ivoire</span>
                <span>
                  $0.74/GB → <strong className="text-accent">0.33% GNI</strong>
                </span>
              </div>
              <div className="py-2 flex items-baseline justify-between gap-3 text-[#C8442A] font-bold">
                <span>#15 Sierra Leone</span>
                <span>$0.71/GB → 1.67% GNI</span>
              </div>
            </div>
            <p className="mt-2.5 font-mono text-[10px] text-foreground/45">
              5th cheapest sticker price in West Africa, ranked #15 of 16 on affordability.
            </p>
          </aside>
        </div>

        {/* Beat 02: The Starting-Line Handicap */}
        <div className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C8442A]">
              02 · The Starting-Line Handicap
            </div>
            <p className="mt-3 font-serif text-xl md:text-[23px] leading-[1.58] text-foreground/82">
              Income opens the gap. Sierra Leone has West Africa’s lowest GNI per capita at{' '}
              <strong className="font-bold text-foreground">$510 a year ($42.50 a month)</strong>. Buying 1 GB of mobile data takes{' '}
              <strong className="font-bold text-[#C8442A]">8.8x more monthly income</strong> here than in Ghana (#1) and{' '}
              <strong className="font-bold text-foreground">8.0x more</strong> than in Nigeria (#2). Sierra Leonean youth compete against freelancers in both countries for the same remote gigs.
            </p>
          </div>

          <aside ref={multRef} className="lg:col-span-5 lg:border-l lg:border-foreground/12 lg:pl-8">
            <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-foreground/45 mb-3.5">
              Same 1 GB · Burden Multiplier vs. Ghana
            </div>
            <div className="space-y-3 font-mono text-[11px] tabular-nums">
              {MULTIPLIER_PEERS.map((peer, idx) => {
                const isSl = peer.tone === 'signal';
                const barClass =
                  peer.tone === 'signal'
                    ? 'bg-[#C8442A]'
                    : peer.tone === 'emerald'
                      ? 'bg-accent'
                      : 'bg-[#B46916]';
                return (
                  <div key={peer.name} className="grid grid-cols-[106px_1fr_82px] gap-2.5 items-center">
                    <span
                      className={
                        isSl
                          ? 'font-bold text-[#C8442A]'
                          : peer.tone === 'emerald'
                            ? 'font-semibold text-accent'
                            : 'text-foreground/75'
                      }
                    >
                      {peer.name} {peer.rank}
                    </span>
                    <div className="h-2 bg-foreground/[0.08]">
                      <div
                        className={`h-full ${barClass}`}
                        style={{
                          width: multInView ? `${peer.widthPct}%` : '0%',
                          transition: `width 750ms ${EASE} ${idx * 90}ms`,
                        }}
                      />
                    </div>
                    <span
                      className={`text-right ${
                        isSl
                          ? 'font-bold text-[#C8442A]'
                          : peer.tone === 'emerald'
                            ? 'font-semibold text-accent'
                            : 'text-foreground/65'
                      }`}
                    >
                      {peer.mult} ({peer.pct.toFixed(2)}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>

        {/* Beat 03: The 20 GB Work Month */}
        <div className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
              03 · The 20 GB Work Month
            </div>
            <p className="mt-3 font-serif text-xl md:text-[23px] leading-[1.58] text-foreground/82">
              With 1,619 home fiber lines nationwide, 99% of citizens rely on mobile bundles. An active remote worker using{' '}
              <strong className="font-bold text-foreground">20 GB a month</strong> spends{' '}
              <strong className="font-bold text-foreground">$14.20</strong>, taking{' '}
              <strong className="font-bold text-[#C8442A]">33.4% of average monthly income</strong> before landing a first client (compared to 3.8% in Ghana). Founders building for this market must ship low-bandwidth products. Government and training hubs have the economic case for{' '}
              <strong className="font-bold text-accent">
                shared subsidized Wi-Fi and BYOD Gig Campuses
              </strong>
              .
            </p>
          </div>

          <aside className="lg:col-span-5 lg:border-l lg:border-foreground/12 lg:pl-8">
            <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-foreground/45 mb-3">
              20 GB Remote Work Budget
            </div>
            <div className="divide-y divide-dashed divide-foreground/18 font-mono text-xs tabular-nums">
              <div className="py-2 flex items-baseline justify-between gap-3">
                <span className="text-foreground/70">Avg. Monthly GNI (SL)</span>
                <strong className="text-foreground">$42.50</strong>
              </div>
              <div className="py-2 flex items-baseline justify-between gap-3">
                <span className="text-foreground/70">20 GB Mobile Data ($0.71 × 20)</span>
                <strong className="text-[#C8442A]">−$14.20</strong>
              </div>
              <div className="py-2 flex items-baseline justify-between gap-3 font-bold text-[#C8442A]">
                <span>Income Eaten by Data Alone</span>
                <span>33.4% (vs. 3.8% Ghana)</span>
              </div>
            </div>

            {/* Tiny 20-square visual paycheck strip (each square = 5% of monthly income) */}
            <div className="mt-3.5 pt-3 border-t border-foreground/10 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9.5px] text-accent font-semibold">GHANA (3.8%)</span>
                <div className="flex gap-[3px]" aria-hidden>
                  {Array.from({ length: 20 }, (_, i) => (
                    <span
                      key={`gh-${i}`}
                      className={`h-2 w-2 ${i < 1 ? 'bg-accent' : 'bg-foreground/12'}`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9.5px] text-[#C8442A] font-bold">SIERRA LEONE (33.4%)</span>
                <div className="flex gap-[3px]" aria-hidden>
                  {Array.from({ length: 20 }, (_, i) => (
                    <span
                      key={`sl-${i}`}
                      className={`h-2 w-2 ${i < 7 ? 'bg-[#C8442A]' : 'bg-foreground/12'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ─── RAW FIGURES · ANNEX I ALL 16 COUNTRIES (VERBATIM #1–#16) ─── */}
      <div className="mt-16 md:mt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/55">
            Raw Figures · Annex I · West Africa Mobile Data Affordability (Verbatim Ranks #1–#16)
          </div>
          <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-foreground/40">
            Source: World Bank &amp; Cable.co.uk · MoCTI PDF pp. 47–48
          </div>
        </div>

        {/* Compact 2-column 8+8 editorial ledger on desktop so all 16 countries scan cleanly */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 border-y border-foreground/15">
          {[leftHalf, rightHalf].map((group, gIdx) => (
            <div
              key={gIdx}
              className={gIdx === 1 ? 'border-t lg:border-t-0 border-foreground/12' : ''}
            >
              <div className="grid grid-cols-[36px_1fr_64px_74px_76px] gap-2 py-2.5 border-b border-foreground/15 font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-foreground/45">
                <span>Rank</span>
                <span>Country</span>
                <span className="text-right">1 GB</span>
                <span className="text-right">GNI / yr</span>
                <span className="text-right">% Mo. GNI</span>
              </div>
              <ol className="divide-y divide-foreground/10">
                {group.map((c) => {
                  const isSl = Boolean(c.isSierraLeone);
                  return (
                    <li
                      key={c.country}
                      className={`grid grid-cols-[36px_1fr_64px_74px_76px] gap-2 py-2.5 px-1 items-baseline tabular-nums ${
                        isSl ? 'bg-[#C8442A]/[0.09] text-[#C8442A] font-bold' : 'text-foreground/80'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10.5px] ${
                          isSl ? 'text-[#C8442A] font-bold' : 'text-foreground/40'
                        }`}
                      >
                        #{String(c.rank).padStart(2, '0')}
                      </span>
                      <span className={`text-[13.5px] ${isSl ? 'font-black' : 'font-semibold'}`}>
                        {c.country}
                      </span>
                      <span className="font-mono text-[11.5px] text-right">
                        ${c.costUsd.toFixed(2)}
                      </span>
                      <span className="font-mono text-[11.5px] text-right text-foreground/60">
                        ${c.gniUsd.toLocaleString('en-US')}
                      </span>
                      <span
                        className={`font-mono text-[11.5px] text-right font-semibold ${
                          isSl
                            ? 'text-[#C8442A]'
                            : c.pctMonthlyGni <= 0.43
                              ? 'text-accent'
                              : 'text-foreground/75'
                        }`}
                      >
                        {c.pctMonthlyGni.toFixed(2)}%
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>

        <p className="mt-3 font-mono text-[10px] leading-relaxed text-foreground/45">
          Note: This table keeps ranks #1–#16 verbatim from MoCTI’s published Annex I without re-sorting. The published order places Burkina Faso at #11 (0.92%) below The Gambia at #10 (1.78%), and Niger at #16 (1.66%) below Sierra Leone at #15 (1.67%).
        </p>
      </div>
    </div>
  );
}
