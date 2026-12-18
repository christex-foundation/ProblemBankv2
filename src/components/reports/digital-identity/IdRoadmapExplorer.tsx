'use client';

import { useState } from 'react';
import type { RoadmapRecommendation } from '@/data/reports/digital-identity';

interface GoalMeta {
  readonly num: 1 | 2 | 3 | 4;
  readonly short: string;
  readonly title: string;
  readonly count: number;
}

const PRIORITIES = ['All', 'High', 'Medium', 'Low'] as const;
const TIMEFRAMES = ['All', 'Immediate', 'Medium-Term', 'Long-Term'] as const;

/**
 * Section 10 — Interactive 41-Recommendation Filterable Roadmap
 * unifying Table 9 (pp. 65–68) and §5.1–5.4 (pp. 69–72).
 */
export function IdRoadmapExplorer({
  goals,
  recommendations,
  sourceNote,
}: {
  goals: readonly GoalMeta[];
  recommendations: readonly RoadmapRecommendation[];
  sourceNote: string;
}) {
  const [goalFilter, setGoalFilter] = useState<number | 'All'>('All');
  const [priorityFilter, setPriorityFilter] = useState<(typeof PRIORITIES)[number]>('All');
  const [timeFilter, setTimeFilter] = useState<(typeof TIMEFRAMES)[number]>('All');

  const visible = recommendations.filter((rec) => {
    if (goalFilter !== 'All' && rec.goalNum !== goalFilter) return false;
    if (priorityFilter !== 'All' && rec.priority !== priorityFilter) return false;
    if (timeFilter !== 'All' && rec.timeframe !== timeFilter) return false;
    return true;
  });

  const hasFilters =
    goalFilter !== 'All' || priorityFilter !== 'All' || timeFilter !== 'All';

  return (
    <div>
      {/* 4 Strategic Goal Selector Cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 pb-5 border-b border-foreground/15"
        role="tablist"
        aria-label="Filter recommendations by strategic goal"
      >
        <button
          type="button"
          role="tab"
          aria-selected={goalFilter === 'All'}
          onClick={() => setGoalFilter('All')}
          className={`px-3 py-2.5 text-left border transition-soft cursor-pointer ${
            goalFilter === 'All'
              ? 'bg-accent border-accent text-paper'
              : 'border-foreground/18 text-foreground hover:border-foreground/45'
          }`}
        >
          <div
            className={`font-mono text-[9.5px] uppercase tracking-[0.16em] ${
              goalFilter === 'All' ? 'text-paper/80' : 'text-muted'
            }`}
          >
            All Goals
          </div>
          <div className="mt-0.5 font-bold text-[13.5px] tabular-nums">
            {recommendations.length} Actions
          </div>
        </button>

        {goals.map((g) => {
          const sel = goalFilter === g.num;
          return (
            <button
              key={g.num}
              type="button"
              role="tab"
              aria-selected={sel}
              onClick={() => setGoalFilter(sel ? 'All' : g.num)}
              className={`px-3 py-2.5 text-left border transition-soft cursor-pointer ${
                sel
                  ? 'bg-accent border-accent text-paper'
                  : 'border-foreground/18 text-foreground hover:border-foreground/45'
              }`}
            >
              <div
                className={`font-mono text-[9.5px] uppercase tracking-[0.16em] ${
                  sel ? 'text-paper/80' : 'text-accent'
                }`}
              >
                Goal 0{g.num} · {g.count}
              </div>
              <div className="mt-0.5 font-bold text-[13px] leading-snug">
                {g.short}
              </div>
            </button>
          );
        })}
      </div>

      {/* Priority & Timeframe Secondary Filters */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex flex-wrap items-center gap-1">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted mr-1">
              Priority:
            </span>
            {PRIORITIES.map((p) => {
              const sel = priorityFilter === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriorityFilter(p)}
                  className={`min-h-[30px] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] border transition-soft cursor-pointer ${
                    sel
                      ? 'bg-foreground border-foreground text-paper font-semibold'
                      : 'border-foreground/18 text-foreground/75 hover:border-foreground/45'
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted mr-1">
              Horizon:
            </span>
            {TIMEFRAMES.map((t) => {
              const sel = timeFilter === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTimeFilter(t)}
                  className={`min-h-[30px] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] border transition-soft cursor-pointer ${
                    sel
                      ? 'bg-foreground border-foreground text-paper font-semibold'
                      : 'border-foreground/18 text-foreground/75 hover:border-foreground/45'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted tabular-nums">
          <span>
            Showing <strong className="text-foreground">{visible.length}</strong> of{' '}
            {recommendations.length}
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setGoalFilter('All');
                setPriorityFilter('All');
                setTimeFilter('All');
              }}
              className="text-accent underline underline-offset-4 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Recommendations Ledger */}
      {visible.length === 0 ? (
        <div className="mt-6 py-10 border-y border-foreground/15 text-center font-serif text-base text-muted">
          No recommendations match this combination of goal, priority, and horizon.
        </div>
      ) : (
        <ol className="mt-5 divide-y divide-foreground/12 border-y border-foreground/20">
          {visible.map((rec) => {
            const pColor =
              rec.priority === 'High'
                ? '#8E2F22'
                : rec.priority === 'Medium'
                  ? '#8A5A12'
                  : 'rgba(22,19,14,0.6)';
            return (
              <li
                key={rec.num}
                className="py-4 grid grid-cols-1 md:grid-cols-[72px_1fr_190px] gap-2 md:gap-5 items-baseline"
              >
                <div className="flex items-center justify-between md:block">
                  <span className="font-mono text-[11px] font-bold tabular-nums text-accent">
                    REC-{String(rec.num).padStart(2, '0')}
                  </span>
                  <div className="md:hidden flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.1em]">
                    <span style={{ color: pColor }} className="font-bold">
                      {rec.priority}
                    </span>
                    <span className="text-foreground/30">·</span>
                    <span className="text-muted">{rec.timeframe}</span>
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                    Goal 0{rec.goalNum} · {rec.improvementArea}
                  </div>
                  <p className="mt-1 font-serif text-[15px] leading-[1.56] text-foreground/85">
                    {rec.text}
                  </p>
                </div>

                <div className="hidden md:flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.1em] whitespace-nowrap">
                  <span
                    className="px-2 py-0.5 border font-bold"
                    style={{
                      color: pColor,
                      borderColor:
                        rec.priority === 'High'
                          ? 'rgba(142,47,34,0.35)'
                          : 'rgba(22,19,14,0.18)',
                    }}
                  >
                    {rec.priority}
                  </span>
                  <span className="text-muted">{rec.timeframe}</span>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      <p className="mt-3 font-mono text-[10px] leading-relaxed text-muted">
        {sourceNote}
      </p>
    </div>
  );
}
