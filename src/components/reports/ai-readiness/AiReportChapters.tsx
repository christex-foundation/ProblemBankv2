import { AffordabilityChart, StatisticalTrend, AiUseChart, ComputeChart, ResearchChart } from './AiEvidenceCharts';
import { AiRoadmap } from './AiRoadmap';
import styles from './AiReadiness.module.css';

// ITU via World Bank WDI (diagnostic Figure 5.1).
const INTERNET_USE = [
  ['Sierra Leone', 25.1], ['Benin', 34.0], ['Ghana', 72.2],
  ['Western and Central Africa', 41.4], ['High-income countries', 91.7],
] as const;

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
          <h2 id="context-title">Context: data that reflects real lives</h2>
          <p>Better national statistics help. AI still needs usable records and local data that match the task.</p>
        </header>
        <div className={styles.evidenceSpread}>
          <div className={styles.contextBody}>
            <div className={styles.contextBlock}>
              <span className={styles.calloutLabel}>Health and school records</span>
              <h3>Make records usable and shareable</h3>
              <p>Useful data already exists, but many records are incomplete, siloed, or on paper.</p>
              <ol className={styles.contextFlow} aria-label="Steps to make records usable">
                <li>
                  <strong>Digitize</strong>
                  <p>Start with priority records.</p>
                </li>
                <li>
                  <strong>Connect</strong>
                  <p>Use shared identifiers and metadata.</p>
                </li>
                <li>
                  <strong>Set standards</strong>
                  <p>Check quality before sharing or use.</p>
                </li>
              </ol>
            </div>

            <div className={styles.contextBlock}>
              <span className={styles.calloutLabel}>Local language data library</span>
              <h3>Build with language communities</h3>
              <p>Language data should reflect how people actually speak and write, and be built with the people it represents.</p>
              <div className={styles.contextFactGrid} aria-label="Language data library details">
                <div className={styles.contextFact}>
                  <span className={styles.contextFactLabel}>Languages</span>
                  <div className={styles.contextPills}>
                    <span className={styles.contextPill} data-tone="accent">Krio</span>
                    <span className={styles.contextPill} data-tone="accent">Mende</span>
                    <span className={styles.contextPill}>Other local languages</span>
                  </div>
                </div>
                <div className={styles.contextFact}>
                  <span className={styles.contextFactLabel}>Formats</span>
                  <div className={styles.contextPills}>
                    <span className={styles.contextPill}>Text</span>
                    <span className={styles.contextPill}>Audio</span>
                  </div>
                </div>
                <div className={styles.contextFact}>
                  <span className={styles.contextFactLabel}>Built with</span>
                  <ul className={styles.contextValues}>
                    <li>Community consent</li>
                    <li>Fair pay</li>
                    <li>Representative samples</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <StatisticalTrend />
        </div>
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

        <div className={styles.evidenceSpread}>
          <figure className={styles.peerChart} aria-labelledby="internet-use-title">
            <h3 id="internet-use-title">Who uses the internet?</h3>
            <p>Share of individuals, on a 0–100% scale</p>
            <ul role="list">
              {INTERNET_USE.map(([label, value]) => (
                <li key={label}><span>{label}</span><strong>{value.toFixed(1)}%</strong><span className={styles.compareTrack} aria-hidden="true"><span className={styles.compareFill} style={{ width: `${value}%` }} /></span></li>
              ))}
            </ul>
            <figcaption>ITU via World Bank World Development Indicators. Sierra Leone, Benin, and Ghana figures are for 2024. The diagnostic does not specify a reference year for the regional and income-group aggregates in this figure.</figcaption>
          </figure>
          <AiUseChart />
        </div>

        <div className={styles.evidenceSpread}>
          <AffordabilityChart />
          <div className={styles.evidenceBody}>
            <h3>Low prices still bite</h3>
            <p>Sierra Leone’s cheapest 1 GB plan looks competitive regionally, but for the bottom 10% it takes more than three times the income share it takes at the average. Bigger bundles squeeze household budgets faster.</p>
            <h3>Make the connection dependable</h3>
            <p>The report recommends diversifying international links, strengthening domestic internet exchange, and connecting public institutions. Offline-first tools can help where service is unreliable, but they still need devices, updates, and security.</p>
          </div>
        </div>
      </section>

      <section id="compute" className={styles.section} aria-labelledby="compute-title">
        <header className={styles.sectionIntro}>
          <h2 id="compute-title">Compute: match capacity to the task</h2>
          <p>Map demand before buying equipment or subsidizing access. Pick the setup that fits the job.</p>
        </header>
        <div className={styles.evidenceSpread}>
          <ComputeChart />
          <div>
            <dl className={styles.comparisons}>
              <div><dt>Rent cloud capacity</dt><dd>Scale without buying equipment upfront. Budget for recurring charges, data transfer, outages, and vendor lock-in.</dd></div>
              <div><dt>Run small workloads locally</dt><dd>Useful for narrow tasks where connectivity is poor or data must stay on site. Needs reliable power and maintenance.</dd></div>
              <div><dt>Mix local and cloud</dt><dd>Keep sensitive work local and burst to cloud when needed. No frontier-scale national data center required.</dd></div>
            </dl>
            <p className={styles.figureNotes}>Sierra Leone also had no top-500 supercomputing capacity and no notable AI models developed since 1950 in the diagnostic snapshot (Table 1.1) — a sign to focus on adoption and adaptation, not frontier training.</p>
          </div>
        </div>
      </section>

      <section id="competency" className={styles.section} aria-labelledby="competency-title">
        <header className={styles.sectionIntro}>
          <h2 id="competency-title">Competency: skills for the work</h2>
          <p>Build on universities, vocational training, and hubs. Tie training to real jobs and real constraints.</p>
        </header>
        <div className={styles.evidenceSpread}>
          <ResearchChart />
          <dl className={styles.comparisons}>
            <div><dt>Govern AI</dt><dd>Policy and procurement staff need to assess risks, evaluate vendors, protect data, and assign responsibility when things go wrong.</dd></div>
            <div><dt>Use AI</dt><dd>Frontline workers need to check outputs and know when to escalate or override a recommendation.</dd></div>
            <div><dt>Develop and adapt AI</dt><dd>Practical skills in data prep, engineering, evaluation, and deployment, linked to paid work and wider access for women and underserved groups.</dd></div>
          </dl>
        </div>
        <div className={styles.callout}>
          <span className={styles.calloutLabel}>Local example</span>
          <h3>Big Five hackathon</h3>
          <p>About <strong>250 participants</strong> joined beginner and developer tracks: a 10-day bootcamp followed by five weeks of mentoring. Useful practice — but a short program on its own can’t build a national skills pipeline.</p>
        </div>
      </section>

      <section id="practice" className={styles.section} aria-labelledby="practice-title">
        <header className={styles.sectionIntro}>
          <h2 id="practice-title">AI in public services: what pilots can teach</h2>
          <p>Choose a specific problem. Compare with simpler options, test with the people doing the work, and plan for support after the pilot.</p>
        </header>

        <div className={styles.pilotSweep}>
          <article className={styles.pilot}>
            <span className={styles.calloutLabel}>Health · Nigeria</span>
            <h3 id="kano-title">A second opinion for health workers</h3>
            <p>At EHA Clinics in 2024, community health workers used GPT-4 on anonymized notes for diagnosis and lab suggestions.</p>
            <ol className={styles.pilotFlow}>
              <li><strong>First pass</strong><p>Plausible advice, but too many lab tests.</p></li>
              <li><strong>Local fix</strong><p>Restricted suggestions to tests the clinic could run.</p></li>
              <li><strong>Still open</strong><p>Inappropriate suggestions remained; no patient-outcome result.</p></li>
            </ol>
            <p className={styles.figureNotes}>McPeak et al. (2024), cited by the World Bank. Human supervision and local validation stay essential.</p>
          </article>
          <div className={styles.pilotNotes}>
            <div><span className={styles.calloutLabel}>Education · Sierra Leone</span><h3>EasySTEM quizzes</h3><p>More than 20 schools trialed tailored feedback; local-language translation was a sticking point. Higher-education tools in the diagnostic are proposals, not the same pilot.</p></div>
            <div><span className={styles.calloutLabel}>Cross-sector examples</span><h3>Where to look next</h3><p>Rwanda’s RBC-Mbaza (health guidance), ChileCompra (procurement monitoring), and PlantVillage Nuru (crop diagnosis) all need local validation before use here.</p></div>
          </div>
        </div>

        <div className={styles.costStrip}>
          <span className={styles.costStripTitle}>Budget the whole tool, not just the model</span>
          <ul role="list">
            <li>Devices</li><li>Connectivity</li><li>Compute</li><li>Data prep</li>
            <li>Licensing</li><li>Staff time</li><li>Maintenance</li><li>Security</li><li>Exit plan</li>
          </ul>
          <p>Predictive AI finds patterns in structured data; generative AI creates content and can be confidently wrong. Both need local evaluation and a clear owner. Ask whether the same money would improve services more if spent elsewhere.</p>
        </div>
      </section>

      <AiRoadmap />
    </>
  );
}
