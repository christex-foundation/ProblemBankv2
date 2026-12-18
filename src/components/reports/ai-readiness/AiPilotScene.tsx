'use client';

import { useEffect, useRef, useState, type ReactElement, type ReactNode, type RefObject } from 'react';
import styles from './AiReadiness.module.css';

type PilotStep = { index: string; title: string; detail: string; note?: string };

// World Bank diagnostic, Box 8.1, printed pp. 66–67 (full-text.txt:4501–4521).
const PILOT_STEPS: PilotStep[] = [
  { index: '01', title: 'Anonymized notes', detail: 'Community health extension workers at EHA Clinics in Kano supplied anonymized patient notes.' },
  { index: '02', title: 'GPT-4 second opinion', detail: 'Text-based guidance on diagnosis and laboratory testing entered the clinical workflow.' },
  { index: '03', title: 'Plausible, but too many tests', detail: 'Recommendations were often clinically plausible, but frequently called for too many laboratory tests, reflecting high-income diagnostic norms.' },
  { index: '04', title: 'Prompt narrowed to the clinic', detail: 'The team limited suggestions to tests actually available in the clinic, emphasizing cost-effectiveness and necessity.' },
  { index: '05', title: 'Fit improved; the limit remained', detail: 'Output became more relevant and practical, but the changes did not fully eliminate inappropriate suggestions and did not establish better patient outcomes.', note: 'Box 8.1 reports no patient-outcome result.' },
];

type SatelliteCase = { figure: string; place: string; title: string; detail: string };

const SATELLITE_CASES: SatelliteCase[] = [
  // Education pilot: full-text.txt:4582–4587.
  { figure: 'MORE THAN 20 SCHOOLS', title: 'EasySTEM', place: 'Education', detail: 'Gamified quizzes and feedback tuned to weak areas. An AI companion for local languages faced translation difficulties.' },
  // Health pilot: full-text.txt:1653–1677. Voice and text percentages are omitted.
  { figure: '3,000 QUESTIONS', title: 'RBC-Mbaza', place: 'Health · Rwanda', detail: "Community health workers' questions in an external evaluation. Text queries were preferred; voice errors were mainly transcription. Evidence for patient outcomes remains limited and mixed." },
  // Procurement pilot: full-text.txt:1625–1650.
  { figure: '100% OF PROCESSES', title: 'ChileCompra', place: 'Procurement', detail: 'Automated monitoring covers all published procurement processes using 15 business rules. The LLM layer came later; the reported results predate it.' },
  // Agriculture pilot: full-text.txt:1594–1614. The comparison with agents and farmers is omitted.
  { figure: '65% CASSAVA DIAGNOSIS ACCURACY', title: 'PlantVillage Nuru', place: 'Crops', detail: 'The 2020 model achieved this accuracy at identifying cassava disease symptoms in an East African field study. Adapting it for local use would require locally representative, labeled crop images.' },
];

// Cost considerations before piloting or scaling: full-text.txt:4480–4488.
const BUDGET_PHASES = [
  {
    index: '01',
    phase: 'Upfront development',
    detail: 'Model training or fine-tuning, and system design.',
  },
  {
    index: '02',
    phase: 'Deployment and rollout',
    detail: 'Getting the tool into real workflows and use.',
  },
  {
    index: '03',
    phase: 'Ongoing maintenance and scaling',
    detail: 'Keeping it usable as demand and context change, including devices, connectivity, compute, and support.',
  },
] as const;

const BUDGET_TESTS = [
  'Do we need AI for this problem, or would a simpler option work?',
  'How often will people actually use it?',
  'Will it improve outcomes for the people it is meant to serve?',
  'What will it cost to keep running over time: devices, internet, compute, and support?',
  'Could the same money improve services more elsewhere, such as hiring another health worker?',
] as const;

const REVEAL_AT = [0.08, 0.20, 0.32, 0.48, 0.66] as const;
const DRAW_END = 0.86;
const READOUT_AT = 0.90;
const NODE_COORDS = [[90, 360], [320, 250], [545, 180], [700, 430], [915, 280]] as const;
const THREAD_PATH = 'M90 360 C210 360 230 250 320 250 S450 180 545 180 S650 430 700 430 S820 280 915 280';
// Cumulative fractions of THREAD_PATH, rounded up so the thread leads each reveal.
const NODE_DISTANCE = [0, .243, .464, .751, 1] as const;

function threadProgress(progress: number, step: number) {
  if (step === REVEAL_AT.length - 1) return 1;
  const fraction = Math.max(0, (progress - REVEAL_AT[step]) / (REVEAL_AT[step + 1] - REVEAL_AT[step]));
  return NODE_DISTANCE[step] + fraction * (NODE_DISTANCE[step + 1] - NODE_DISTANCE[step]);
}

function PilotThread({ progress, activeStep }: { progress: number; activeStep: number }) {
  const gate = .25 + .75 * Math.min(1, Math.max(0, (progress - REVEAL_AT[3]) / .10));
  const limit = Math.min(1, Math.max(0, (progress - .80) / (DRAW_END - .80)));
  return (
    <svg className={styles.sceneSvg} data-scene-thread aria-hidden="true" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet">
      <path d={THREAD_PATH} className={styles.threadBase} />
      <path d={THREAD_PATH} className={styles.threadProgress} data-thread-progress pathLength="1" strokeDasharray="1" strokeDashoffset={1 - threadProgress(progress, activeStep)} />
      {NODE_COORDS.map(([x, y]) => <circle key={x} className={styles.threadAnchor} cx={x} cy={y} r="4" />)}
      <g className={styles.threadArt} transform="translate(90 360)" opacity={progress >= REVEAL_AT[0] ? 1 : 0}>
        <rect x="-32" y="-85" width="62" height="59" rx="2" />
        <rect x="-39" y="-77" width="62" height="59" rx="2" />
        <rect x="-46" y="-69" width="62" height="59" rx="2" />
        <path d="M-34 -54h37m-37 11h37m-37 11h23" />
      </g>
      <g className={styles.threadArt} transform="translate(320 250)" opacity={progress >= REVEAL_AT[1] ? 1 : 0}>
        <rect x="-29" y="20" width="58" height="58" rx="2" />
        <path d="M-17 49h9l5-11 7 22 5-11h8M0 4v16" />
      </g>
      <g className={styles.threadArt} transform="translate(545 180)" opacity={progress >= REVEAL_AT[2] ? 1 : 0}>
        <path d="M-12 20l-48 18m53-13l-42 38m49-35L-24 83M7 28L0 87m15-60l13 53" />
        <path d="M-64 54h96" strokeDasharray="2 7" />
      </g>
      <g className={styles.threadArt} transform={`translate(700 430) scale(${gate} 1)`} opacity={progress >= REVEAL_AT[3] ? 1 : 0}>
        <path d="M-20-42h-19v58h19m40-58h19v58H20M-16-29h32m-32 10H7" />
      </g>
      <g className={styles.threadEvidence} transform="translate(915 280)" opacity={limit}>
        <path d="M17 0h43" strokeDasharray="4 6" />
        <circle cx="68" r="8" />
        <circle cx="68" cy="24" r="8" strokeDasharray="2 4" />
      </g>
    </svg>
  );
}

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
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = track.getBoundingClientRect();
        setProgress(Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight))));
      });
    };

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
    <>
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
                <PilotThread progress={progress} activeStep={activeStep} />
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
              <p className={styles.illustrationNote}>Illustration shows the sequence, not a count of tests or patients.</p>
            </div>
            <p className={`${styles.figureNotes} ${styles.sceneSource}`}>Source: <cite>AI Readiness Diagnostic Sierra Leone</cite>, Box 8.1, pp. 66–67; McPeak et al. (2024), as cited there.</p>
            <div className={styles.readout} data-scene-readout data-revealed={progress >= READOUT_AT}>
              <p className={styles.calloutLabel}>WHAT LOCAL FIT REQUIRED</p>
              <p>Human supervision<br />Contextual calibration<br />Local validation</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function AiPilotCases({ children }: { children: ReactNode }) {
  return (
    <details className={styles.nearbyCases}>
      <summary>
        <h3 id="nearby-title">Other cases, same question</h3>
        <span className={styles.roadmapToggle} aria-hidden="true" />
      </summary>
      <div className={styles.caseGrid}>
        {SATELLITE_CASES.map(({ figure, title, place, detail }) => (
          <div className={styles.caseCard} key={title}>
            <p className={styles.caseFigure} data-case-figure>{figure}</p>
            <h4>{title} · {place}</h4>
            <p>{detail}</p>
          </div>
        ))}
      </div>
      <p className={styles.figureNotes}>Sources: <cite>AI Readiness Diagnostic Sierra Leone</cite>, Box 8.2 and Chapter 2 use-case notes. Figures are from the cited studies, not Sierra Leone pilot results.</p>
      {children}
    </details>
  );
}

export function AiPilotBudget() {
  return (
    <section className={styles.budgetEpilogue} aria-labelledby="budget-title">
      <p className={styles.calloutLabel}>Before you scale</p>
      <div className={styles.budgetIntro}>
        <h3 id="budget-title">Budget the whole tool</h3>
        <p className={styles.budgetLede}>Pilots often fail when the full cost is unclear. Budget the whole lifecycle, then weigh it against the problem and the alternatives.</p>
      </div>

      <div className={styles.budgetGrid}>
        <div className={styles.budgetLedger}>
          <p className={styles.budgetPanelLabel}>Lifecycle costs</p>
          <dl className={styles.budgetPhases}>
            {BUDGET_PHASES.map(({ index, phase, detail }) => (
              <div key={phase} className={styles.budgetPhase} data-budget-phase>
                <dt className={styles.budgetPhaseTitle}>
                  <span className={styles.budgetIndex} aria-hidden="true">{index}</span>
                  <span>{phase}</span>
                </dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.budgetTest}>
          <p className={styles.budgetPanelLabel}>Answer with evidence</p>
          <p className={styles.budgetTestLead}>A cost-benefit check should also ask about opportunity cost.</p>
          <ul className={styles.budgetQuestions}>
            {BUDGET_TESTS.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className={styles.budgetQuestion}>Before piloting: do we need AI, and would the same money improve services more elsewhere?</p>
    </section>
  );
}
