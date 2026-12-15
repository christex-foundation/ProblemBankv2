'use client';

import { useEffect, useRef, useState, type ReactElement, type RefObject } from 'react';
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

const REVEAL_AT = [0.08, 0.20, 0.32, 0.48, 0.66] as const;
const READOUT_AT = 0.90;

function useStaticScene(): boolean {
  const [staticMode, setStaticMode] = useState(true);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce), (height < 720px), (width < 1024px), print');
    const update = () => setStaticMode(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return staticMode;
}

function usePilotProgress(trackRef: RefObject<HTMLDivElement | null>, staticMode: boolean): number {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const track = trackRef.current;
    if (staticMode || !track) return;

    let frame = 0;
    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = track!.getBoundingClientRect();
        setProgress(Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight))));
      });
    }

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [trackRef, staticMode]);
  return staticMode ? 1 : progress;
}

export function AiPilotScene(): ReactElement {
  const trackRef = useRef<HTMLDivElement>(null);
  const staticMode = useStaticScene();
  const progress = usePilotProgress(trackRef, staticMode);
  const activeStep = Math.max(0, REVEAL_AT.findLastIndex((threshold) => progress >= threshold));

  return (
    <section aria-labelledby="pilot-title">
      <div ref={trackRef} className={styles.sceneTrack} data-scene-track data-motion={!staticMode} data-static={staticMode}>
        <div className={styles.sceneStage} data-scene-stage data-active-step={activeStep}>
          <div className={styles.sceneRail}>
            <span className={styles.calloutLabel}>CASE · HEALTH · NIGERIA</span>
            <h3 id="pilot-title">A second opinion had to fit the clinic</h3>
            <p className={styles.sceneLede}>A pilot shows whether a tool fits the work. The Kano case shows how much that takes.</p>
            <p className={styles.sceneStatus} aria-hidden="true">STEP {PILOT_STEPS[activeStep].index} / 05</p>
          </div>
          <div className={styles.sceneCanvas}>
            <div className={styles.sceneDiagram}>
              <ol className={styles.sceneSteps} role="list" aria-label="EHA Clinics pilot sequence">
                {PILOT_STEPS.map(({ index, title, detail, note }, i) => (
                  <li key={index} className={styles.sceneStep} data-scene-step data-node={i + 1} data-index={index} data-revealed={progress >= REVEAL_AT[i]}>
                    <b>{title}</b>
                    <p>{detail}</p>
                    {note && <p className={styles.sceneLimit}>{note}</p>}
                  </li>
                ))}
              </ol>
            </div>
            <div className={styles.readout} data-scene-readout data-revealed={progress >= READOUT_AT}>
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
