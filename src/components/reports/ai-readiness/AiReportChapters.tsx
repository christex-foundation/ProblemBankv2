import { AiConnectivity } from './AiConnectivity';
import { AiCompetency } from './AiCompetency';
import { AiComputeScene } from './AiComputeScene';
import { ComputeChart } from './AiEvidenceCharts';
import { AiLanguageExplorer } from './AiLanguageExplorer';
import { AccessChart } from './AiReportVisuals';
import { AiPathwayExplorer } from './AiPathwayExplorer';
import { AiPilotScene } from './AiPilotScene';
import { AiRoadmap } from './AiRoadmap';
import styles from './AiReadiness.module.css';

export function AiReportChapters() {
  return (
    <>
      <section id="connectivity" className={styles.section} aria-labelledby="connectivity-title">
        <header className={styles.sectionIntro}>
          <h2 id="connectivity-title">Can people actually use it?</h2>
          <p>About four in five people live within 4G coverage, but only one in four uses the internet. Reaching a signal is only the start: devices, data, power and skills determine who can use a service.</p>
        </header>
        <aside className={styles.evidence} aria-labelledby="framework-title">
          <h3 id="framework-title">A framework for reading the evidence</h3>
          <p>The World Bank’s 4Cs+R framework connects four foundations for useful AI: can people reach it, does it fit local information, can it run reliably, and can people use and check it?</p>
          <dl className={styles.comparisons}>
            <div><dt>Context</dt><dd>Quality data that reflects local needs and languages.</dd></div>
            <div><dt>Connectivity</dt><dd>Reliable networks, power, and affordable devices.</dd></div>
            <div><dt>Compute</dt><dd>Affordable processing power, locally or in the cloud.</dd></div>
            <div><dt>Competency</dt><dd>People with the skills to use, adapt, and govern AI.</dd></div>
          </dl>
          <p>Responsible AI underpins all four: protect privacy, manage bias and security risks, hold institutions accountable, and involve affected communities.</p>
        </aside>
        <AccessChart />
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
            <span className={styles.signalValue}>36%</span>
            <span className={styles.signalLabel}>Population with electricity access (2025)</span>
            <p>The National Energy Compact under Mission 300 targets nearly 80% access by 2030.</p>
          </div>
        </div>
        <AiConnectivity />
        <p className={styles.recordNote}>Affordable, reliable access gets people to the tool. Relevant information and capable staff determine whether it can help them.</p>
      </section>

      <section id="pathways" className={styles.section} aria-labelledby="pathway-title">
        <AiPathwayExplorer />
        <p className={styles.recordNote}>Using an existing tool reduces the work of building it. People still need affordable access before it can become an everyday service.</p>
      </section>

      <section id="local-fit" className={styles.section} aria-labelledby="local-fit-title">
        <header className={styles.sectionIntro}>
          <h2 id="local-fit-title">Will it fit local information and everyday work?</h2>
          <p>A tool needs local languages and usable records, people who can check its work, and enough processing power to run reliably. These choices should follow the task.</p>
        </header>
      <section id="context" aria-labelledby="context-title">
        <header className={styles.sectionIntro}>
          <h3 id="context-title">What makes local data usable for AI?</h3>
          <p>Sierra Leone’s broadcasters hold recordings in Krio, Mende, Temne, and other languages. These collections are scattered. A proposed language data library could make them useful for tools like a voice interface for online banking.</p>
        </header>
        <AiLanguageExplorer />
        <p className={styles.recordNote}><strong>Public records need preparation too.</strong> Digitizing health and school records is a start. Agencies also need to check for missing entries and agree on common formats and rules for secure sharing.</p>
        <figure className={styles.evidence} aria-labelledby="data-benchmarks-title">
          <h3 id="data-benchmarks-title">How ready are the country’s data systems?</h3>
          <dl className={styles.comparisons}>
            <div><dt>Statistical performance</dt><dd>Sierra Leone’s score rose from <strong>46 in 2016 to 60 in 2024</strong>, matching the Western and Central Africa benchmark of 60.</dd></div>
            <div><dt>Data openness</dt><dd>The Open Data Inventory score rose from <strong>27 in 2016 to 43 in 2024/25</strong>, below the regional benchmark of 56.</dd></div>
            <div><dt>ID ownership</dt><dd><strong>43% in 2024</strong>, compared with 73% for the region. The diagnostic uses ID ownership as a proxy for how complete administrative records are.</dd></div>
          </dl>
          <figcaption className={styles.figureNotes}>Source: World Bank diagnostic, Table 1.1 and Chapter 4. These indicators measure different things and do not combine into an AI readiness score.</figcaption>
        </figure>
        <div className={styles.recordNote}>
          <h3>Why sharing stalled</h3>
          <p>Agencies were uncertain which data they could share and how it would be protected. The diagnostic calls for classifying data by sensitivity, describing datasets and their formats clearly, setting explicit reuse permissions, and providing safe access suited to the data.</p>
        </div>
      </section>

      <section id="compute" className={styles.section} aria-labelledby="compute-title">
        <header className={styles.sectionIntro}>
          <h3 id="compute-title">Compute: match capacity to the task</h3>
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
          <h3 id="competency-title">People need the skills to use and check it</h3>
          <p>Build on universities, vocational training, and hubs. Tie training to real jobs and real constraints.</p>
        </header>
        <AiCompetency />
      </section>
        <p className={styles.recordNote}>Useful data, skills and infrastructure make a service possible. Clear responsibilities and safeguards determine whether it is safe enough to test.</p>
      </section>

      <section id="responsible-ai" className={styles.section} aria-labelledby="responsible-ai-title">
        <div className={styles.governance}>
          <div>
            <h2 id="responsible-ai-title">Who protects people and takes responsibility?</h2>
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
        <div className={styles.evidence}>
          <h3>Who would do what?</h3>
          <p>In the diagnostic’s snapshot, these roles were proposed and their full allocation still needed clarification:</p>
          <dl className={styles.comparisons}>
            <div><dt>Central digital governance body</dt><dd>Coordinate data governance and common standards across government.</dd></div>
            <div><dt>Agency digital transformation units</dt><dd>Put shared policies into practice and help steward their agencies’ data.</dd></div>
            <div><dt>Data Protection Authority</dt><dd>Provide privacy oversight under the proposed data protection law. The report says it did not yet exist.</dd></div>
          </dl>
          <h3>Protecting people from AI scams</h3>
          <p>Stakeholders raised deepfake impersonation, phishing and mobile-money fraud. The report recommends public education to recognize scams, verify claims through trusted channels and report incidents. It also calls for cooperation and escalation procedures with banks, mobile-money providers and telecoms, alongside stronger security for public systems.</p>
        </div>
      </section>

      <section id="practice" className={styles.section} aria-labelledby="practice-title">
        <header className={styles.sectionIntro}>
          <h2 id="practice-title">Test the benefit before expanding</h2>
          <p>Choose a specific problem. Compare with simpler options, test with the people doing the work, and plan for support after the pilot.</p>
        </header>

        <AiPilotScene />
        <aside className={styles.evidence} aria-labelledby="teacher-study-title">
          <h3 id="teacher-study-title">A teacher still in charge</h3>
          <p>Teachers in a Sierra Leone study rated WhatsApp AI chatbot responses more relevant, helpful, and correct than individual web-search extracts.</p>
          <p><strong>98% less estimated response cost.</strong> The 2025 figure compares mobile-data and AI-compute costs for getting an AI response with loading one web page. It does not establish better learning or cheaper education.</p>
          <p>The study shows a possibility worth testing. A dependable service still needs human review, evidence of outcomes, running costs and support after the pilot.</p>
        </aside>
        <figure className={styles.evidence} aria-labelledby="use-case-requirements-title">
          <h3 id="use-case-requirements-title">What would it take to deploy each tool?</h3>
          <p className={styles.recordNote}>Predictive AI classifies or estimates from data, like identifying signs of crop disease in a photo. Generative AI produces new material, like drafting an answer to a health worker’s question.</p>
          <dl className={styles.comparisons}>
            <div><dt>PlantVillage Nuru · Crops</dt><dd>Low governance requirements and medium data requirements. Connectivity, compute, and skills are low to run the offline tool and medium to adapt it.</dd></div>
            <div><dt>ChileCompra · Procurement</dt><dd>High data requirements: the monitoring system builds on digital procurement records. Governance, connectivity, compute, and skills are rated medium.</dd></div>
            <div><dt>RBC-Mbaza · Health</dt><dd>High governance and data requirements: the chatbot needs safeguards, reliable clinical content, and local-language support. Connectivity, compute, and skills are rated medium.</dd></div>
          </dl>
          <figcaption className={styles.figureNotes}>Source: World Bank diagnostic, Tables 2.2–2.3. The ratings describe what each example requires. The report does not recommend these as priorities for Sierra Leone.</figcaption>
        </figure>
        <p className={styles.recordNote}>These examples require different foundations. The roadmap puts that preparation in order, so investment follows the work a service actually needs.</p>
      </section>

      <AiRoadmap />
    </>
  );
}
