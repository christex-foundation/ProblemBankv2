import styles from './AiReadiness.module.css';

// World Bank (2026), Executive Summary p. x; Chapter 2, pp. 10–11, Table 2.1.
const PATHWAYS = [
  {
    name: 'Adopt',
    priority: 'Near-term entry point',
    illustration: 'Draft a document with an existing chatbot.',
    definition: 'Use existing, off-the-shelf AI tools and ready-made solutions without significant modification.',
    cost: 'Low',
    resources: 'Basic connectivity, access to devices, and procurement mechanisms.',
    skills: 'Basic digital literacy and user-level skills.',
    relevance: 'A cost-effective entry point for quick wins and early experimentation, provided risks and dependencies are carefully managed.',
  },
  {
    name: 'Adapt',
    priority: 'Highest value for Sierra Leone',
    illustration: 'Adapt an existing model for Krio or Sierra Leonean administrative records.',
    definition: 'Customize or fine-tune existing AI models, or develop narrow, task-specific AI systems, to suit local contexts, languages, or use cases.',
    cost: 'Medium',
    resources: 'Relevant, reliable local data; trusted data sharing and reuse; access to compute, often through cloud services.',
    skills: 'Applied data science, AI engineering, domain expertise, and governance capacity.',
    relevance: 'The report sees the most value here: adaptation makes AI more relevant to local languages, data, and institutions.',
  },
  {
    name: 'Advance',
    priority: 'Lower priority today',
    illustration: 'Train a new large language model from scratch.',
    definition: 'Develop new frontier AI models and core AI technologies from scratch, including pretraining large models, building proprietary architectures, and conducting frontier research.',
    cost: 'Very high',
    resources: 'Frontier-scale compute, a deep research ecosystem, and substantial financial resources.',
    skills: 'Advanced AI research, systems engineering, and globally competitive technical talent.',
    relevance: 'A longer-term, lower-priority pathway for Sierra Leone. Given the cost-benefit trade-offs, the report recommends directing resources toward adoption and adaptation.',
  },
] as const;

export function AiPathwayExplorer() {
  return (
    <div>
      <header className={styles.pathwayOpening}>
        <div className={styles.pathwayLead}>
          <h2 id="pathway-title">Use what exists. Adapt where needed.</h2>
          <p>The World Bank recommends using existing AI tools in Sierra Leone and tailoring them to local languages, data, and workflows where needed.</p>
        </div>
        <figure className={styles.pathwayMap}>
          <figcaption>
            <span>One illustrative task</span>
            <strong>Help public servants work with documents.</strong>
          </figcaption>
          <div className={styles.pathwayBranches}>
            <svg viewBox="0 0 100 180" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 90 H24 C52 90 50 30 82 30 H100 M24 90 C52 90 50 150 82 150 H100" vectorEffect="non-scaling-stroke" />
              <path d="M0 90 H100" vectorEffect="non-scaling-stroke" />
            </svg>
            <ul role="list">
              {PATHWAYS.map((pathway) => (
                <li key={pathway.name}>
                  <strong>{pathway.name}</strong>
                  <span>{pathway.illustration}</span>
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </header>
      <div className={styles.pathwayLedger}>
        {PATHWAYS.map((pathway) => (
          <section key={pathway.name} aria-labelledby={`pathway-${pathway.name}`} className={styles.pathwayRow}>
            <header className={styles.pathwayHeading}>
              <h3 id={`pathway-${pathway.name}`}>{pathway.name}</h3>
              <p>{pathway.priority}</p>
              <dl className={styles.pathwayCost}>
                <dt>Relative cost</dt><dd>{pathway.cost}</dd>
              </dl>
            </header>
            <div className={styles.pathwayExplanation}>
              <p>{pathway.definition}</p>
              <p>{pathway.relevance}</p>
            </div>
            <dl className={styles.pathwayRequirements}>
              <div><dt>Infrastructure and data</dt><dd>{pathway.resources}</dd></div>
              <div><dt>Skills</dt><dd>{pathway.skills}</dd></div>
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
