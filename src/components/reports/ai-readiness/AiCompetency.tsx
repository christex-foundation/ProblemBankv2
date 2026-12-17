import { LuCodeXml, LuScale, LuClipboardCheck } from 'react-icons/lu';
import styles from './AiCompetency.module.css';

const completion = [{ label: 'Girls', value: 68 }, { label: 'Boys', value: 46 }];
const publications = [{ label: 'Sierra Leone', value: 22 }, { label: 'Benin', value: 128 }, { label: 'Ghana', value: 973 }];

export function AiCompetency() {
  return (
    <div className={styles.competency}>
      <div className={styles.evidence}>
        <figure aria-labelledby="school-completion-title">
          <h3 id="school-completion-title">Who finishes lower secondary?</h3>
          <p>Completion rates in Sierra Leone</p>
          <ul role="list" className={styles.attendance}>
            {completion.map(({ label, value }) => (
              <li key={label}>
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  {Array.from({ length: 100 }, (_, i) => (
                    <circle key={i} cx={6 + (i % 10) * 12} cy={114 - Math.floor(i / 10) * 12} r="3.65"
                      className={i < value ? styles.punched : undefined} />
                  ))}
                </svg>
                <strong>{value}%</strong><span>{label}</span>
              </li>
            ))}
          </ul>
          <figcaption>Each filled dot is one percentage point. Source: World Bank Gender Data Portal. The diagnostic found limited or missing data by gender for tertiary enrollment, STEM progression, and vocational training.</figcaption>
        </figure>

        <figure aria-labelledby="research-title">
          <h3 id="research-title">How big is the AI research base?</h3>
          <p>AI research publications, 2000–2024</p>
          <div className={styles.skyline}>
            <div className={styles.axis} aria-hidden="true"><span>1,000</span><span>500</span><span>0</span></div>
            <ul role="list" aria-label="AI publications by country">
              {publications.map(({ label, value }) => (
                <li key={label}>
                  <div className={styles.tower} style={{ height: `${value / 10}%` }}><strong>{value}</strong></div>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <figcaption>Source: World Bank staff calculations based on OECD.AI. Publication counts give a rough sense of research capacity. They don’t measure workforce skills.</figcaption>
        </figure>
      </div>

      <section aria-labelledby="ai-work-roles-title" className={styles.roles}>
        <h3 id="ai-work-roles-title">Three kinds of AI work</h3>
        <dl>
          <div>
            <dt><LuScale aria-hidden="true" />Govern AI</dt>
            <dd><strong>Policy and procurement staff</strong> assess risks, check vendors, protect data, and decide who is accountable.</dd>
          </div>
          <div>
            <dt><LuClipboardCheck aria-hidden="true" />Use AI</dt>
            <dd><strong>Teachers and health workers</strong> check outputs and know when to escalate or override a recommendation.</dd>
          </div>
          <div>
            <dt><LuCodeXml aria-hidden="true" />Develop and adapt AI</dt>
            <dd><strong>Data and software teams</strong> prepare local data, build integrations, and evaluate and deploy tools.</dd>
          </div>
        </dl>
      </section>

      <figure aria-labelledby="ai-hackathon-title" className={styles.hackathon}>
        <header>
          <h3 id="ai-hackathon-title">Big Five hackathon</h3>
          <p><strong>About 250 participants</strong> joined the beginner and developer tracks.</p>
        </header>
        <ol role="list" aria-label="Hackathon stages">
          <li><span>10 days</span><strong>Bootcamp</strong><p>Beginners practiced Python and data cleaning. Developers worked on model optimization and deployment.</p></li>
          <li><span>5 weeks</span><strong>Mentored development</strong><p>Teams worked on solutions with help from mentors.</p></li>
          <li><span>Finale</span><strong>National hackathon</strong><p>Teams brought their work to a national challenge.</p></li>
        </ol>
        <figcaption>Source: World Bank diagnostic, Box 7.1. A short program gives people practice. A national skills pipeline needs sustained training, links to paid work, and wider access for women and rural learners.</figcaption>
      </figure>
      <section className={styles.roles} aria-labelledby="inclusion-title">
        <h3 id="inclusion-title">Who could still be left out?</h3>
        <p>Women entrepreneurs face barriers to finance and business support; rural learners face distance and connectivity constraints; people with disabilities can face inaccessible services. The report notes gaps in gender data beyond school, so the school chart alone cannot describe the whole skills pipeline.</p>
        <p>Training and services should offer accessible formats, support within reach, and affordable devices and connections. These are design recommendations, not measured outcomes.</p>
      </section>
    </div>
  );
}
