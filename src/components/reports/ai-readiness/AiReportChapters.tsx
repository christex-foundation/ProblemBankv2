import { AiConnectivity } from './AiConnectivity';
import { AiCompetency } from './AiCompetency';
import { AiComputeScene } from './AiComputeScene';
import { ComputeChart } from './AiEvidenceCharts';
import { AiLanguageExplorer } from './AiLanguageExplorer';
import { AiPilotScene } from './AiPilotScene';
import { AiRoadmap } from './AiRoadmap';
import styles from './AiReadiness.module.css';

export function AiReportChapters() {
  return (
    <>
      <section id="responsible-ai" className={styles.section} aria-labelledby="responsible-ai-title">
        <div className={styles.governance}>
          <div>
            <h2 id="responsible-ai-title">Responsible AI: who is accountable?</h2>
            <p className={styles.governanceLead}>The diagnostic’s “R” runs through every foundation: protect people, and make responsibility clear before scaling a tool.</p>
          </div>
          <div className={styles.evidenceBody}>
            <ul className={styles.governanceList}>
              <li><strong>Clear mandates.</strong> Draft data-governance and protection laws were still moving through the system; coordination across regulators needs to come first.</li>
              <li><strong>Rules in procurement.</strong> Contracts should spell out vendor duties, human review, monitoring, and redress.</li>
              <li><strong>Safeguards in trials.</strong> Pilots need privacy, bias, security, and misuse checks, with sensitive data classified before sharing.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="context" className={styles.section} aria-labelledby="context-title">
        <header className={styles.sectionIntro}>
          <h2 id="context-title">What makes local data usable for AI?</h2>
          <p>Sierra Leone’s broadcasters hold recordings in Krio, Mende, Temne, and other languages. These collections are scattered. A proposed language data library could make them useful for tools like a voice interface for online banking.</p>
        </header>
        <AiLanguageExplorer />
        <p className={styles.recordNote}><strong>Public records need preparation too.</strong> Digitizing health and school records is a start. Agencies also need to check for missing entries and agree on common formats and rules for secure sharing.</p>
      </section>

      <section id="connectivity" className={styles.section} aria-labelledby="connectivity-title">
        <header className={styles.sectionIntro}>
          <h2 id="connectivity-title">Connectivity: what it takes to get online</h2>
          <p>Networks and power matter. So do the price of a phone and the share of income a data plan takes.</p>
        </header>

        <div className={styles.signalGrid} aria-label="Key connectivity signals">
          <div className={styles.signalCard}>
            <span className={styles.signalValue}>28.5%</span>
            <span className={styles.signalLabel}>Adult smartphone ownership</span>
            <p>Global Findex 2025. A phone is the main entry point for most people.</p>
          </div>
          <div className={styles.signalCard}>
            <span className={styles.signalValue}>SLE 300</span>
            <span className={styles.signalLabel}>Cheapest 4G device (Apr 2024)</span>
            <p>About US$14 — roughly 22% of one month’s average income, and 66% for the bottom 10%.</p>
          </div>
          <div className={styles.signalCard}>
            <span className={styles.signalValue}>82%</span>
            <span className={styles.signalLabel}>Population in 4G range</span>
            <p>Coverage is far ahead of actual internet use, showing the gap is also about cost and readiness.</p>
          </div>
        </div>

        <AiConnectivity />
      </section>

      <section id="compute" className={styles.section} aria-labelledby="compute-title">
        <header className={styles.sectionIntro}>
          <h2 id="compute-title">Compute: match capacity to the task</h2>
          <p>Map demand before buying equipment or subsidizing access. Pick the setup that fits the job.</p>
        </header>
        <AiComputeScene />
        <h3>Compute options</h3>
        <dl className={styles.comparisons}>
          <div><dt>Rent cloud capacity</dt><dd>Scale without buying equipment upfront. Budget for recurring charges, data transfer, outages, and vendor lock-in.</dd></div>
          <div><dt>Run small workloads locally</dt><dd>Useful for narrow tasks where connectivity is poor or data must stay on site. Needs reliable power and maintenance.</dd></div>
          <div><dt>Mix local and cloud</dt><dd>Keep sensitive work local and burst to cloud when needed. No frontier-scale national data center required.</dd></div>
        </dl>
        <p className={styles.figureNotes}>Sierra Leone also had no top-500 supercomputing capacity and no notable AI models developed since 1950 in the diagnostic snapshot (Table 1.1) — a sign to focus on adoption and adaptation, not frontier training.</p>
        <ComputeChart />
      </section>

      <section id="competency" className={styles.section} aria-labelledby="competency-title">
        <header className={styles.sectionIntro}>
          <h2 id="competency-title">Competency: skills for the work</h2>
          <p>Build on universities, vocational training, and hubs. Tie training to real jobs and real constraints.</p>
        </header>
        <AiCompetency />
      </section>

      <section id="practice" className={styles.section} aria-labelledby="practice-title">
        <header className={styles.sectionIntro}>
          <h2 id="practice-title">AI in public services: what pilots can teach</h2>
          <p>Choose a specific problem. Compare with simpler options, test with the people doing the work, and plan for support after the pilot.</p>
        </header>

        <AiPilotScene />
      </section>

      <AiRoadmap />
    </>
  );
}
