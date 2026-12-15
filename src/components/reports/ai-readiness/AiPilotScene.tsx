import type { ReactElement } from 'react';
import styles from './AiReadiness.module.css';

type PilotStep = { index: string; title: string; detail: string; note?: string };

// full-text.txt:4501–4521, Box 8.1, printed pp. 66–67 (N1–N8).
const PILOT_STEPS: PilotStep[] = [
  { index: '01', title: 'Anonymized notes', detail: 'Community health extension workers at EHA Clinics in Kano supplied anonymized patient notes.' },
  { index: '02', title: 'GPT-4 second opinion', detail: 'Text-based guidance on diagnosis and laboratory testing entered the clinical workflow.' },
  { index: '03', title: 'Plausible, but too many tests', detail: 'Recommendations were often clinically plausible, but frequently called for too many laboratory tests, reflecting high-income diagnostic norms.' },
  { index: '04', title: 'Prompt narrowed to the clinic', detail: 'The team limited suggestions to tests actually available in the clinic, emphasizing cost-effectiveness and necessity.' },
  { index: '05', title: 'Fit improved; the limit remained', detail: 'Output became more relevant and practical, but the changes did not fully eliminate inappropriate suggestions and did not establish better patient outcomes.', note: 'Box 8.1 reports no patient-outcome result.' },
];

export function AiPilotScene(): ReactElement {
  return (
    <section aria-labelledby="pilot-title">
      <div className={styles.sceneTrack} data-scene-track data-motion="false">
        <div className={styles.sceneStage} data-scene-stage data-active-step="0">
          <div className={styles.sceneRail}>
            <span className={styles.calloutLabel}>CASE · HEALTH · NIGERIA</span>
            <h3 id="pilot-title">A second opinion had to fit the clinic</h3>
            <p className={styles.sceneLede}>A pilot shows whether a tool fits the work. The Kano case shows how much that takes.</p>
            <p className={styles.sceneStatus} aria-hidden="true">STEP 01 / 05</p>
          </div>
          <div className={styles.sceneCanvas}>
            <div className={styles.sceneDiagram}>
              <ol className={styles.sceneSteps} role="list" aria-label="EHA Clinics pilot sequence">
                {PILOT_STEPS.map(({ index, title, detail, note }, i) => (
                  <li key={index} className={styles.sceneStep} data-scene-step data-node={i + 1} data-index={index}>
                    <b>{title}</b>
                    <p>{detail}</p>
                    {note && <p className={styles.sceneLimit}>{note}</p>}
                  </li>
                ))}
              </ol>
            </div>
            <div className={styles.readout} data-scene-readout>
              <p className={styles.calloutLabel}>WHAT LOCAL FIT REQUIRED</p>
              <p>Human supervision<br />Contextual calibration<br />Local validation</p>
            </div>
          </div>
          <p className={`${styles.figureNotes} ${styles.sceneSource}`}>Source: <cite>AI Readiness Diagnostic Sierra Leone</cite>, Box 8.1, pp. 66–67; McPeak et al. (2024), as cited there.</p>
        </div>
      </div>
    </section>
  );
}
