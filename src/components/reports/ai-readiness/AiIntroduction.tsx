import { AccessChart } from './AiReportVisuals';
import styles from './AiReadiness.module.css';

export function AiIntroduction() {
  return (
    <section id="introduction" className={styles.chapter} aria-labelledby="introduction-title" tabIndex={-1}>
      <header className={styles.chapterHeader}>
        <h2 id="introduction-title">Start with a teacher.<br />Build from there.</h2>
        <p>Useful AI starts with a real task. Reaching more people takes stronger foundations.</p>
      </header>

      <section className={styles.chapterOpportunity} aria-labelledby="local-opportunity-title">
        <aside className={styles.localExample} aria-label="Teacher chatbot study in Sierra Leone">
          <h3 id="local-opportunity-title">A teacher<br /><span>still in charge.</span></h3>
          <p>Teachers in a Sierra Leone study rated WhatsApp AI chatbot responses more relevant, helpful, and correct than individual web-search extracts.</p>
          <div className={styles.teacherEvidence}>
            <strong>98% <span>less</span></strong>
            <p>Estimated cost of getting an AI response, compared with loading one web page.</p>
          </div>
          <p className={styles.figureNotes}>The 2025 figure estimates mobile-data and AI-compute costs. It does not measure learning gains.</p>
        </aside>
        <div className={styles.smallAiArgument}>
          <h3>Useful AI can start small.</h3>
          <p>Affordable, purpose-built tools can support lesson preparation or farming advice through WhatsApp or SMS, using cloud services or local models.</p>
        </div>
      </section>

      <section className={styles.chapterAccess} aria-labelledby="access-gap-title">
        <header className={styles.accessHeading}>
          <h3 id="access-gap-title">Within signal range.<br /><span>Still out of reach.</span></h3>
        </header>
        <AccessChart />
        <div className={styles.accessConditions}>
          <p><strong>Make access practical.</strong> Affordable devices and data, reliable power, and digital skills.</p>
          <p><strong>Make it locally relevant.</strong> Krio and other local languages, with voice options for people facing literacy barriers.</p>
        </div>
      </section>

      <section className={styles.chapterFoundations} aria-labelledby="framework-title">
        <header className={styles.foundationBridge}>
          <h3 id="framework-title">Four foundations.<br />Shared responsibility.</h3>
          <p>The World Bank’s 4Cs+R framework.</p>
        </header>
        <figure className={styles.frameworkDiagram} aria-labelledby="framework-outcome">
          <div className={styles.frameworkOutcome}>
            <h4 id="framework-outcome">Useful AI for local needs</h4>
            <p>The four foundations support applications like lesson planning and farming advice.</p>
          </div>
          <dl className={styles.frameworkPillars}>
            <div><dt>Context</dt><dd>Quality data that reflects local needs and languages.</dd></div>
            <div><dt>Connectivity</dt><dd>Reliable networks, power, and affordable devices.</dd></div>
            <div><dt>Compute</dt><dd>Affordable processing power, locally or in the cloud.</dd></div>
            <div><dt>Competency</dt><dd>People with the skills to use, adapt, and govern AI.</dd></div>
          </dl>
          <figcaption className={styles.frameworkGovernance}>
            <h4>Responsible AI underpins all four.</h4>
            <p>Protect privacy, manage bias and security risks, hold institutions accountable, and involve affected communities.</p>
          </figcaption>
        </figure>
      </section>

      <p className={styles.chapterBasis}><strong>Source and method.</strong> World Bank. 2026. <cite>Sierra Leone AI Readiness Diagnostic</cite>. © World Bank. The World Bank and the Ministry of Communications, Technology and Innovation used desk research and consultations with 40 institutions, followed by a validation mission with more than 120 participants from over 60 institutions. They collected no new quantitative data. The diagnostic informs the national AI strategy and does not assign a readiness score or estimate implementation costs.</p>
    </section>
  );
}
