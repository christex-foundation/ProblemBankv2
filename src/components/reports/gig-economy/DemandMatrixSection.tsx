'use client';

/**
 * Section 07: Who Is Buying - Demand Map (Table 1, PDF pp. 26-27)
 * Option 01: Zero-Click Feltron / Swiss Grid Skill × Buyer Dot Matrix.
 *
 * Structure (following our calm report rhythm):
 * 1. Zero-click 12 Buyers × 6 Core Services dot matrix + exact hiring platforms
 *    visible directly on every row, with emerald column totals in the footer.
 * 2. One focused plain-English explanation right below the matrix.
 * 3. Collapsible 2-column buyer reference drawer (exact services & hiring drivers)
 *    keeping full MoCTI buyer data available on demand without interrupting story flow.
 */

import { useEffect, useRef, useState } from 'react';
import type { DemandOrg } from '@/data/reports/gig-economy-feasibility';

const SKILL_COLS = [
  'Web & IT',
  'Design & Media',
  'Marketing & SMM',
  'Data & Research',
  'Writing & Grants',
  'Support & Ops',
] as const;

// Strictly derived from each buyer's verbatim Table 1 `services` list (PDF pp. 26–27)
const SKILL_MAP: Record<string, readonly [number, number, number, number, number, number]> = {
  Multinationals: [1, 1, 1, 1, 1, 1],
  SMEs:           [1, 1, 1, 0, 0, 1],
  'NGOs & INGOs': [1, 0, 0, 1, 1, 1],
  Startups:       [1, 0, 1, 0, 0, 1],
  'E-Commerce':   [0, 1, 1, 0, 1, 1],
  'Ad Agencies':  [1, 1, 1, 0, 1, 0],
  Finance:        [0, 0, 0, 1, 0, 1],
  'Gov MDAs':     [1, 0, 0, 1, 1, 1],
  Consulting:     [0, 0, 0, 1, 1, 0],
  Education:      [0, 1, 1, 1, 1, 0],
  Health:         [0, 0, 0, 0, 0, 1],
  'Real Estate':  [0, 1, 0, 0, 0, 1],
};

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function DemandMatrixSection({
  orgs,
}: {
  orgs: readonly DemandOrg[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [mobileSkillIdx, setMobileSkillIdx] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduced(true);
      setInView(true);
      return;
    }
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

  const colTotals = SKILL_COLS.map((_, colIdx) =>
    orgs.reduce((sum, org) => sum + ((SKILL_MAP[org.short]?.[colIdx]) ?? 0), 0),
  );

  const mobileOrgs =
    mobileSkillIdx === null
      ? orgs
      : orgs.filter((org) => (SKILL_MAP[org.short]?.[mobileSkillIdx] ?? 0) === 1);

  return (
    <div ref={wrapRef}>
      {/* Mobile-native zero-horizontal-scroll Skill Filter + Buyer Index */}
      <div className="md:hidden">
        <div
          className="flex flex-wrap gap-1.5 pb-4 border-b border-foreground/15"
          role="tablist"
          aria-label="Filter buyers by skill track"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileSkillIdx === null}
            onClick={() => setMobileSkillIdx(null)}
            className={`min-h-[34px] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] border transition-soft cursor-pointer ${
              mobileSkillIdx === null
                ? 'bg-accent border-accent text-background font-semibold'
                : 'border-foreground/18 text-foreground/75'
            }`}
          >
            All ({orgs.length})
          </button>
          {SKILL_COLS.map((col, idx) => {
            const sel = mobileSkillIdx === idx;
            return (
              <button
                key={`m-skill-${col}`}
                type="button"
                role="tab"
                aria-selected={sel}
                onClick={() => setMobileSkillIdx(sel ? null : idx)}
                className={`min-h-[34px] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] border transition-soft cursor-pointer tabular-nums ${
                  sel
                    ? 'bg-accent border-accent text-background font-semibold'
                    : 'border-foreground/18 text-foreground/75'
                }`}
              >
                {col} · {colTotals[idx]}
              </button>
            );
          })}
        </div>

        <ol className="divide-y divide-foreground/12 border-b border-foreground/20">
          {mobileOrgs.map((org) => {
            const rowSkills = SKILL_MAP[org.short] ?? [0, 0, 0, 0, 0, 0];
            const activeSkills = SKILL_COLS.filter((_, idx) => rowSkills[idx] === 1);
            return (
              <li key={`m-org-${org.org}`} className="py-4">
                <div className="font-bold text-[15px] tracking-[-0.01em] text-foreground leading-snug">
                  {org.org}
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-muted leading-snug">
                  {org.examples}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 bg-accent/10 text-accent font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-2 font-mono text-[10.5px] text-foreground/65 leading-snug">
                  <span className="uppercase tracking-[0.12em] text-muted">Hires via: </span>
                  {org.platforms}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* 1. Desktop Zero-Click 12 Buyers × 6 Core Services Dot Matrix */}
      <div className="hidden md:block overflow-x-auto border-y border-foreground/20">
        <table className="w-full border-collapse min-w-[760px]">
          <thead>
            <tr className="border-b border-foreground/20 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-muted">
              <th className="py-3.5 pr-4 text-left w-[235px]">Buyer Category (12)</th>
              {SKILL_COLS.map((col) => (
                <th key={col} className="py-3.5 px-2 text-center leading-tight">
                  {col}
                </th>
              ))}
              <th className="py-3.5 pl-4 text-left w-[215px]">Where They Hire</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-foreground/12">
            {orgs.map((org, rowIdx) => {
              const rowSkills = SKILL_MAP[org.short] ?? [0, 0, 0, 0, 0, 0];
              return (
                <tr
                  key={org.org}
                  className="transition-colors hover:bg-accent/[0.045]"
                >
                  <td className="py-3.5 pr-4 align-middle">
                    <div className="font-bold text-[14px] tracking-[-0.01em] text-foreground leading-snug">
                      {org.org}
                    </div>
                    <div className="mt-0.5 font-mono text-[9.5px] text-muted leading-snug">
                      {org.examples}
                    </div>
                  </td>

                  {rowSkills.map((active, colIdx) => (
                    <td key={`${org.short}-${colIdx}`} className="py-3.5 px-2 text-center align-middle">
                      {active ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="inline-block h-2.5 w-2.5 rounded-full bg-accent"
                            style={{
                              transform: inView ? 'scale(1)' : 'scale(0.75)',
                              opacity: inView ? 1 : 0,
                              transition: reduced
                                ? 'none'
                                : `transform 420ms ${EASE} ${rowIdx * 30 + colIdx * 20}ms, opacity 420ms ${EASE} ${rowIdx * 30 + colIdx * 20}ms`,
                            }}
                          />
                          <span className="sr-only">
                            {org.org} hires for {SKILL_COLS[colIdx]}
                          </span>
                        </>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="inline-block h-1 w-1 rounded-full bg-foreground/15"
                        />
                      )}
                    </td>
                  ))}

                  <td className="py-3.5 pl-4 align-middle font-mono text-[10.5px] text-foreground/65 leading-snug">
                    {org.platforms}
                  </td>
                </tr>
              );
            })}
          </tbody>

          <tfoot>
            <tr className="border-t border-foreground/20 font-mono text-[10.5px] font-bold tabular-nums">
              <td className="py-3.5 pr-4 text-left uppercase tracking-[0.14em] text-foreground/75">
                Buyers Hiring (out of 12)
              </td>
              {colTotals.map((total, idx) => (
                <td key={SKILL_COLS[idx]} className="py-3.5 px-2 text-center text-accent">
                  {total}/12
                </td>
              ))}
              <td className="py-3.5 pl-4 text-left text-[9.5px] font-normal uppercase tracking-[0.14em] text-muted">
                Source: MoCTI Buyer Demand Analysis
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* 2. Single Focused Plain-English Takeaway directly below */}
      <div className="mt-7 max-w-3xl">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
          Where Local Cohorts Miss Budgets
        </div>
        <h3 className="mt-2 font-bold tracking-[-0.02em] leading-[1.18] text-xl sm:text-2xl text-foreground">
          Training hubs default to Fiverr and Upwork while institutional buyers hire elsewhere.
        </h3>
        <p className="mt-2.5 font-serif text-[16.5px] leading-[1.6] text-foreground/75">
          Small businesses, e-commerce shops, and ad agencies offer the quickest first portfolios on open marketplaces. Meanwhile,{' '}
          <strong className="font-semibold text-foreground">NGOs and multilateral offices</strong> already operating in Sierra Leone (UNICEF, WHO, UNHCR, World Bank, IMF) recruit grant writers, researchers, translators, and web developers through{' '}
          <em>Idealist, Catchafire, ProBono.net, and internal rosters</em>.
        </p>
      </div>

      {/* 3. Collapsible Full Buyer Reference Drawer */}
      <div className="mt-8 border-t border-foreground/15">
        <details className="group py-5">
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/75 hover:text-accent transition-colors">
            <span>View Full Buyer Reference · All 12 Organization Categories</span>
            <span aria-hidden="true" className="text-muted group-open:rotate-45 transition-transform text-base leading-none">
              +
            </span>
          </summary>

          <ol className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-x-10">
            {orgs.map((org, idx) => (
              <li
                key={org.org}
                className="py-4 border-b border-foreground/10 grid grid-cols-[30px_1fr] gap-3 items-baseline"
              >
                <span className="font-mono text-[10.5px] font-semibold tabular-nums text-muted">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="font-bold text-[15px] tracking-[-0.01em] text-foreground">
                    {org.org}
                  </div>
                  <p className="mt-1 font-serif text-[14.5px] leading-[1.52] text-foreground/78">
                    <strong className="font-semibold text-foreground/90">Buys:</strong> {org.services}
                  </p>
                  <p className="mt-0.5 font-serif text-[14px] leading-[1.5] text-foreground/60">
                    <strong className="font-semibold text-foreground/75">Why:</strong> {org.drivers}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </details>
      </div>
    </div>
  );
}
