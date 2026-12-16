import styles from './AiReadiness.module.css';

// World Bank diagnostic, Chapter 4: local-language data and Box 4.1.
const lenses = [
  {
    id: 'representation',
    label: 'Representation',
    drawing: 'M0 23H19l5-5 5 10 7-18 7 25 5-12H70l5-6 6 13 6-16 6 9H160 M0 46H32l6-6 7 15 7-21 8 25 7-13h28l6-7 7 13 6-6H160 M0 69H13l8-9 5 18 7-22 7 13H67l7-10 9 19 6-13 5 4H160',
    finding: 'Collect speech from different regions and age groups, and include women’s voices. A voice tool trained on a narrow sample may work less well for people missing from it.',
    question: 'Whose speech would the tool struggle to recognize?',
  },
  {
    id: 'transcription',
    label: 'Transcription',
    drawing: 'M0 46H14l6-8 6 17 6-28 7 36 7-17H64m7 0h9m7 0h5 M102 27H151 M102 40H137 M102 53H155 M102 66H129',
    finding: 'Krio spellings vary. Work with language experts on how to transcribe and label recordings so spoken requests can be paired with useful text.',
    question: 'How will the team handle different spellings of the same spoken word?',
  },
  {
    id: 'permission',
    label: 'Permission',
    drawing: 'M0 46H25l5-8 6 15 7-20 7 24 7-11H73 M91 22H80v48h11 M130 22h11v48h-11 M99 46l8 8 16-17 M149 46H160',
    finding: 'Agree on who can reuse recordings and for what purpose. That means protecting personal voice data, clearing copyright, and paying contributors fairly.',
    question: 'Does the license allow the team to use the recordings to train a model?',
  },
] as const;

export function AiLanguageExplorer() {
  return (
    <figure className={styles.languageExplorer} aria-labelledby="language-explorer-title">
      <h3 id="language-explorer-title">From recordings to a voice tool</h3>
      <fieldset>
        <legend>Choose what to highlight</legend>
        <div className={styles.languageLenses}>
          {lenses.map(({ id, label, drawing, finding }, index) => (
            <div className={styles.languageLens} key={id}>
              <label>
                <input type="radio" name="language-data-lens" value={id} defaultChecked={index === 0} aria-describedby={`language-question-${id}`} />
                <svg viewBox="0 0 160 92" aria-hidden="true">
                  <path className={styles.languageGuide} d="M0 23H160 M0 46H160 M0 69H160" />
                  <path d={drawing} />
                </svg>
                <span className={styles.languageLabel}>{label}</span>
              </label>
              <p>{finding}</p>
            </div>
          ))}
        </div>
        <div className={styles.languageQuestions}>
          {lenses.map(({ id, question }) => (
            <p id={`language-question-${id}`} key={id}>
              <strong>Before building</strong> {question}
            </p>
          ))}
        </div>
      </fieldset>
      <figcaption>Illustrative diagram based on the World Bank’s AI Readiness Diagnostic for Sierra Leone. The drawings do not represent audio samples.</figcaption>
    </figure>
  );
}
