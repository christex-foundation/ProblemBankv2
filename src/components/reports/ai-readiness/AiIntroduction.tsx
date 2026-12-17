import styles from './AiReadiness.module.css';

export function AiIntroduction() {
  return (
    <section id="introduction" className={styles.chapter} aria-labelledby="introduction-title" tabIndex={-1}>
      <div className={styles.introductionCopy}>
        <h2 id="introduction-title">Why this diagnostic matters</h2>
        <p>Institutions consulted for the report identified possible uses for AI in health records, revenue analysis, emergency mapping and local-language services. These are areas to investigate, not proven solutions.</p>
        <p>Whether a tool helps depends on more than its answers. People must be able to access it, its information must fit the local setting, and someone must be able to check its work and take responsibility when it fails.</p>
        <p>The diagnostic helps government, public agencies and partners judge where AI could be useful, what needs strengthening and what should come first. That gives investment and testing a clearer starting point.</p>
      </div>
    </section>
  );
}
