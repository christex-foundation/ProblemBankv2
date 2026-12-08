'use client';

/**
 * Section 07: Who Is Buying - Demand Map (Table 1, PDF pp. 26-27)
 * Option 01: Zero-Click Feltron / Swiss Grid Skill × Buyer Dot Matrix.
 *
 * Structure (following our calm report rhythm):
 * 1. Zero-click 12 Buyers × 6 Core Services dot matrix + exact hiring platforms
 *    visible directly on every row, with emerald column totals in the footer.
 * 2. One focused plain-English explanation right below the matrix.
 * 3. Calm 2-column raw Table 1 reference list (exact services & hiring drivers)
 *    so zero MoCTI data is hidden behind clicks.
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

  const colTotals = SKILL_COLS.map((_, colIdx) =>
    orgs.reduce((sum, org) => sum + ((SKILL_MAP[org.short]?.[colIdx]) ?? 0), 0),
  );

  return (
    <div ref={wrapRef}>
      {/* 1. Zero-Click 12 Buyers × 6 Core Services Dot Matrix */}
      <div className="overflow-x-auto border-y border-foreground/20">
        <table className="w-full border-collapse min-w-[760px]">
          <thead>
            <tr className="border-b border-foreground/20 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-foreground/45">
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
                    <div className="mt-0.5 font-mono text-[9.5px] text-foreground/45 leading-snug">
                      {org.examples}
                    </div>
                  </td>

                  {rowSkills.map((active, colIdx) => (
                    <td key={`${org.short}-${colIdx}`} className="py-3.5 px-2 text-center align-middle">
                      {active ? (
                        <span
                          aria-label={`${org.org} hires for ${SKILL_COLS[colIdx]}`}
                          className="inline-block h-2.5 w-2.5 rounded-full bg-accent"
                          style={{
                            transform: inView ? 'scale(1)' : 'scale(0.2)',
                            opacity: inView ? 1 : 0,
                            transition: `transform 420ms ${EASE} ${rowIdx * 30 + colIdx * 20}ms, opacity 420ms ${EASE} ${rowIdx * 30 + colIdx * 20}ms`,
                          }}
                        />
                      ) : (
                        <span
                          aria-hidden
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
              <td className="py-3.5 pl-4 text-left text-[9.5px] font-normal uppercase tracking-[0.14em] text-foreground/45">
                Source: MoCTI Table 1 (pp. 26–27)
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* 2. Single Focused Plain-English Takeaway directly below */}
      <div className="mt-8 max-w-3xl">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
          Channel Split for Sierra Leonean Talent &amp; Hubs
        </div>
        <h3 className="mt-2 font-black tracking-[-0.025em] leading-[1.15] text-xl sm:text-2xl text-foreground">
          Seven of the 12 buyer groups hire outside open freelance marketplaces.
        </h3>
        <p className="mt-2.5 font-serif text-[16.5px] leading-[1.6] text-foreground/75">
          Table 1 lists{' '}
          <strong className="font-semibold text-foreground">Support &amp; Ops across 9 of 12 buyer categories</strong>{' '}
          and{' '}
          <strong className="font-semibold text-foreground">Writing &amp; Grants across 7 of 12</strong>, while Web &amp; IT, Design &amp; Media, Marketing &amp; SMM, and Data &amp; Research span{' '}
          <strong className="font-semibold text-foreground">6 of 12 each</strong>.{' '}
          <strong className="font-semibold text-foreground">SMEs</strong> recruit on Fiverr, Upwork, and PeoplePerHour;{' '}
          <strong className="font-semibold text-foreground">e-commerce stores and ad agencies</strong> hire across global, regional, and freelance marketplaces.{' '}
          <strong className="font-semibold text-foreground">NGOs &amp; International Agencies</strong> (UNICEF, WHO, UNHCR, World Bank, IMF) recruit through{' '}
          <em>Idealist, Catchafire, ProBono.net, and internal rosters</em> for grant writing, research, translation, data analysis, and web development.
        </p>
      </div>

      {/* 3. Calm Raw Reference List: Exact Table 1 Services & Hiring Drivers */}
      <div className="mt-16 border-t border-foreground/20 pt-8">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/50">
          Raw Reference · Table 1 Exact Services &amp; Hiring Drivers (All 12 Categories)
        </div>

        <ol className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-x-10 border-y border-foreground/12">
          {orgs.map((org, idx) => (
            <li
              key={org.org}
              className="py-4 border-b border-foreground/10 grid grid-cols-[30px_1fr] gap-3 items-baseline"
            >
              <span className="font-mono text-[10.5px] font-semibold tabular-nums text-foreground/35">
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
      </div>
    </div>
  );
}
