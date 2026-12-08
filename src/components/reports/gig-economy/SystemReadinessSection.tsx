/**
 * Section 09 — System Readiness (Table 3) & Existing Ecosystem (§3.3, PDF pp. 32–36)
 * Option 01: 3-Stat Legal Shock Strip + Side-by-Side Gap → Fix Audit + Existing Ecosystem Strip.
 * Zero-click, zero client JS, chromeless hairlines on warm paper (#F8F0E7).
 */

interface ReadinessRow {
  readonly item: string;
  readonly status: string;
  readonly action: string;
}

interface ReadinessPillar {
  readonly pillar: string;
  readonly verdict: string;
  readonly tone: 'terracotta' | 'amber';
  readonly rows: readonly ReadinessRow[];
}

interface EcosystemGroup {
  readonly group: string;
  readonly actors: string;
  readonly gap: string;
}

export function SystemReadinessSection({
  labourLawScore,
  ssaLabourAvg,
  decentWorkScore,
  pillars,
  ecosystem,
}: {
  labourLawScore: number;
  ssaLabourAvg: number;
  decentWorkScore: number;
  pillars: readonly ReadinessPillar[];
  ecosystem: readonly EcosystemGroup[];
}) {
  return (
    <div>
      {/* 1. 3-Stat Legal Shock Strip */}
      <div className="border-y border-foreground/20 py-7 grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8">
        <div>
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8442A]">
            Labour Rights Index
          </div>
          <div className="mt-2 font-black tracking-[-0.04em] leading-none text-4xl tabular-nums text-[#C8442A]">
            {labourLawScore.toFixed(1)}
            <span className="text-lg font-semibold text-foreground/40"> / 100</span>
          </div>
          <p className="mt-2.5 font-serif text-[14.5px] leading-[1.52] text-foreground/70">
            Below Sub-Saharan Africa’s{' '}
            <strong className="font-semibold text-foreground">{ssaLabourAvg}/100</strong> average; existing labour law ignores digital gig workers.
          </p>
        </div>

        <div className="border-t md:border-t-0 md:border-l border-foreground/12 pt-5 md:pt-0 md:pl-7">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#B46916]">
            Decent Work Score
          </div>
          <div className="mt-2 font-black tracking-[-0.04em] leading-none text-4xl tabular-nums text-[#B46916]">
            {decentWorkScore.toFixed(1)}
            <span className="text-lg font-semibold text-foreground/40"> / 100</span>
          </div>
          <p className="mt-2.5 font-serif text-[14.5px] leading-[1.52] text-foreground/70">
            Independent gig workers currently lack clear classification, a fair-pay floor, and portable social protection.
          </p>
        </div>

        <div className="border-t md:border-t-0 md:border-l border-foreground/12 pt-5 md:pt-0 md:pl-7">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8442A]">
            Data Protection Law
          </div>
          <div className="mt-2 font-black tracking-[-0.04em] leading-none text-4xl text-[#C8442A]">
            None
          </div>
          <p className="mt-2.5 font-serif text-[14.5px] leading-[1.52] text-foreground/70">
            Sierra Leone currently has no Data Protection Act governing cross-border platforms or worker privacy.
          </p>
        </div>
      </div>

      {/* 2. Table 3 — Three Pillar Audit Bands (Current Gap → MoCTI Required Fix) */}
      <div className="divide-y divide-foreground/20 border-b border-foreground/20">
        {pillars.map((pillar, pIdx) => {
          const verdictColor =
            pillar.tone === 'terracotta' ? 'text-[#C8442A]' : 'text-[#B46916]';
          return (
            <div key={pillar.pillar} className="py-10">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
                <h3 className="font-black tracking-[-0.025em] text-xl sm:text-2xl text-foreground">
                  <span className="font-mono text-sm font-semibold text-foreground/35 mr-2.5 tabular-nums">
                    0{pIdx + 1}
                  </span>
                  {pillar.pillar}
                </h3>
                <span
                  className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] ${verdictColor}`}
                >
                  Readiness: {pillar.verdict}
                </span>
              </div>

              {/* Column micro-headers on desktop */}
              <div className="hidden lg:grid lg:grid-cols-[180px_1fr_24px_1fr] gap-6 pb-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-foreground/45">
                <span>Area</span>
                <span>Where Sierra Leone Stands</span>
                <span aria-hidden className="text-center text-accent">→</span>
                <span className="text-accent">What Must Change</span>
              </div>

              <ol className="divide-y divide-foreground/12 border-t border-foreground/12">
                {pillar.rows.map((row) => (
                  <li
                    key={row.item}
                    className="py-4 grid grid-cols-1 lg:grid-cols-[180px_1fr_24px_1fr] gap-2.5 lg:gap-6 items-baseline"
                  >
                    <div className="font-bold text-[15px] tracking-[-0.01em] text-foreground">
                      {row.item}
                    </div>
                    <p className="font-serif text-[15px] leading-[1.55] text-foreground/70">
                      {row.status}
                    </p>
                    <div
                      aria-hidden
                      className="hidden lg:block text-center font-mono text-sm text-accent/70"
                    >
                      →
                    </div>
                    <p className="font-serif text-[15px] leading-[1.55] text-foreground">
                      <span className="lg:hidden font-mono text-xs text-accent mr-1.5">→</span>
                      {row.action}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </div>

      {/* 3. §3.3 — Who Is Already Building on the Ground */}
      <div className="mt-14">
        <div className="max-w-3xl">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
            §3.3 · Existing Ecosystem (PDF pp. 35–36)
          </div>
          <h3 className="mt-2 font-black tracking-[-0.03em] leading-[1.08] text-2xl sm:text-3xl text-foreground">
            Sierra Leone is not starting from zero—the pieces just aren’t connected yet.
          </h3>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-foreground/15 pt-7">
          {ecosystem.map((group, idx) => (
            <div
              key={group.group}
              className={
                idx > 0
                  ? 'border-t md:border-t-0 md:border-l border-foreground/12 pt-6 md:pt-0 md:pl-7'
                  : ''
              }
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                {group.group}
              </div>
              <div className="mt-2.5 font-bold text-[15px] leading-[1.48] text-foreground">
                {group.actors}
              </div>
              <p className="mt-2.5 font-serif text-[14.5px] leading-[1.55] text-foreground/70">
                <strong className="font-semibold text-[#C8442A]">Gap:</strong> {group.gap}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
