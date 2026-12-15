'use client';

/**
 * Section 03 — Interactive Figure 1: The Triangular Gig Contract
 * fused with the 5 Digital Platform Models (PDF §1.2, pp. 10–12).
 *
 * Instead of separating Figure 1 (Client ↔ Platform ↔ Worker) from a static
 * list of 5 platform types, switching between the 5 models dynamically updates
 * the flow arrows, platform examples, contract pattern, and Sierra Leone
 * implications directly on the triangle.
 */

import { useEffect, useRef, useState } from 'react';

export interface PlatformTypeInput {
  readonly name: string;
  readonly examples: string;
  readonly model: string;
}

type RoleId = 'platform' | 'client' | 'worker';

interface ModelMeta {
  short: string;
  mode: 'Cloud / Global' | 'Location-Based';
  tone: 'emerald' | 'amber';
  arrangement: string;
  entryBar: string;
  clientToPlatform: string;
  platformToWorker: string;
  workerToClient: string;
  slImplication: string;
}

const MODEL_META: readonly ModelMeta[] = [
  {
    short: 'Freelance',
    mode: 'Cloud / Global',
    tone: 'emerald',
    arrangement: 'Project-Based · Time-Based · Retainer',
    entryBar: 'Mid: portfolio & ratings required',
    clientToPlatform: 'Posts scope & funds escrow',
    platformToWorker: 'Matches, rates & takes fee',
    workerToClient: 'Delivers remote files & code',
    slImplication:
      'Highest foreign-exchange upside for Sierra Leonean youth without waiting on local demand, blocked today by costly data, power cuts, and cross-border payment friction.',
  },
  {
    short: 'On-Demand',
    mode: 'Location-Based',
    tone: 'amber',
    arrangement: 'Task-Based · Short-Term Gig',
    entryBar: 'Low: smartphone + physical mobility',
    clientToPlatform: 'Requests ride or delivery',
    platformToWorker: 'Dispatches nearby worker',
    workerToClient: 'Completes in-person service',
    slImplication:
      'Fastest-growing category in African cities (Uber, Bolt, Gozem). Accessible right away in Freetown and regional towns, provided transport safety and fair commission rules hold.',
  },
  {
    short: 'Crowdsourcing',
    mode: 'Cloud / Global',
    tone: 'emerald',
    arrangement: 'Task-Based (Micro-Tasks)',
    entryBar: 'Entry: basic digital literacy',
    clientToPlatform: 'Uploads bulk data/AI batch',
    platformToWorker: 'Splits tasks & pays per unit',
    workerToClient: 'Returns labelled micro-outputs',
    slImplication:
      'Accessible entry rung for first-time digital earners and PWDs working from home, with lower pay per task and high exposure to AI automation.',
  },
  {
    short: 'Talent Agencies',
    mode: 'Cloud / Global',
    tone: 'emerald',
    arrangement: 'Time-Based · Retainer',
    entryBar: 'High: rigorous technical screening',
    clientToPlatform: 'Requests vetted specialist',
    platformToWorker: 'Screens, places & guarantees',
    workerToClient: 'Embeds with remote team',
    slImplication:
      'Vetted placements yield the strongest earnings and highest AI resilience. Meeting international screening standards depends on university hubs and bootcamps at FBC, IPAM, Christex, and iDT Labs.',
  },
  {
    short: 'Creative Content',
    mode: 'Cloud / Global',
    tone: 'emerald',
    arrangement: 'Commission · Royalty',
    entryBar: 'Mid: original portfolio & IP',
    clientToPlatform: 'Licenses or commissions asset',
    platformToWorker: 'Hosts catalog & pays royalty',
    workerToClient: 'Publishes original creative IP',
    slImplication:
      'Aligns with Sierra Leone’s growing music, design, and storytelling talent. Scaling requires IP awareness and reliable international payout channels.',
  },
];

const ROLE_NOTES: Record<RoleId, { title: string; subtitle: string; detail: string }> = {
  platform: {
    title: 'Digital Platform (Intermediary)',
    subtitle: 'Algorithm · Escrow · Ratings · Commission',
    detail:
      'Connects buyers and workers, enforces reputation scores, processes payments, and sets matching rules, without carrying traditional employer liabilities.',
  },
  client: {
    title: 'Client / Requester',
    subtitle: 'Global SMEs · Corporates · Local Consumers',
    detail:
      'Buys flexible, on-demand capacity without fixed payroll overhead, creating cross-border demand for Sierra Leonean talent when trust and payment rails exist.',
  },
  worker: {
    title: 'Gig Worker (Independent Contractor)',
    subtitle: 'Flexible Schedule · Self-Managed Risk',
    detail:
      'Gains flexible income and global market access, but absorbs equipment, data, downtime, and social-protection risks unless national frameworks adapt (such as flexible NASSIT social security).',
  },
};

const EMERALD = '#156144';
const AMBER = '#8A4B08';

export function TriangularContractExplorer({
  platformTypes,
}: {
  platformTypes: readonly PlatformTypeInput[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [pinnedRole, setPinnedRole] = useState<RoleId | null>(null);
  const [hoveredRole, setHoveredRole] = useState<RoleId | null>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const focusedRole = pinnedRole ?? hoveredRole;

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
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncVisibility = () => setTabHidden(document.hidden);
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  const canAutoAdvance =
    inView &&
    !isPaused &&
    !isHovered &&
    focusedRole === null &&
    !tabHidden &&
    !reduced &&
    platformTypes.length > 1;

  useEffect(() => {
    if (!canAutoAdvance) return;
    const id = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setActiveIdx((prev) => (prev + 1) % platformTypes.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [canAutoAdvance, platformTypes.length]);

  const activeModel = platformTypes[activeIdx] ?? platformTypes[0];
  const meta = MODEL_META[activeIdx] ?? MODEL_META[0];
  const accentColor = meta.tone === 'emerald' ? EMERALD : AMBER;
  const nodeRectStyle = {
    transition: reduced
      ? 'none'
      : 'fill 160ms cubic-bezier(0.23, 1, 0.32, 1), stroke 160ms ease, stroke-opacity 160ms ease, stroke-width 160ms ease',
  };
  const nodeTextStyle = {
    transition: reduced ? 'none' : 'fill 160ms ease, fill-opacity 160ms ease',
  };

  return (
    <div ref={wrapRef} className="pt-2">
      {/* Section Header + Explanation stacked directly below */}
      <div className="max-w-3xl">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
          Mechanics of Gig Work
        </div>
        <h3 className="mt-2.5 font-black tracking-[-0.025em] leading-[1.12] text-xl sm:text-2xl">
          How a gig contract works across five platform models.
        </h3>
        <p className="mt-3 font-serif text-base md:text-lg text-foreground/75 leading-relaxed">
          Traditional employment links an employer directly to a worker. Gig platforms sit in the middle across five models: freelance marketplaces for remote projects, location-based apps for rides and delivery, crowdsourcing sites for micro-tasks, vetted agencies for specialist engineers and designers, and creative platforms paying royalties on original work.
        </p>
      </div>

      {/* 5 Platform Model Tabs + Auto-Cycle Control */}
      <div className="mt-6 border-b border-foreground/12 flex flex-wrap items-center justify-between gap-2 pb-2">
        <div
          className="flex flex-wrap gap-x-1.5 sm:gap-x-2 gap-y-1"
          role="tablist"
          aria-label="Five digital platform models"
        >
          {platformTypes.map((item, idx) => {
            const isSel = idx === activeIdx;
            const m = MODEL_META[idx] ?? MODEL_META[0];
            return (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={isSel}
                onClick={() => {
                  setActiveIdx(idx);
                  setPinnedRole(null);
                  setHoveredRole(null);
                  setIsPaused(true);
                }}
                className={`px-2.5 sm:px-3 py-1.5 sm:py-2 text-left transition-soft active:scale-[0.97] cursor-pointer flex items-center gap-1.5 sm:gap-2 ${
                  isSel
                    ? 'bg-accent text-background'
                    : 'text-foreground/65 hover:text-foreground hover:bg-foreground/[0.04]'
                }`}
              >
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    isSel ? 'text-background/90' : 'text-muted'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.11em]">
                  {m.short}
                </span>
              </button>
            );
          })}
        </div>

        {!reduced && (
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-pressed={isPaused}
            aria-label={isPaused ? 'Resume automatic model cycling' : 'Pause automatic model cycling'}
            className="ml-auto px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/60 hover:text-foreground border border-foreground/15 hover:border-foreground/35 transition-soft active:scale-[0.97] cursor-pointer flex items-center gap-2"
          >
            <span
              aria-hidden="true"
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                isPaused ? 'bg-foreground/30' : 'bg-accent'
              }`}
            />
            {isPaused ? 'Resume' : 'Pause'}
          </button>
        )}
      </div>

      {/* Main Split: Compact Simultaneous Diagram + Explanation on Mobile, Side-by-Side on Desktop */}
      <div
        className="mt-4 lg:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-center"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Interactive Figure 1 SVG Triangle */}
        <div className="lg:col-span-7">
          <svg
            viewBox="0 0 640 410"
            className="w-full h-auto max-h-[215px] sm:max-h-[270px] lg:max-h-none mx-auto block select-none"
            role="img"
            aria-label={`Triangular gig contract diagram for ${activeModel.name}`}
          >
            <defs>
              <marker
                id="tri-arrow-accent"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={accentColor} />
              </marker>
              <marker
                id="tri-arrow-ink"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#16130E" fillOpacity="0.65" />
              </marker>
            </defs>

            {/* Subtle structural inner triangle hairline */}
            <polygon
              points="320,84 150,318 490,318"
              fill={accentColor}
              fillOpacity={0.045}
              stroke="#16130E"
              strokeOpacity={0.09}
              strokeWidth={1}
              strokeDasharray="2 4"
            />

            {/* Edge 1: Client (bottom-left) → Platform (top apex) */}
            <path
              d="M 162 288 Q 202 174 282 98"
              fill="none"
              stroke={accentColor}
              strokeWidth={1.75}
              markerEnd="url(#tri-arrow-accent)"
            />
            <text
              x={182}
              y={170}
              textAnchor="end"
              fill={accentColor}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              1 · DEMAND &amp; PAY
            </text>
            <text
              x={182}
              y={186}
              textAnchor="end"
              fill="#16130E"
              fillOpacity={0.75}
              fontSize="11"
              fontFamily="Georgia, serif"
            >
              {meta.clientToPlatform}
            </text>

            {/* Edge 2: Platform (top apex) → Worker (bottom-right) */}
            <path
              d="M 358 98 Q 438 174 478 288"
              fill="none"
              stroke={accentColor}
              strokeWidth={1.75}
              markerEnd="url(#tri-arrow-accent)"
            />
            <text
              x={458}
              y={170}
              textAnchor="start"
              fill={accentColor}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              2 · MATCH &amp; FEE
            </text>
            <text
              x={458}
              y={186}
              textAnchor="start"
              fill="#16130E"
              fillOpacity={0.75}
              fontSize="11"
              fontFamily="Georgia, serif"
            >
              {meta.platformToWorker}
            </text>

            {/* Edge 3: Worker (bottom-right) → Client (bottom-left) */}
            <path
              d="M 418 334 Q 320 366 222 334"
              fill="none"
              stroke="#16130E"
              strokeOpacity={0.55}
              strokeWidth={1.6}
              strokeDasharray="5 4"
              markerEnd="url(#tri-arrow-ink)"
            />
            <text
              x={320}
              y={371}
              textAnchor="middle"
              fill="#16130E"
              fillOpacity={0.55}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              3 · SERVICE DELIVERY
            </text>
            <text
              x={320}
              y={388}
              textAnchor="middle"
              fill="#16130E"
              fillOpacity={0.78}
              fontSize="11.5"
              fontFamily="Georgia, serif"
            >
              {meta.workerToClient}
            </text>

            {/* Center Mode Badge inside triangle */}
            <g transform="translate(320, 226)">
              <circle
                r={54}
                fill="#F4EDE0"
                stroke={accentColor}
                strokeWidth={1.2}
                strokeOpacity={0.35}
              />
              <text
                y={-13}
                textAnchor="middle"
                fill={accentColor}
                fontSize="8.5"
                fontWeight="700"
                letterSpacing="1.2"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                WORK MODE
              </text>
              <text
                y={6}
                textAnchor="middle"
                fill="#16130E"
                fontSize="11.5"
                fontWeight="800"
                fontFamily="system-ui, -apple-system, sans-serif"
              >
                {meta.mode === 'Cloud / Global' ? 'Cloud / Global' : 'Location-Based'}
              </text>
              <text
                y={22}
                textAnchor="middle"
                fill="#16130E"
                fillOpacity={0.55}
                fontSize="8.5"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {meta.mode === 'Cloud / Global' ? 'Exportable FX' : 'Local Urban'}
              </text>
            </g>

            {/* NODE 1 — TOP APEX: DIGITAL PLATFORM */}
            <g
              transform="translate(320, 56)"
              className="cursor-pointer"
              onClick={() => setPinnedRole((r) => (r === 'platform' ? null : 'platform'))}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHoveredRole('platform');
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setHoveredRole((cur) => (cur === 'platform' ? null : cur));
                }
              }}
            >
              <rect
                x={-136}
                y={-34}
                width={272}
                height={66}
                fill={focusedRole === 'platform' ? accentColor : '#F4EDE0'}
                stroke={accentColor}
                strokeWidth={focusedRole === 'platform' ? 2 : 1.5}
                style={nodeRectStyle}
              />
              <text
                y={-13}
                textAnchor="middle"
                fill={focusedRole === 'platform' ? '#F4EDE0' : accentColor}
                fontSize="9"
                fontWeight="700"
                letterSpacing="1.4"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                style={nodeTextStyle}
              >
                DIGITAL PLATFORM
              </text>
              <text
                y={6}
                textAnchor="middle"
                fill={focusedRole === 'platform' ? '#F4EDE0' : '#16130E'}
                fontSize="12.5"
                fontWeight="800"
                fontFamily="system-ui, -apple-system, sans-serif"
                style={nodeTextStyle}
              >
                {activeModel.name}
              </text>
              <text
                y={22}
                textAnchor="middle"
                fill={focusedRole === 'platform' ? '#F4EDE0' : '#16130E'}
                fillOpacity={focusedRole === 'platform' ? 0.85 : 0.55}
                fontSize="9"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                style={nodeTextStyle}
              >
                {activeModel.examples}
              </text>
            </g>

            {/* NODE 2 — BOTTOM LEFT: CLIENT / REQUESTER */}
            <g
              transform="translate(146, 318)"
              className="cursor-pointer"
              onClick={() => setPinnedRole((r) => (r === 'client' ? null : 'client'))}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHoveredRole('client');
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setHoveredRole((cur) => (cur === 'client' ? null : cur));
                }
              }}
            >
              <rect
                x={-88}
                y={-28}
                width={176}
                height={56}
                fill={focusedRole === 'client' ? '#16130E' : '#F4EDE0'}
                stroke="#16130E"
                strokeOpacity={focusedRole === 'client' ? 1 : 0.35}
                strokeWidth={focusedRole === 'client' ? 2 : 1.3}
                style={nodeRectStyle}
              />
              <text
                y={-7}
                textAnchor="middle"
                fill={focusedRole === 'client' ? '#F4EDE0' : '#16130E'}
                fillOpacity={focusedRole === 'client' ? 0.72 : 0.5}
                fontSize="8.5"
                fontWeight="700"
                letterSpacing="1.4"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                style={nodeTextStyle}
              >
                PARTY A · BUYER
              </text>
              <text
                y={10}
                textAnchor="middle"
                fill={focusedRole === 'client' ? '#F4EDE0' : '#16130E'}
                fontSize="12.5"
                fontWeight="800"
                fontFamily="system-ui, -apple-system, sans-serif"
                style={nodeTextStyle}
              >
                Client / Requester
              </text>
            </g>

            {/* NODE 3 — BOTTOM RIGHT: GIG WORKER */}
            <g
              transform="translate(494, 318)"
              className="cursor-pointer"
              onClick={() => setPinnedRole((r) => (r === 'worker' ? null : 'worker'))}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHoveredRole('worker');
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setHoveredRole((cur) => (cur === 'worker' ? null : cur));
                }
              }}
            >
              <rect
                x={-88}
                y={-28}
                width={176}
                height={56}
                fill={focusedRole === 'worker' ? '#16130E' : '#F4EDE0'}
                stroke="#16130E"
                strokeOpacity={focusedRole === 'worker' ? 1 : 0.35}
                strokeWidth={focusedRole === 'worker' ? 2 : 1.3}
                style={nodeRectStyle}
              />
              <text
                y={-7}
                textAnchor="middle"
                fill={focusedRole === 'worker' ? '#F4EDE0' : '#16130E'}
                fillOpacity={focusedRole === 'worker' ? 0.72 : 0.5}
                fontSize="8.5"
                fontWeight="700"
                letterSpacing="1.4"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                style={nodeTextStyle}
              >
                PARTY B · SUPPLIER
              </text>
              <text
                y={10}
                textAnchor="middle"
                fill={focusedRole === 'worker' ? '#F4EDE0' : '#16130E'}
                fontSize="12.5"
                fontWeight="800"
                fontFamily="system-ui, -apple-system, sans-serif"
                style={nodeTextStyle}
              >
                Gig Worker
              </text>
            </g>
          </svg>

          <p className="mt-1 lg:mt-2 text-center font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
            Hover or tap Client, Platform, or Worker to see who carries the risk.
          </p>
        </div>

        {/* Right Editorial Dossier — visible immediately beneath diagram on mobile so both appear together */}
        <div
          key={focusedRole ? `role-${focusedRole}` : `model-${activeIdx}`}
          className="lg:col-span-5 panel-swap border-t lg:border-t-0 lg:border-l border-foreground/15 pt-3.5 lg:pt-0 lg:pl-8"
        >
          {focusedRole ? (
            <div>
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                Triangular Contract Role
              </div>
              <h4 className="mt-1.5 font-black tracking-[-0.03em] text-xl sm:text-2xl text-foreground">
                {ROLE_NOTES[focusedRole].title}
              </h4>
              <div className="mt-1 font-mono text-[11px] text-muted">
                {ROLE_NOTES[focusedRole].subtitle}
              </div>
              <p className="mt-2.5 lg:mt-4 font-serif text-[15.5px] lg:text-[16.5px] leading-[1.55] lg:leading-[1.6] text-foreground/80">
                {ROLE_NOTES[focusedRole].detail}
              </p>
              <button
                type="button"
                onClick={() => {
                  setPinnedRole(null);
                  setHoveredRole(null);
                }}
                className="mt-3 lg:mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent underline underline-offset-4 cursor-pointer"
              >
                ← Back to {activeModel.name}
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                  Model 0{activeIdx + 1} of 0{platformTypes.length}
                </span>
                <span
                  className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: accentColor }}
                >
                  {meta.mode}
                </span>
              </div>

              <h4 className="mt-1.5 lg:mt-2 font-black tracking-[-0.03em] text-xl sm:text-2xl lg:text-[26px] leading-tight text-foreground">
                {activeModel.name}
              </h4>
              <div className="mt-1 font-mono text-[11px] text-muted">
                Examples: {activeModel.examples}
              </div>

              <p className="mt-2.5 lg:mt-4 font-serif text-[15px] lg:text-[16.5px] leading-[1.5] lg:leading-[1.6] text-foreground/80">
                {activeModel.model}
              </p>

              <dl className="mt-3 lg:mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 border-t border-foreground/12">
                <div className="py-2.5 lg:py-3 sm:pr-3 lg:pr-0 border-b border-foreground/12">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                    Typical Contract Pattern
                  </dt>
                  <dd className="mt-0.5 font-mono text-[11px] lg:text-xs font-medium text-foreground/85">
                    {meta.arrangement}
                  </dd>
                </div>
                <div className="py-2.5 lg:py-3 sm:pl-3 lg:pl-0 border-b border-foreground/12">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                    Entry Barrier
                  </dt>
                  <dd className="mt-0.5 font-mono text-[11px] lg:text-xs font-medium text-foreground/85">
                    {meta.entryBar}
                  </dd>
                </div>
                <div className="py-2.5 lg:py-3 sm:col-span-2 lg:col-span-1">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-accent">
                    Sierra Leone Takeaway
                  </dt>
                  <dd className="mt-1 font-serif text-[14px] lg:text-[15px] leading-[1.5] lg:leading-[1.55] text-foreground/75">
                    {meta.slImplication}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
