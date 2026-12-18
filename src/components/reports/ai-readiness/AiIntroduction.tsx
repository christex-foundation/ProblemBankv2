import styles from './AiReadiness.module.css';

export function AiIntroduction() {
  return (
    <section id="introduction" className={styles.chapter} aria-labelledby="introduction-title" tabIndex={-1}>
      <div className={styles.introductionCopy}>
        <h2 id="introduction-title">Why this diagnostic matters</h2>
        <p>The diagnostic helps Sierra Leone’s public agencies decide where AI could help, what needs to improve first, and what’s worth testing.</p>
        <p>Whether a tool helps depends on more than its answers. People must be able to access it, its information must fit the local setting, and someone must be able to check its work and take responsibility when it fails.</p>
      </div>
      <div className={styles.introductionUses}>
        <h3>Where AI might help</h3>
        <ul role="list">
          <li>Health records</li>
          <li>Revenue analysis</li>
          <li>Emergency mapping</li>
          <li>Local-language services</li>
        </ul>
        <p>Institutions raised these as possibilities. The diagnostic doesn’t establish that they work.</p>
      </div>
    </section>
  );
}
