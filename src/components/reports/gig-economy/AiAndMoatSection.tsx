'use client';

/**
 * Chapter 6: AI Automation Risk & Where Sierra Leone Can Compete
 * Zero-click, plain-English editorial layout:
 *
 *   1. "Is AI already wiping out entry-level remote jobs?"
 *      -> Tight 2-sentence lead + 6-row AI vs. Human Staircase + 8 MoCTI AI Policy Guardrails.
 *   2. "Four local strengths paired with four human-led niches."
 *      -> 4 row-matched side-by-side pairs (National Asset -> Target Niche).
 */

import { useEffect, useRef, useState } from 'react';

interface AiImpactItem {
  readonly label: string;
  readonly short: string;
  readonly exposure: 'High' | 'Moderate' | 'Human-led';
  readonly note: string;
}

interface TitleBody {
  readonly title: string;
  readonly body: string;
}

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const STAIRCASE_META: readonly {
  aiPct: number;
  aiLabel: string;
  humanLabel: string;
}[] = [
  { aiPct: 78, aiLabel: 'OCR & speech-to-text automate routine entry', humanLabel: 'Local accents & Krio' },
  { aiPct: 72, aiLabel: 'Chatbots absorb routine FAQs & scripts', humanLabel: 'Complex human escalation' },
  { aiPct: 50, aiLabel: 'Algorithms filter bulk volume', humanLabel: 'Cultural context & safety judgment' },
  { aiPct: 30, aiLabel: 'Literal draft translation', humanLabel: 'Krio, Mende, Temne & Caribbean nuance' },
  { aiPct: 26, aiLabel: 'Rough drafts & generic assets', humanLabel: 'Original taste & West African authenticity' },
  { aiPct: 24, aiLabel: 'Boilerplate code generation', humanLabel: 'System design, shipping & GMT teams' },
];

export function AiAndMoatSection({
  aiImpact,
  advantages,
  niches,
  aiMitigations,
}: {
  aiImpact: readonly AiImpactItem[];
  advantages: readonly TitleBody[];
  niches: readonly TitleBody[];
  aiMitigations: readonly string[];
}) {
  const stairRef = useRef<HTMLDivElement>(null);
  const [stairInView, setStairInView] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setReduced(true);
      setStairInView(true);
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      setStairInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStairInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    if (stairRef.current) obs.observe(stairRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div>
      {/* ═══════════════════════════════════════════════════════════
          PART 1: AUTOMATION RISK
          ═══════════════════════════════════════════════════════════ */}
      <div>
        <div className="max-w-3xl">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8E2F22]">
            Automation Risk
          </div>
          <h2 className="mt-3 font-black tracking-[-0.035em] leading-[1.02] text-3xl sm:text-4xl md:text-5xl text-foreground">
            Even if we get online, is AI already wiping out entry-level remote jobs?
          </h2>

          <div className="mt-5 space-y-4 font-serif text-lg md:text-[20px] leading-[1.64] text-foreground/80">
            <p>
              For workers spending scarce money on mobile data and training, this is a serious risk. Software tools can now pull text from scanned pages, transcribe clear speech, and answer routine support chats automatically. Training large groups only for basic data typing, standard transcription, or scripted support prepares them for roles that are already shrinking.
            </p>
            <p>
              Work that depends on{' '}
              <strong className="font-semibold text-foreground">
                human judgment, cultural context, or building live systems
              </strong>{' '}
              holds up better. Reviewing regional slang in content moderation, translating local languages, creating original media, and developing software still require people on the ground. The breakdown below tracks six common gig categories from highest automation risk down to the most human-led work.
            </p>
          </div>
        </div>

        {/* Zero-Click Visual Proof: 6-Row AI vs. Human Balance Staircase */}
        <div ref={stairRef} className="mt-7 pt-2">
          <div className="flex items-center justify-between gap-4 py-2.5 border-b border-foreground/12 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em]">
            <span className="text-[#8E2F22]">← What AI Automates</span>
            <span className="text-accent">What Humans Still Own →</span>
          </div>

          <ol className="divide-y divide-foreground/12">
            {aiImpact.map((item, idx) => {
              const meta = STAIRCASE_META[idx] ?? { aiPct: 50, aiLabel: '', humanLabel: '' };
              const expColor =
                item.exposure === 'High'
                  ? 'text-[#8E2F22]'
                  : item.exposure === 'Moderate'
                    ? 'text-[#8A4B08]'
                    : 'text-accent';

              return (
                <li key={item.label} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[10.5px] tabular-nums text-muted font-semibold">
                        0{idx + 1}
                      </span>
                      <span className="font-bold text-[16px] tracking-[-0.01em] text-foreground">
                        {item.label}
                      </span>
                    </div>
                    <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${expColor}`}>
                      {item.exposure === 'High'
                        ? 'High AI Exposure'
                        : item.exposure === 'Moderate'
                          ? 'Moderate · Hybrid'
                          : 'Human-Led'}
                    </span>
                  </div>

                  {/* Mobile: crisp proportional bar + full untruncated AI vs Human micro-legend */}
                  <div className="sm:hidden">
                    <div className="flex w-full h-3 overflow-hidden">
                      <div
                        className="bg-[#8E2F22]/70 border-r-2 border-foreground"
                        style={{
                          width: stairInView ? `${meta.aiPct}%` : '0%',
                          transition: reduced ? 'none' : `width 750ms ${EASE} ${idx * 75}ms`,
                        }}
                      />
                      <div className="flex-1 bg-accent/55" />
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-3 font-mono text-[10px] leading-snug">
                      <div className="text-[#8E2F22]">
                        <span className="font-bold">{meta.aiPct}% AI · </span>
                        <span className="text-foreground/75">{meta.aiLabel}</span>
                      </div>
                      <div className="text-accent text-right">
                        <span className="font-bold">{100 - meta.aiPct}% Human · </span>
                        <span className="text-foreground/75">{meta.humanLabel}</span>
                      </div>
                    </div>
                  </div>

                  {/* Desktop/Tablet: inline split staircase bar */}
                  <div className="hidden sm:flex w-full h-7 overflow-hidden">
                    <div
                      className="bg-[#8E2F22]/16 border-r-2 border-foreground flex items-center px-2.5 overflow-hidden"
                      style={{
                        width: stairInView ? `${meta.aiPct}%` : '0%',
                        transition: reduced ? 'none' : `width 750ms ${EASE} ${idx * 75}ms`,
                      }}
                    >
                      <span className="font-mono text-[10px] font-semibold text-[#8E2F22] truncate">
                        {meta.aiLabel}
                      </span>
                    </div>
                    <div className="flex-1 bg-accent/14 flex items-center justify-end px-2.5 overflow-hidden">
                      <span className="font-mono text-[10px] font-semibold text-accent truncate">
                        {meta.humanLabel}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 font-serif text-[14.5px] leading-[1.52] text-foreground/65">
                    {item.note}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* 8 MoCTI AI Policy Guardrails — single vertical progressive timeline list */}
        <div className="mt-12">
          <div className="max-w-3xl">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
              Cushioning AI Disruption
            </div>
            <h3 className="mt-2 font-black tracking-[-0.025em] leading-[1.1] text-2xl sm:text-3xl text-foreground">
              Eight Policy Guardrails to Cushion AI Disruption
            </h3>
          </div>

          <ol className="mt-8 relative max-w-3xl">
            {aiMitigations.map((item, idx) => (
              <li
                key={item}
                className="relative grid grid-cols-[44px_24px_1fr] sm:grid-cols-[56px_32px_1fr] items-start pb-6 last:pb-0"
              >
                <span className="font-mono text-xl sm:text-2xl font-bold tabular-nums leading-none text-muted pt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="relative self-stretch flex justify-center">
                  {idx < aiMitigations.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-3 bottom-0 w-px bg-foreground/15"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="relative mt-2 h-2 w-2 rounded-full bg-accent"
                  />
                </div>
                <p className="font-serif text-[16.5px] sm:text-[17.5px] leading-[1.58] text-foreground/82 pb-1">
                  {item}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          PART 2: WHERE SIERRA LEONE CAN COMPETE
          4 Matched Pairs: National Asset -> Target Niche
          ═══════════════════════════════════════════════════════════ */}
      <div className="mt-12 md:mt-14 pt-2">
        <div className="max-w-3xl">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
            Where Sierra Leone Can Compete
          </div>
          <h3 className="mt-2.5 font-black tracking-[-0.025em] leading-[1.1] text-2xl sm:text-3xl text-foreground">
            Four local strengths paired with four human-led niches.
          </h3>
        </div>

        {/* Side-by-Side Matched Pairs: National Asset -> Target Niche */}
        <div className="mt-8">
          <div className="hidden lg:grid lg:grid-cols-[1fr_28px_1fr] gap-8 pb-3 border-b border-foreground/15 font-mono text-[10px] font-semibold uppercase tracking-[0.22em]">
            <span className="text-muted">National Asset</span>
            <span aria-hidden className="text-center text-accent">→</span>
            <span className="text-accent">Target Niche</span>
          </div>

          <ol className="divide-y divide-foreground/12">
            {([
              { asset: advantages[1], niche: niches[0] }, // Krio → Krio & Local-Language Media
              { asset: advantages[0], niche: niches[1] }, // English → West African Cultural Consulting (for global NGOs/MNCs)
              { asset: advantages[3], niche: niches[2] }, // Cost competitiveness & resilience → Regional AI Data Annotation
              { asset: advantages[2], niche: niches[3] }, // GMT alignment with Europe/US → Mining Compliance, Eco-Tourism & Drones (global clients)
            ] as const).map(({ asset, niche }, idx) => (
              <li
                key={asset.title}
                className="py-6 grid grid-cols-1 lg:grid-cols-[1fr_28px_1fr] gap-4 lg:gap-8 items-start"
              >
                {/* Left: Structural Asset */}
                <div className="grid grid-cols-[32px_1fr] gap-3 items-baseline">
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-muted">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="lg:hidden font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted mb-1">
                      National Asset
                    </div>
                    <div className="font-bold text-[15.5px] tracking-[-0.01em] text-foreground">
                      {asset.title}
                    </div>
                    <p className="mt-1 font-serif text-[15px] leading-[1.55] text-foreground/72">
                      {asset.body}
                    </p>
                  </div>
                </div>

                {/* Center Connector */}
                <div
                  aria-hidden
                  className="hidden lg:flex items-center justify-center pt-1 font-mono text-sm text-accent/70"
                >
                  →
                </div>

                {/* Right: Matched Concrete Niche */}
                <div className="grid grid-cols-[32px_1fr] lg:grid-cols-1 gap-3 items-baseline">
                  <span className="lg:hidden font-mono text-[11px] font-semibold text-accent/70">
                    →
                  </span>
                  <div>
                    <div className="lg:hidden font-mono text-[9.5px] uppercase tracking-[0.18em] text-accent mb-1">
                      Target Niche
                    </div>
                    <div className="font-bold text-[15.5px] tracking-[-0.01em] text-foreground">
                      {niche.title}
                    </div>
                    <p className="mt-1 font-serif text-[15px] leading-[1.55] text-foreground/72">
                      {niche.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
