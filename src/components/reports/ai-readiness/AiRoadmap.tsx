import styles from './AiReadiness.module.css';

const HORIZONS = ['Quick wins / Short term', 'Medium term', 'Long term'] as const;

// World Bank (2026), diagnostic Table 9.1, grouped by the four policy objectives.
const ROADMAP = [
  {
    objective: 'Governance',
    lead: 'Make responsibility clear before tools scale.',
    actions: [
      'Clarify who implements the Data Governance Strategy. Review existing AI rules and gaps, convene a public advisory group, and set up cross-government coordination. Plan data-protection training and start consultation on data classification.',
      'Consult on the governance framework and coordinate sector regulators. Pass the Data Protection Bill and set up the proposed authority. Establish an AI-ready data regime and develop a playbook for assessing use cases and costs.',
      'Address policy gaps, establish regional mechanisms for cross-border data transfers, and put safeguards in place for access to sensitive data.',
    ],
  },
  {
    objective: 'Data',
    lead: 'Turn records and local language into usable inputs.',
    actions: [
      'Pilot secure exchange between a few public agencies. Plan to publish low-risk datasets in machine-readable formats. Digitize paper records, set quality and metadata standards, and convene a local-language data workshop.',
      'Introduce shared identifiers, formats, and sharing agreements. Improve priority datasets, using AI with human review where useful. Complement secure exchange with open data, and plan a public-good language library for Krio, Mende, and other languages.',
      'Build a federated national data exchange and expand the open-data platform with richer datasets, better metadata, and API access.',
    ],
  },
  {
    objective: 'Infrastructure',
    lead: 'Make access dependable enough for real use.',
    actions: [
      'Diversify international links, make room for options such as satellite, and expand shared internet access at public institutions. Put device and data affordability into policy. Map compute supply and demand and develop public-sector cloud rules.',
      'Coordinate broadband and electricity plans under Mission 300. Improve domestic internet exchange and conditions for broadband investment. Consider device programs tied to specific use cases and use the compute study to decide whether support is needed.',
      'Improve conditions for a sustainable cloud-services market in Sierra Leone.',
    ],
  },
  {
    objective: 'Skills',
    lead: 'Build the capacity to govern, use, and adapt AI.',
    actions: [
      'Put digital transformation units to work as the homes for AI and data skills in government. Check whether the Sierra Leone Research and Education Network, or an alternative, can support shared access to connectivity and compute.',
      'Pilot 6–12 month placements of AI practitioners in public agencies. Launch AI literacy and workplace training, and update education and workforce pathways for applied AI.',
      'Develop a cadre of instructors, support private-sector training, and coordinate applied research through existing institutions. Test and adapt tools for local use rather than training frontier models.',
    ],
  },
] as const;

// World Bank (2026), diagnostic Table 9.4, one row per distinct prerequisite.
const DEPENDENCIES = [
  ['Enact the Data Protection Bill', 'Data classification needs rules for handling personal information. Cross-border data agreements need a lawful basis for transfers.'],
  ['Digitize paper records', 'Data-sharing and AI projects need records that systems can use.'],
  ['Put digital transformation units to work', 'Government skills programs and data governance need staff in each agency to carry out the work.'],
  ['Assign responsibility for the Data Governance Strategy', 'Shared data policies need owners who can put them into practice across agencies.'],
  ['Make public data ready for AI', 'Public-sector pilots need representative, high-quality data and rules for using it responsibly.'],
  ['Review existing AI rules and gaps', 'The cross-government working group and sector-regulator coordination both need a mandate based on the review.'],
  ['Coordinate infrastructure and electrification', 'Broadband investment, affordable device and data access, and domestic cloud services all depend on reliable power.'],
  ['Map compute supply and demand', 'Consider vouchers or other support only where there is demonstrated demand, after weighing sustainability, likely uptake, and vendor lock-in.'],
  ['Improve conditions for broadband investment', 'Public agencies need reliable access for cloud use, and domestic cloud providers need a strong network to operate.'],
  ['Make devices and data affordable', 'Pilots people interact with directly depend on people having suitable devices and a way to connect.'],
] as const;

export function AiRoadmap() {
  return (
    <section id="roadmap" className={styles.section} aria-labelledby="roadmap-title">
      <header className={styles.sectionIntro}>
        <h2 id="roadmap-title">What Sierra Leone can do next</h2>
        <p>The World Bank groups its recommendations into four areas. The horizons show a suggested order without fixed dates or a promise of delivery.</p>
      </header>

      <div className={styles.roadmapPlan} aria-label="Recommendations by objective and horizon">
        <h3 className="sr-only">Recommendations by time horizon</h3>
        <div className={styles.roadmapKey} aria-label="Time horizons">
          <span className={styles.roadmapKeyLabel}>Suggested order</span>
          <ol className={styles.roadmapKeyList}>
            {HORIZONS.map((horizon, index) => (
              <li key={horizon} className={styles.roadmapKeyItem} data-stage={index === 0 ? 'now' : index === 1 ? 'next' : 'later'}>
                <span className={styles.roadmapKeyIndex}>0{index + 1}</span>
                <span>{horizon}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.roadmapRows}>
          {ROADMAP.map(({ objective, lead, actions }, rowIndex) => (
            <article className={styles.roadmapRow} key={objective} aria-labelledby={`roadmap-${objective.toLowerCase()}`}>
              <div className={styles.roadmapObjective}>
                <p className={styles.roadmapObjectiveIndex} aria-hidden="true">0{rowIndex + 1}</p>
                <h4 id={`roadmap-${objective.toLowerCase()}`}>{objective}</h4>
                <p className={styles.roadmapLead}>{lead}</p>
              </div>
              <ol className={styles.roadmapSteps}>
                {actions.map((action, index) => (
                  <li key={action} className={styles.roadmapStep} data-stage={index === 0 ? 'now' : index === 1 ? 'next' : 'later'}>
                    <p className={styles.roadmapStepMeta}>
                      <span className={styles.roadmapStepDot} aria-hidden="true" />
                      <span className={styles.roadmapStepHorizon}>{HORIZONS[index]}</span>
                    </p>
                    <p className={styles.roadmapStepText}>{action}</p>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.dependencyBlock}>
        <div className={styles.dependencyIntro}>
          <p className={styles.calloutLabel}>Prerequisites</p>
          <h3>What has to come first?</h3>
          <p>Some recommendations depend on earlier legal, data, infrastructure, or institutional work. The links below show what each action unlocks.</p>
        </div>
        <table className={styles.dependencies}>
          <caption className="sr-only">What has to come first?</caption>
          <thead>
            <tr>
              <th scope="col">Start with</th>
              <th scope="col" className={styles.dependencyArrowHead} aria-label="Leads to"></th>
              <th scope="col">What it enables</th>
            </tr>
          </thead>
          <tbody>
            {DEPENDENCIES.map(([action, result]) => (
              <tr key={action}>
                <th scope="row">{action}</th>
                <td className={styles.dependencyArrow} aria-hidden="true"><span /></td>
                <td>{result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className={styles.figureNotes}>Adapted from the World Bank’s recommendations and dependency analysis. Some actions can run in parallel; the links show where one makes another more effective.</p>
    </section>
  );
}
