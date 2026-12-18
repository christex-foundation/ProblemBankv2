import Link from 'next/link';
import styles from './AiReadiness.module.css';

const STEPS = [
  {
    title: 'Government and regulators',
    body: 'Assign responsibility for the Data Governance Strategy, pass the Data Protection Bill, and put vendor duties, human review and redress into procurement rules.',
  },
  {
    title: 'Public agencies',
    body: 'Digitize paper records, agree shared formats, and start with a small secure data exchange. Test a specific use case with safeguards before scaling it.',
  },
  {
    title: 'Partners and builders',
    body: 'Adapt existing tools for Krio and local workflows. Design for low bandwidth, unreliable power and basic devices rather than assuming frontier infrastructure.',
  },
  {
    title: 'Funders and training providers',
    body: 'Back affordable access and applied AI skills through universities, vocational centres and innovation hubs, tied to real work and real constraints.',
  },
] as const;

export function AiNextSteps() {
  return (
    <section id="next-steps" className={styles.section} aria-labelledby="next-steps-title">
      <header className={styles.sectionIntro}>
        <h3 id="next-steps-title">Responsibilities along the roadmap</h3>
        <p>These groups carry different parts of the proposed work. The legal and institutional recommendations reflect the report’s 2026 snapshot; they are not a statement of current law or assigned delivery commitments.</p>
      </header>

      <div className={styles.nextStepsGrid}>
        {STEPS.map((step, index) => (
          <article key={step.title} className={styles.nextStep}>
            <span aria-hidden="true" className={styles.nextStepNumber}>{String(index + 1).padStart(2, '0')}</span>
            <h4>{step.title}</h4>
            <p>{step.body}</p>
          </article>
        ))}
      </div>

      <p className={styles.nextStepsClose}>
        Start with a real service problem, compare AI with simpler options, and expand only when evidence and ongoing support justify it.
        {' '}<Link href="/library">Back to the library</Link>.
      </p>
    </section>
  );
}
