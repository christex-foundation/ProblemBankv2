import styles from './AiReadiness.module.css';

type PeerDatum = { label: string; value: number; display?: string; note?: string };

export function PeerBarChart({
  id,
  title,
  subtitle,
  unit = '',
  decimals = 2,
  data,
  caveat,
  note,
  max,
}: {
  id: string;
  title: string;
  subtitle: string;
  unit?: string;
  decimals?: number;
  data: readonly PeerDatum[];
  caveat: string;
  note: string;
  max?: number;
}) {
  const limit = max ?? Math.max(...data.map((d) => d.value));
  return (
    <figure className={styles.peerChart} aria-labelledby={id}>
      <header>
        <h3 id={id}>{title}</h3>
        <p>{subtitle}</p>
        <strong>{caveat}</strong>
      </header>
      <ul role="list">
        {data.map((d) => (
          <li key={d.label}>
            <span>{d.label}{d.note ? <span className={styles.chartNoteInline}> {d.note}</span> : null}</span>
            <span className={styles.compareTrack} aria-hidden="true">
              <span className={styles.compareFill} style={{ width: `${(d.value / limit) * 100}%` }} />
            </span>
            <strong>{d.display ?? `${d.value.toFixed(decimals)}${unit}`}</strong>
          </li>
        ))}
      </ul>
      <figcaption>{note}</figcaption>
    </figure>
  );
}

// World Bank (2026), diagnostic Table 1.1.
export function ComputeChart() {
  return (
    <PeerBarChart
      id="compute-chart-title"
      title="Secure internet servers"
      subtitle="Per million people, 2024"
      decimals={0}
      data={[
        { label: 'Sierra Leone', value: 11 },
        { label: 'Benin', value: 20 },
        { label: 'Ghana', value: 49 },
        { label: 'Western and Central Africa', value: 64 },
      ]}
      caveat="This indicator does not measure AI processing power."
      note="World Bank staff calculations based on World Bank WDI, prepared for the Digital Progress and Trends Report 2025. High-income countries averaged 87,824 secure servers per million people (off this scale)."
    />
  );
}
