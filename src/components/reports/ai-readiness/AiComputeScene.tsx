import styles from './AiComputeScene.module.css';

export function AiComputeScene() {
  return (
    <figure className={styles.scene} aria-labelledby="compute-scene-title">
      <h3 id="compute-scene-title">From the field to the GPU</h3>
      <ol className={styles.steps} role="list">
        <li>
          <svg viewBox="0 0 240 108" aria-hidden="true">
            <path className={styles.field} d="M0 79Q63 61 120 80T240 76V108H0Z" />
            <path className={styles.furrow} d="M0 94Q70 74 126 93T240 88" />
            <path fill="var(--sage)" d="M63 96Q31 62 84 43Q96 80 63 96Z" />
            <path className={styles.furrow} d="M56 104 76 60" />
            <rect className={styles.phone} x="128" y="12" width="47" height="80" rx="7" />
            <path className={styles.signal} d="M136 36v-8h8m15 0h8v8m0 17v8h-8m-15 0h-8v-8" />
            <path fill="var(--sage)" d="M145 53Q139 37 160 35Q160 52 145 53Z" />
            <path className={styles.furrow} d="m144 55 10-13" />
            <path className={styles.ink} d="M147 81h9" />
          </svg>
          <div><span>01 · Use</span><strong>Diagnose offline</strong><p>A farmer photographs a leaf. The model runs on the phone, even without a signal.</p></div>
        </li>
        <li>
          <svg viewBox="0 0 240 108" aria-hidden="true">
            <path className={styles.signal} strokeDasharray="3 5" d="M28 54h56m72 0h56" />
            <path className={styles.signal} d="m204 47 8 7-8 7" />
            <rect className={styles.phone} x="84" y="22" width="72" height="64" rx="5" />
            <rect fill="var(--accent)" x="99" y="38" width="42" height="32" rx="2" />
            <path className={styles.ink} d="M109 16v10m11-10v10m11-10v10m-22 56v10m11-10v10m11-10v10" />
            <text x="120" y="59" fill="var(--paper)" textAnchor="middle" fontFamily="monospace" fontSize="13">GPU</text>
          </svg>
          <div><span>02 · Adapt if needed</span><strong>Use GPU time</strong><p>If the model struggles with local crops, the team can fine-tune it using more powerful hardware.</p></div>
        </li>
        <li>
          <svg viewBox="0 0 240 108" aria-hidden="true">
            <path className={styles.field} d="M0 79Q63 61 120 80T240 76V108H0Z" />
            <path className={styles.furrow} d="M0 94Q70 74 126 93T240 88" />
            <rect className={styles.phone} x="98" y="12" width="47" height="80" rx="7" />
            <circle cx="121.5" cy="45" r="13" fill="var(--sage)" />
            <path fill="none" stroke="var(--paper)" strokeWidth="2" d="m115 45 5 5 9-10" />
            <path className={styles.ink} d="M117 81h9" />
            <path className={styles.signal} d="M59 40q9-12 29-7m-5-7 5 7-8 4" />
          </svg>
          <div><span>03 · Redeploy</span><strong>Return to the phone</strong><p>Once installed, the updated model still works offline.</p></div>
        </li>
      </ol>
      <figcaption>PlantVillage Nuru identifies crop diseases in Kenya and Tanzania. The World Bank diagnostic uses it to illustrate when adapting an offline tool could require extra compute.</figcaption>
    </figure>
  );
}
