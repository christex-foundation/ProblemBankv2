'use client';

/**
 * Section 06: AI Impact and Sierra Leone's Edge (PDF pp. 13-15, p. 28, p. 29)
 * Zero-click, plain-English editorial layout anchored on two core questions:
 *
 *   Q1: "Even if we get online, is AI already wiping out entry-level remote jobs?"
 *       -> Direct answer + 6-row AI vs. Human Staircase + 8 MoCTI AI Policy Guardrails.
 *   Q2: "Where does Sierra Leone hold a lasting edge in remote work?"
 *       -> Direct answer + side-by-side distinction between:
 *           Left:  4 Natural Assets Sierra Leone Already Has (English, Krio, GMT, Cost)
 *           Right: 4 Concrete Businesses & Niches You Can Build With Them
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

  useEffect(() => {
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
          QUESTION 01: IS AI WIPING OUT ENTRY-LEVEL REMOTE JOBS?
          ═══════════════════════════════════════════════════════════ */}
      <div className="border-t border-foreground/20 pt-10">
        <div className="max-w-3xl">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C8442A]">
            Question 01 · Automation Risk (§1.4, pp. 13–15)
          </div>
          <h3 className="mt-2.5 font-black tracking-[-0.03em] leading-[1.08] text-2xl sm:text-3xl md:text-4xl text-foreground">
            “Even if we get online, is AI already wiping out entry-level remote jobs?”
          </h3>

          <div className="mt-5 space-y-4 font-serif text-lg md:text-[20px] leading-[1.6] text-foreground/80">
            <p>
              <strong className="font-bold text-[#C8442A]">At the bottom rung, yes.</strong> Optical character recognition, speech-to-text tools, and chatbots already handle routine{' '}
              <strong className="font-semibold text-foreground">
                data entry, basic transcription, and scripted customer service
              </strong>
              . Training thousands of young people for those tasks alone prepares them for shrinking work.
            </p>
            <p>
              <strong className="font-bold text-accent">Higher rungs hold up.</strong> Context-heavy moderation and{' '}
              <strong className="font-semibold text-foreground">
                human-led tracks (localization, creative industries, and software development)
              </strong>{' '}
              still depend on human judgment. MoCTI pairs those tracks with eight AI policy guardrails so Sierra Leonean workers command AI tools and move into skilled contracts.
            </p>
          </div>
        </div>

        {/* Zero-Click Visual Proof: 6-Row AI vs. Human Balance Staircase */}
        <div ref={stairRef} className="mt-10 border-t border-foreground/15 pt-4">
          <div className="flex items-center justify-between gap-4 py-2.5 border-b border-foreground/12 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em]">
            <span className="text-[#C8442A]">← What AI Automates</span>
            <span className="text-accent">What Humans Still Own →</span>
          </div>

          <ol className="divide-y divide-foreground/12 border-b border-foreground/15">
            {aiImpact.map((item, idx) => {
              const meta = STAIRCASE_META[idx] ?? { aiPct: 50, aiLabel: '', humanLabel: '' };
              const expColor =
                item.exposure === 'High'
                  ? 'text-[#C8442A]'
                  : item.exposure === 'Moderate'
                    ? 'text-[#B46916]'
                    : 'text-accent';

              return (
                <li key={item.label} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[10.5px] tabular-nums text-foreground/35 font-semibold">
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

                  <div className="flex w-full h-7 overflow-hidden">
                    <div
                      className="bg-[#C8442A]/16 border-r-2 border-foreground flex items-center px-2.5 overflow-hidden"
                      style={{
                        width: stairInView ? `${meta.aiPct}%` : '0%',
                        transition: `width 750ms ${EASE} ${idx * 75}ms`,
                      }}
                    >
                      <span className="font-mono text-[10px] font-semibold text-[#C8442A] truncate">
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

        {/* 8 MoCTI AI Policy Guardrails placed with Question 01 where AI risk is discussed */}
        <div className="mt-12">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/50">
            Policy Guardrails · 8 Ways MoCTI Recommends Cushioning AI Disruption (PDF pp. 14–15)
          </div>
          <ol className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-10 border-y border-foreground/12 divide-y md:divide-y-0 divide-foreground/10">
            {aiMitigations.map((item, idx) => (
              <li
                key={item}
                className="py-3.5 grid grid-cols-[32px_1fr] gap-3 items-baseline md:border-b md:border-foreground/10"
              >
                <span className="font-mono text-[10.5px] font-semibold tabular-nums text-foreground/35">
                  0{idx + 1}
                </span>
                <p className="font-serif text-[15px] leading-[1.5] text-foreground/78">
                  {item}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          QUESTION 02: WHERE DOES SIERRA LEONE HOLD A LASTING EDGE?
          Side-by-side: What We Already Have (Assets) vs. What You Can Build (Niches)
          ═══════════════════════════════════════════════════════════ */}
      <div className="mt-20 md:mt-24 border-t border-foreground/20 pt-10">
        <div className="max-w-3xl">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
            Question 02 · National Strengths &amp; Local Niches (§3.1.4, pp. 28–29)
          </div>
          <h3 className="mt-2.5 font-black tracking-[-0.03em] leading-[1.08] text-2xl sm:text-3xl md:text-4xl text-foreground">
            “Where does Sierra Leone hold a lasting edge in remote work?”
          </h3>

          <p className="mt-5 font-serif text-lg md:text-[20px] leading-[1.6] text-foreground/80">
            MoCTI separates{' '}
            <strong className="font-semibold text-foreground">
              four natural assets Sierra Leone already holds
            </strong>{' '}
            (English, Krio, GMT alignment, and competitive labour costs) from{' '}
            <strong className="font-semibold text-accent">
              four concrete, AI-resilient business niches
            </strong>{' '}
            that founders and freelancers can build on top of them.
          </p>
        </div>

        {/* Side-by-Side Matched Pairs: Left (What Sierra Leone Already Has) → Right (What You Can Build) */}
        <div className="mt-10">
          <div className="hidden lg:grid lg:grid-cols-[1fr_28px_1fr] gap-8 pb-3 border-b border-foreground/20 font-mono text-[10px] font-semibold uppercase tracking-[0.22em]">
            <span className="text-foreground/55">What Sierra Leone Already Has · 4 Assets (p. 28)</span>
            <span aria-hidden className="text-center text-accent">→</span>
            <span className="text-accent">What You Can Build With It · 4 Niches (p. 29)</span>
          </div>

          <ol className="divide-y divide-foreground/12 border-b border-foreground/15 lg:border-t-0 border-t">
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
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-foreground/35">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="lg:hidden font-mono text-[9.5px] uppercase tracking-[0.18em] text-foreground/45 mb-1">
                      Asset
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
                      Matched Niche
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
