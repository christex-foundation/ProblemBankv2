import styles from './AiReadiness.module.css';
import { AiDependencyMap, type Dependency } from './AiDependencyMap';
import { AiNextSteps } from './AiNextSteps';

const HORIZONS = ['Quick wins / Short term', 'Medium term', 'Long term'] as const;

// World Bank (2026), diagnostic Table 9.1, grouped by the four policy objectives.
const ROADMAP = [
  {
    objective: 'Governance',
    headlines: ['Clarify who’s responsible', 'Put rules and safeguards in place', 'Close gaps and protect sensitive data'],
    actions: [
      [
        'Assign responsibility for the Data Governance Strategy.',
        'Review AI rules and gaps, convene a public advisory group, and coordinate across government.',
        'Plan data-protection training and start consultation on data classification.',
      ],
      [
        'Consult on the governance framework and coordinate sector regulators.',
        'Pass the Data Protection Bill and set up the proposed authority.',
        'Establish an AI-ready data regime and develop a playbook for assessing use cases and costs.',
      ],
      ['Address policy gaps.', 'Establish regional rules for cross-border data transfers.', 'Safeguard access to sensitive data.'],
    ],
  },
  {
    objective: 'Data',
    headlines: ['Digitize records and pilot sharing', 'Set standards and improve datasets', 'Build a national data exchange'],
    actions: [
      [
        'Pilot secure data exchange between a few public agencies.',
        'Plan to publish low-risk datasets in machine-readable formats.',
        'Digitize paper records and set data quality and metadata standards.',
        'Convene a local-language data workshop.',
      ],
      [
        'Introduce shared data identifiers, formats, and sharing agreements.',
        'Improve priority datasets, using AI with human review where useful.',
        'Complement secure exchange with open data.',
        'Plan a public-good language library for Krio, Mende, and other languages.',
      ],
      ['Build a federated national data exchange.', 'Expand the open-data platform with richer datasets, better metadata, and API access.'],
    ],
  },
  {
    objective: 'Infrastructure',
    headlines: ['Widen access and map compute needs', 'Plan broadband and power together', 'Improve conditions for local cloud services'],
    actions: [
      [
        'Diversify international links, make room for satellite providers, and expand shared internet at public institutions.',
        'Make devices and data more affordable.',
        'Map compute supply and demand and develop public-sector cloud rules that address risk.',
      ],
      [
        'Coordinate broadband and electrification under Mission 300.',
        'Strengthen the domestic internet exchange and improve conditions for broadband investment.',
        'Plan for regional links, domestic fiber, internet exchanges, and satellite or microwave backhaul.',
        'Consider targeted device programs and use the compute study to assess gaps in access.',
      ],
      ['Improve conditions for a sustainable cloud-services market in Sierra Leone.'],
    ],
  },
  {
    objective: 'Skills',
    headlines: ['Give government AI skills a home', 'Pilot placements and train workers', 'Train instructors and support research'],
    actions: [
      [
        'Make digital transformation units responsible for government AI and data skills.',
        'Assess whether the Sierra Leone Research and Education Network or an alternative can give higher education institutions affordable connectivity, compute, and AI research capacity.',
      ],
      [
        'Pilot 6–12 month placements of AI practitioners in public agencies.',
        'Launch AI literacy and workplace training.',
        'Update education and workforce pathways for applied AI.',
      ],
      [
        'Train and certify instructors from universities, vocational training centers, and innovation hubs.',
        'Incentivize private-sector training and coordinate applied research through existing institutions, including the Sierra Leone Research and Education Network if it remains relevant.',
        'Test and adapt tools for local use rather than training frontier models.',
      ],
    ],
  },
] as const;

// World Bank (2026), diagnostic Table 9.4, one row per distinct prerequisite.
const DEPENDENCIES: readonly Dependency[] = [
  { theme: 'Rules', action: 'Enact the Data Protection Bill', outcomes: ['Data classification policy', 'Cross-border data agreements'], result: 'Data classification needs rules for handling personal information. Cross-border data agreements need a lawful basis for transfers.' },
  { theme: 'Records', action: 'Digitize paper records', outcomes: ['Other data recommendations'], result: 'Data-sharing and AI projects need records that systems can use.' },
  { theme: 'Staff', action: 'Put digital transformation units to work', outcomes: ['Government skills programs', 'Institutional data governance'], result: 'Government skills programs and data governance need staff in each agency to carry out the work.' },
  { theme: 'Rules', action: 'Assign responsibility for the Data Governance Strategy', outcomes: ['Other data recommendations'], result: 'Shared data policies need owners who can put them into practice across agencies.' },
  { theme: 'Records', action: 'Make public data ready for AI', outcomes: ['Public-sector AI pilots'], result: 'Public-sector pilots need representative, high-quality data and rules for using it responsibly.' },
  { theme: 'Rules', action: 'Review existing AI rules and gaps', outcomes: ['Cross-government working group', 'Coordination between sector regulators'], result: 'The cross-government working group and sector-regulator coordination both need a mandate based on the review.' },
  { theme: 'Access', action: 'Coordinate infrastructure and electrification', outcomes: ['Broadband investment', 'Affordable devices and data', 'Domestic cloud services'], result: 'Broadband investment, affordable access to devices and data, and domestic cloud services all depend on reliable power. Where the grid is fragile, connectivity and compute investments may go underused or prove unsustainable.' },
  { theme: 'Access', action: 'Map compute supply and demand', outcomes: ['Support for compute access'], result: 'Consider vouchers or other support only where there is demonstrated demand, after weighing sustainability, likely uptake, and vendor lock-in.' },
  { theme: 'Access', action: 'Improve conditions for broadband investment', outcomes: ['Public-sector cloud readiness', 'Domestic cloud services'], result: 'Public agencies need reliable access for cloud use, and domestic cloud providers need a strong network to operate.' },
  { theme: 'Access', action: 'Make devices and data affordable', outcomes: ['AI pilots people use directly'], result: 'Pilots people interact with directly depend on people having suitable devices and a way to connect.' },
];

export function AiRoadmap() {
  return (
    <section id="roadmap" className={styles.section} aria-labelledby="roadmap-title">
      <header className={styles.sectionIntro}>
        <h2 id="roadmap-title">What happens first, and who carries it forward?</h2>
        <p>Start by assigning responsibility, preparing records and widening access. Later work builds on those foundations. The World Bank groups its recommendations into short, medium and long term; these are proposed horizons, not funded commitments. Open any action for details.</p>
      </header>

      <div className={styles.roadmapPlan}>
        {HORIZONS.map((horizon, index) => (
          <section className={styles.roadmapHorizon} key={horizon} aria-labelledby={`roadmap-horizon-${index}`}>
            <div className={styles.roadmapBackdrop} aria-hidden="true">
              <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" focusable="false">
                <path d="M-60 460C70 338 107 362 235 286S381 129 665 160M-60 412C70 290 107 314 235 238S381 81 665 112M-60 364C70 242 107 266 235 190S381 33 665 64M-60 316C70 194 107 218 235 142S381-15 665 16" />
              </svg>
              <span>0{index + 1}</span>
            </div>
            <h3 id={`roadmap-horizon-${index}`}><span aria-hidden="true">0{index + 1}</span>{horizon}</h3>
            <div className={styles.roadmapActions}>
              {ROADMAP.map(({ objective, headlines, actions }) => (
                <details key={objective}>
                  <summary>
                    <span><span className={styles.roadmapObjectiveLabel}>{objective}</span>{' '}{headlines[index]}</span>
                    <span className={styles.roadmapToggle} aria-hidden="true" />
                  </summary>
                  <ul>{actions[index].map((action) => <li key={action}>{action}</li>)}</ul>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className={styles.dependencyBlock} aria-labelledby="dependency-title">
        <div className={styles.dependencyIntro}>
          <h3 id="dependency-title">What has to come first?</h3>
          <p>Some recommendations depend on earlier legal, data, infrastructure, or institutional work. Explore what each action makes possible and why.</p>
        </div>

        <AiDependencyMap dependencies={DEPENDENCIES} />
        <div className={styles.dependencyReference}>
          <table aria-labelledby="dependency-title">
            <thead><tr><th scope="col">Prerequisite</th><th scope="col">What depends on it and why</th></tr></thead>
            <tbody>{DEPENDENCIES.map(({ action, result }) => (
              <tr key={action}><th scope="row">{action}</th><td>{result}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </section>

      <p className={styles.figureNotes}>Adapted from the World Bank’s 2026 AI Readiness Diagnostic, Tables 9.1 and 9.4. The horizons show a suggested order, and some actions can run in parallel.</p>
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
      <AiNextSteps />
    </section>
  );
}
