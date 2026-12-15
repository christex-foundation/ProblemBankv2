'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './AiReadiness.module.css';

// World Bank Statistical Performance Indicators, 2016–2024 (diagnostic Figure 4.1).
const SPI = [46, 49, 54, 53, 52, 59, 60, 61, 60];
const x = (index: number) => 36 + index * 55;
const y = (value: number) => 164 - value * 1.42;

export function StatisticalTrend() {
  const [active, setActive] = useState(SPI.length - 1);
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);

  return (
    <figure className={styles.trendChart} aria-labelledby="spi-title">
      <h3 id="spi-title">Statistical performance, 2016–2024</h3>
      <output className={styles.trendReadout}>
        <span>{2016 + active}</span><strong>{SPI[active]} <small>/ 100</small></strong>
      </output>
      <svg viewBox="0 0 502 189" aria-hidden="true">
        {[0, 25, 50, 75, 100].map((value) => (
          <g key={value}>
            <line x1="36" x2="476" y1={y(value)} y2={y(value)} />
            <text x="30" y={y(value) + 4} textAnchor="end">{value}</text>
          </g>
        ))}
        <path className={styles.trendGuide} d={`M${x(active)} ${y(SPI[active])}V${y(0)}`} />
        <polyline points={SPI.map((value, index) => `${x(index)},${y(value)}`).join(' ')} />
        {SPI.map((value, index) => (
          <circle key={index} cx={x(index)} cy={y(value)} r={index === active ? 6 : 3.5} data-selected={index === active} />
        ))}
        {[0, 4, 8].map((index) => <text key={index} x={x(index)} y="184" textAnchor="middle">{2016 + index}</text>)}
      </svg>
      <fieldset className={styles.trendYears}>
        <legend>{interactive ? 'Explore a year' : 'Year-by-year scores'}</legend>
        {SPI.map((value, index) => (
          <label className={styles.chartChoice} key={index}>
            <input type="radio" name="spi-year" aria-label={`${2016 + index}: ${value}`} defaultChecked={index === SPI.length - 1} disabled={!interactive} onChange={() => setActive(index)} />
            <span>{2016 + index}<strong>{value}</strong></span>
          </label>
        ))}
      </fieldset>
      <figcaption>World Bank Statistical Performance Indicators. The score measures the performance of the country’s statistical system on a 0–100 scale. It is a different measure from AI readiness.</figcaption>
    </figure>
  );
}

// April 2024 plan prices and World Bank income-share estimates (diagnostic Tables 5.1–5.2).
const AFFORDABILITY = [
  { label: 'Average income', one: 1.43, five: 5.38 },
  { label: 'Bottom 40%', one: 3.06, five: 11.47 },
  { label: 'Bottom 20%', one: 3.80, five: 14.23 },
  { label: 'Bottom 10%', one: 4.41, five: 16.53 },
];

export function AffordabilityChart() {
  const plotRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!plotRef.current || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntered(true);
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(plotRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={styles.affordabilityChart} aria-labelledby="plan-chart-title">
      <h3 id="plan-chart-title">The same plan costs more on a lower income</h3>
      <p>Estimated share of monthly income</p>
      <fieldset className={styles.planChoices}>
        <legend>Highlight a data plan</legend>
        {[['both', 'Both plans'], ['one', '1 GB'], ['five', '5 GB']].map(([value, label]) => (
          <label className={styles.chartChoice} key={value}>
            <input type="radio" name="data-plan" value={value} defaultChecked={value === 'both'} />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      <div className={styles.affordabilityPlot} ref={plotRef} data-entered={entered}>
        <div className={styles.chartScale} aria-hidden="true"><span>0%</span><span>5%</span><span>10%</span><span>15%</span><span>20%</span></div>
        {AFFORDABILITY.map(({ label, one, five }, index) => (
          <div key={label} role="group" aria-labelledby={`income-${index}`} className={styles.incomeGroup}>
            <strong id={`income-${index}`}>{label}</strong>
            {([['one', '1 GB', one], ['five', '5 GB', five]] as const).map(([plan, size, value]) => (
              <div key={plan} className={styles.affordabilityRow} data-plan={plan}>
                <span>{size}<span className="sr-only">: </span></span>
                <span className={styles.compareTrack} aria-hidden="true"><span className={styles.compareFill} style={{ width: `${value * 5}%` }} /></span>
                <strong>{value.toFixed(2)}%</strong>
              </div>
            ))}
          </div>
        ))}
      </div>
      <figcaption>Cheapest monthly plans in April 2024: Africell 1 GB, SLE 20 (US$0.94); Orange 5 GB, SLE 75 (US$3.52). Estimates use Tarifica plan prices and World Bank income data. The income groups overlap, and this comparison uses different plans and methods from the ITU’s 2 GB measure.</figcaption>
    </figure>
  );
}

type PeerDatum = { label: string; value: number; display?: string; note?: string };

export function PeerBarChart({
  id,
  title,
  subtitle,
  unit = '',
  decimals = 2,
  data,
  note,
  max,
}: {
  id: string;
  title: string;
  subtitle: string;
  unit?: string;
  decimals?: number;
  data: readonly PeerDatum[];
  note: string;
  max?: number;
}) {
  const limit = max ?? Math.max(...data.map((d) => d.value));
  return (
    <figure className={styles.peerChart} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <p>{subtitle}</p>
      <ul role="list">
        {data.map((d) => (
          <li key={d.label}>
            <span>{d.label}{d.note ? <span className={styles.chartNoteInline}> {d.note}</span> : null}</span>
            <strong>{d.display ?? `${d.value.toFixed(decimals)}${unit}`}</strong>
            <span className={styles.compareTrack} aria-hidden="true">
              <span className={styles.compareFill} style={{ width: `${(d.value / limit) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <figcaption>{note}</figcaption>
    </figure>
  );
}

// World Bank (2026), diagnostic Table 1.1. April 2025 traffic/users.
export function AiUseChart() {
  return (
    <PeerBarChart
      id="ai-use-title"
      title="AI tool use is still rare"
      subtitle="GenAI website visits per internet user, April 2025"
      decimals={2}
      data={[
        { label: 'Sierra Leone', value: 0.01 },
        { label: 'Benin', value: 0.32 },
        { label: 'Ghana', value: 0.27 },
        { label: 'Western and Central Africa', value: 0.30 },
        { label: 'High-income countries', value: 2.58 },
      ]}
      note="World Bank staff calculations based on Semrush, prepared for the Digital Progress and Trends Report 2025. A visit is traffic to a generative AI website; it is not the same as regular active use."
    />
  );
}

// World Bank (2026), diagnostic Table 1.1.
export function ComputeChart() {
  return (
    <PeerBarChart
      id="compute-title"
      title="Local compute capacity is thin"
      subtitle="Secure internet servers per million people, 2024"
      decimals={0}
      data={[
        { label: 'Sierra Leone', value: 11 },
        { label: 'Benin', value: 20 },
        { label: 'Ghana', value: 49 },
        { label: 'Western and Central Africa', value: 64 },
      ]}
      note="World Bank staff calculations based on World Bank WDI, prepared for the Digital Progress and Trends Report 2025. High-income countries averaged 87,824 secure servers per million people (off this scale)."
    />
  );
}

// World Bank (2026), diagnostic Table 1.1.
export function ResearchChart() {
  return (
    <PeerBarChart
      id="research-title"
      title="Local AI research is a small base"
      subtitle="AI research publications, 2000–2024"
      decimals={0}
      data={[
        { label: 'Sierra Leone', value: 22 },
        { label: 'Benin', value: 128 },
        { label: 'Ghana', value: 973 },
      ]}
      max={973}
      note="World Bank staff calculations based on OECD.AI, prepared for the Digital Progress and Trends Report 2025. Publication counts are a rough proxy for research capacity, not a direct measure of usable AI skills."
    />
  );
}
