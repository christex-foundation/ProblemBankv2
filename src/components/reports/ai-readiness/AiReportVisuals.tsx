import { SL_DISTRICTS } from '@/data/reports/sierra-leone-map';
import styles from './AiReadiness.module.css';

export function ReadinessLandscape() {
  return (
    <figure className={styles.landscape}>
      <svg viewBox="0 0 640 490" role="img" aria-labelledby="landscape-title landscape-desc">
        <title id="landscape-title">A connected foundation for Sierra Leone’s AI future</title>
        <desc id="landscape-desc">A map of Sierra Leone connects conceptually to local data, connectivity, skills, and public services. Connections are illustrative, not locations of deployed infrastructure.</desc>
        <circle cx="320" cy="247" r="200" fill="#eaf2e8" />
        <circle cx="320" cy="247" r="172" fill="none" stroke="#c4d9ca" strokeDasharray="3 9" />
        <path d="M29 389c65-24 79 19 126 0M12 406c71-24 97 18 146 0M26 423c56-19 90 14 125 0" fill="none" stroke="#c6dce0" strokeWidth="2" />
        <g transform="translate(166 83) scale(.76)">
          {SL_DISTRICTS.map((district) => <path key={district.id} d={district.d} fill="#b8d1ae" stroke="#eef5e9" strokeWidth="2" />)}
        </g>
        <g className={styles.dataRoutes} fill="none" stroke="#345fcd" strokeWidth="2" strokeDasharray="5 6">
          <path d="M160 128h72q24 0 24 24v67M447 101h-47q-24 0-24 24v94M487 330h-65q-24 0-24-24v-28M169 349h60q24 0 24-24v-43" />
        </g>
        <g fill="#f7faf4" stroke="#294d40" strokeWidth="2" strokeLinejoin="round">
          <rect x="94" y="79" width="91" height="81" rx="12" />
          <path d="m119 142 21-48 21 48M128 124h24M133 112h14" fill="#deebd4" />
          <circle cx="140" cy="98" r="4" fill="#345fcd" stroke="none" />
          <path d="M125 91a22 22 0 0 0 0 19m30-19a22 22 0 0 1 0 19" fill="none" stroke="#345fcd" />
          <rect x="419" y="58" width="95" height="82" rx="12" />
          <path d="m431 91 36-16 36 16-36 17-36-17Zm12 7v18c15 9 33 0 33 0V99M501 92v22" fill="#dfe9fb" />
          <rect x="462" y="289" width="99" height="83" rx="12" />
          <path d="M478 353v-38h65v38M491 315v-12h39v12M503 353v-17h13v17" fill="#f0dfcf" />
          <path d="M511 314v13m-6-6h12" stroke="#a9563e" />
          <rect x="84" y="310" width="99" height="84" rx="12" />
          <ellipse cx="134" cy="334" rx="23" ry="9" fill="#f3e7ae" />
          <path d="M111 334v34c0 12 46 12 46 0v-34M111 350c0 12 46 12 46 0" fill="none" />
        </g>
        <g fontFamily="inherit" fontSize="13" fontWeight="600" fill="#244638" textAnchor="middle">
          <text x="140" y="182">Connectivity</text><text x="467" y="162">Skills</text>
          <text x="512" y="395">Public services</text><text x="134" y="417">Local data</text>
        </g>
        <rect x="247" y="217" width="143" height="60" rx="10" fill="#173e35" />
        <text x="318" y="243" textAnchor="middle" fill="#e9f2e2" fontFamily="inherit" fontSize="12">A people-centered</text>
        <text x="318" y="263" textAnchor="middle" fill="#d5eb8b" fontFamily="inherit" fontSize="17" fontWeight="700">AI future</text>
        <g fill="#345fcd" stroke="#f7faf4" strokeWidth="3"><circle cx="256" cy="219" r="5" /><circle cx="376" cy="219" r="5" /><circle cx="398" cy="278" r="5" /><circle cx="253" cy="282" r="5" /></g>
        <g transform="translate(391 419)"><rect width="210" height="35" rx="17" fill="#fff" /><circle cx="19" cy="17" r="4" fill="#577c38" /><text x="31" y="22" fill="#244638" fontFamily="inherit" fontSize="11">Start small. Build foundations.</text></g>
      </svg>
      <figcaption>
        <span className={styles.landscapeKey}>Connectivity, skills, public services, and local data support a people-centered AI future. <strong>Start small. Build foundations.</strong></span>
        Conceptual connections, not deployment locations.
      </figcaption>
    </figure>
  );
}

export function AccessChart() {
  return (
    <figure className={styles.accessChart} aria-label="4G population coverage: approximately 82 percent. Internet use: 25.1 percent. Both indicators refer to 2024; they are not a tracked cohort.">
      <div className={styles.populationComparison}>
        {[
          { label: 'Within 4G coverage', value: 82, display: '≈82%', className: styles.coveragePopulation },
          { label: 'Using the internet', value: 25.1, display: '25.1%', className: styles.internetPopulation },
        ].map((indicator) => (
          <div key={indicator.label} className={indicator.className}>
            <div className={styles.populationLabel}><span>{indicator.label}</span><span>2024</span></div>
            <strong className={styles.populationValue}>{indicator.display}</strong>
            <svg viewBox="0 0 398 92" aria-hidden="true" className={styles.populationGrid}>
              {Array.from({ length: 100 }, (_, index) => {
                const x = index % 20 * 20;
                const y = Math.floor(index / 20) * 20;
                const share = Math.max(0, Math.min(1, indicator.value - index));
                return <g key={index}><rect x={x} y={y} width="12" height="12" className={styles.populationEmpty} /><rect x={x} y={y} width={12 * share} height="12" fill="currentColor" /></g>;
              })}
            </svg>
          </div>
        ))}
      </div>
      <figcaption>Each full square represents 1% of the population; the final filled square may be partial. Separate indicators, not a tracked group.</figcaption>
    </figure>
  );
}
