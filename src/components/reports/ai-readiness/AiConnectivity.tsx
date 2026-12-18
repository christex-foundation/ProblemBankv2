import type { ReactNode } from 'react';
import { AiSignalSteps } from './AiSignalSteps';
import styles from './AiConnectivity.module.css';

// Tarifica prices and World Bank income-share estimates, diagnostic tables 5.1–5.2.
const incomes = [
  { label: 'Average income', one: 1.43, five: 5.38 },
  { label: 'Bottom 40%', one: 3.06, five: 11.47 },
  { label: 'Bottom 20%', one: 3.80, five: 14.23 },
  { label: 'Bottom 10%', one: 4.41, five: 16.53 },
];

// Diagnostic Figure 5.1 (internet use) and Table 1.1 (GenAI traffic).
const benchmarks = [
  ['Sierra Leone', 25.1, 0.01],
  ['Benin', 34.0, 0.32],
  ['Ghana', 72.2, 0.27],
  ['Western and Central Africa', 41.4, 0.30],
  ['High-income countries', 91.7, 2.58],
] as const;

export function AiConnectivity({ children }: { children: ReactNode }) {
  return (
    <div className={styles.story}>
      <figure className={styles.scene} aria-labelledby="connectivity-scene-title">
        <header>
          <h3 id="connectivity-scene-title">Follow the signal.</h3>
          <p>Imagine a health worker opening an online tool at a rural clinic. Three things have to go right before the tool can answer.</p>
        </header>
        <AiSignalSteps>
          <li>
            <svg viewBox="0 0 240 158" aria-hidden="true">
              <path className={styles.ground} d="M0 131h240M0 140h58m69 0h113M14 131l38-31 36 31m68 0 41-42 43 42" />
              <path className={styles.structure} d="M91 131l29-87 29 87m-45-40h32m-41 26h50m-42-25 40 25m-6-25-40 25m18-54h10" />
              <path className={styles.signal} d="M107 54a18 18 0 0 1 0-26m26 0a18 18 0 0 1 0 26M95 65a34 34 0 0 1 0-48m50 0a34 34 0 0 1 0 48" />
              <path className={styles.toPhone} d="M153 41h87" />
              <circle className={styles.node} cx="120" cy="41" r="5" />
            </svg>
            <div><h4>A network reaches the clinic</h4><p>A coverage map shows where a signal can reach. Test whether the connection holds at the clinic, including during busy hours.</p></div>
          </li>
          <li>
            <svg viewBox="0 0 240 158" aria-hidden="true">
              <path className={styles.ground} d="M0 131h240M0 140h89m63 0h88" />
              <path className={styles.toPhone} d="M0 41h82" />
              <path className={styles.toClinic} d="M158 41h82" />
              <rect className={styles.structure} x="86" y="16" width="68" height="115" rx="9" />
              <path className={styles.structure} d="M86 113h68M111 24h18m-13 98h8M99 98h42M99 89h20" />
              <path className={styles.signal} d="M102 56q18-17 36 0m-30 7q12-10 24 0m-19 7q7-5 14 0" />
              <circle className={styles.node} cx="120" cy="76" r="2.5" />
            </svg>
            <div><h4>The device and data are affordable</h4><p>Try the tool on the phone staff already use. Measure how much prepaid data one shift takes.</p></div>
          </li>
          <li>
            <svg viewBox="0 0 240 158" aria-hidden="true">
              <path className={styles.ground} d="M0 131h240M0 140h240M176 131v-24m-16 2 16-27 16 27z" />
              <path className={styles.toClinic} d="M0 41h70l22 28h27" />
              <path className={styles.structure} d="M47 86l65-39 65 39H47zm13 0v45m103-45v45m-71 0v-28h24v28m14-28h19v15h-19z" />
              <path className={styles.power} d="M150 30h42l-9 20h-42zm12 0-9 20m21-20-9 20m-20-10h42m-22 10v10" />
              <circle className={styles.node} cx="120" cy="69" r="4" />
            </svg>
            <div><h4>The service survives an outage</h4><p>Check power and decide what staff can still do offline. Plan how the device will get updates and sync records when it reconnects.</p></div>
          </li>
        </AiSignalSteps>
        <figcaption>Illustrative scene, not a deployed pilot. Based on the World Bank diagnostic’s connectivity findings.</figcaption>
      </figure>

      {children}

      <div className={styles.takeaway}>
        <h3>How the network connects</h3>
        <p><strong>International connection (ACE cable) → domestic fibre backbone → local networks and services.</strong></p>
        <p>The internet exchange lets providers exchange local traffic locally. In the report’s snapshot, SL-IXP existed but was not fully operational. International capacity relied heavily on ACE; satellite service had launched, while another submarine cable was planned. Additional routes can help connections withstand disruption.</p>
      </div>
      <div className={styles.charts}>
        <figure className={styles.gap} aria-labelledby="connectivity-gap-title">
          <h3 id="connectivity-gap-title">Most offline adults already live in range</h3>
          <svg className={styles.people} viewBox="0 0 303 118" aria-hidden="true">
            <defs>
              <g id="connectivity-person"><circle cx="6" cy="4" r="3" /><path d="M1 16v-2a5 5 0 0 1 10 0v2z" /></g>
            </defs>
            {Array.from({ length: 50 }, (_, i) => (
              <use key={i} href="#connectivity-person" x={(i % 10) * 32 + 1} y={Math.floor(i / 10) * 25 + 1} className={i < 47 ? styles.inRange : styles.outOfRange} />
            ))}
          </svg>
          <dl className={styles.gapKey}>
            <div><dt>Live in range and don’t use the internet</dt><dd>3.29 million adults</dd></div>
            <div><dt>Live outside network coverage</dt><dd>210,000 adults</dd></div>
          </dl>
          <figcaption>Each figure represents about 70,000 adults. World Bank estimates from Global Findex 2025 use a different population base and coverage measure from the 4G figure in the opening chart.</figcaption>
        </figure>

        <figure className={styles.budget} aria-labelledby="connectivity-budget-title">
          <h3 id="connectivity-budget-title">The same data bundle takes a bigger bite</h3>
          <p>Estimated share of monthly income</p>
          <ul className={styles.planKey} role="list">
            <li><strong>1 GB</strong> · Africell, SLE 20</li>
            <li><strong>5 GB</strong> · Two Orange 2.5 GB bundles, SLE 75 total</li>
          </ul>
          <div className={styles.ticks} aria-hidden="true"><span>0%</span><span>5%</span><span>10%</span><span>15%</span><span>20%</span></div>
          <ul className={styles.incomePlot} role="list">
            {incomes.map(({ label, one, five }) => (
              <li key={label}>
                <div><strong>{label}</strong><span><span className="sr-only">1 GB: </span>{one.toFixed(2)}%</span><span><span className="sr-only">5 GB: </span>{five.toFixed(2)}%</span></div>
                <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                  <path className={styles.grid} d="M0 0v10M25 0v10M50 0v10M75 0v10M100 0v10" />
                  <path className={styles.join} d={`M${one * 5} 5H${five * 5}`} />
                  <path className={styles.one} d={`M${one * 5} 5h0`} />
                  <path className={styles.five} d={`M${five * 5} 5h0`} />
                </svg>
              </li>
            ))}
          </ul>
          <figcaption>Cheapest plans in April 2024, from Tarifica and World Bank income data. The income groups overlap. The ITU’s 2 GB measure uses a different method.</figcaption>
        </figure>
      </div>

      <p className={styles.takeaway}><strong>Build for the connection people have.</strong> Try SMS, voice, or offline tools where the task allows. Connect schools, clinics, and local developers to dependable broadband and power. The diagnostic also recommends adding international routes and strengthening local internet exchange.</p>
      <figure className={styles.benchmarks} aria-labelledby="connectivity-benchmarks-title">
        <h3 id="connectivity-benchmarks-title">How Sierra Leone compares</h3>
        <p>About one in four people in Sierra Leone used the internet in 2024. Traffic to generative AI sites was also low in April 2025, even when measured per internet user.</p>
        <div className={styles.benchmarkHeader}>
          <div><strong>Internet use</strong><span>Share of individuals · 0–100%</span></div>
          <div><strong>Generative AI traffic</strong><span>Website visits per internet user · 0–3</span></div>
        </div>
        <ul role="list">
          {benchmarks.map(([label, internet, visits]) => (
            <li key={label} className={styles.benchmarkRow}>
              <strong>{label}</strong>
              <div>
                <span><span className="sr-only">Internet use: </span>{internet.toFixed(1)}%</span>
                <span className={styles.benchmarkTrack} aria-hidden="true"><span style={{ width: `${internet}%` }} /></span>
              </div>
              <div>
                <span><span className="sr-only">Generative AI website visits per internet user: </span>{visits.toFixed(2)}</span>
                <span className={styles.benchmarkTrack} aria-hidden="true"><span style={{ width: `${visits / 3 * 100}%` }} /></span>
              </div>
            </li>
          ))}
        </ul>
        <figcaption>
          <p><strong>Internet use:</strong> ITU via World Bank World Development Indicators. Country figures are for 2024; the diagnostic does not give reference years for the aggregates.</p>
          <p><strong>Generative AI traffic:</strong> World Bank calculations using Semrush, April 2025. Website visits measure traffic; they do not measure regular use.</p>
        </figcaption>
      </figure>
    </div>
  );
}
