'use client';

import { useState } from 'react';
import styles from './AiReadiness.module.css';

const THEMES = ['Rules', 'Records', 'Staff', 'Access'] as const;

export type Dependency = {
  theme: typeof THEMES[number];
  action: string;
  outcomes: readonly string[];
  result: string;
};

export function AiDependencyMap({ dependencies }: { dependencies: readonly Dependency[] }) {
  const [selected, setSelected] = useState(dependencies.find((item) => item.theme === 'Access')!);
  const [trace, setTrace] = useState(false);
  const actions = dependencies.filter(({ theme }) => theme === selected.theme);
  const start = (actions.indexOf(selected) + 0.5) * 100 / actions.length;
  const routes = selected.outcomes.map((_, index) => {
    const end = (index + 0.5) * 100 / selected.outcomes.length;
    return `M0 ${start} C47 ${start} 53 ${end} 100 ${end}`;
  });

  function select(item: Dependency, animate: boolean) {
    setSelected(item);
    setTrace(animate);
  }

  return (
    <figure className={styles.dependencyMap} aria-labelledby="dependency-map-caption">
      <figcaption id="dependency-map-caption">Dependency map</figcaption>
      <div className={styles.dependencyFilters} role="group" aria-label="Dependency theme">
        {THEMES.map((theme) => (
          <button key={theme} type="button" aria-pressed={theme === selected.theme}
            onClick={(event) => {
              if (theme !== selected.theme) select(dependencies.find((item) => item.theme === theme)!, event.detail > 0);
            }}>
            {theme}
          </button>
        ))}
      </div>

      <div className={styles.dependencyStage}>
        <p className={styles.dependencyActionLabel} id="dependency-action-label">Choose a prerequisite</p>
        <div className={styles.dependencyActions} role="group" aria-labelledby="dependency-action-label">
          {actions.map((item) => (
            <button key={item.action} type="button" aria-pressed={item === selected}
              onClick={(event) => select(item, event.detail > 0)}>
              {item.action}
            </button>
          ))}
        </div>

        <div className={styles.dependencyRoutes} aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
            {routes.map((route) => <path key={route} d={route} vectorEffect="non-scaling-stroke" />)}
            {trace && (
              <g key={selected.action} className={styles.dependencyTrace}>
                {routes.map((route) => <path key={route} d={route} vectorEffect="non-scaling-stroke" />)}
              </g>
            )}
          </svg>
        </div>

        <div className={styles.dependencyResult} aria-live="polite" aria-atomic="true">
          <p className={styles.dependencyOutcomeLabel}>What depends on it</p>
          <ul className={styles.dependencyOutcomes}>
            {selected.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
          </ul>
          <div className={styles.dependencyReason}>
            <strong>Why it matters</strong>
            <p>{selected.result}</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
