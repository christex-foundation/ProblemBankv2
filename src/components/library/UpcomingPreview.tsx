import styles from './UpcomingPreview.module.css';

export function UpcomingPreview({ reportId }: { reportId: string }) {
  if (reportId === 'ai-readiness-diagnostic') {
    return (
      <figure className="flex w-[220px] max-w-full flex-col text-foreground/70">
        <figcaption className="text-xs font-semibold tracking-[-0.01em]">
          The foundations of AI readiness
        </figcaption>
        <svg className="mt-2 w-full" viewBox="0 0 220 134" role="img" aria-label="Concept diagram: connectivity, skills, data, infrastructure and policy converge on AI readiness. This is not a scored assessment.">
          <g fill="none" stroke="currentColor" strokeOpacity="0.16">
            <path d="m123 88 42-24 42 24-42 24Zm0 9 42 24 42-24M123 106l42 24 42-24" />
          </g>
          <g fontFamily="var(--font-inter), sans-serif" fontSize="9.5">
            {['Connectivity', 'Skills', 'Data', 'Infrastructure', 'Policy'].map((label, index) => {
              const y = 16 + index * 22;
              return (
                <g key={label}>
                  <text x="0" y={y + 3} fill="currentColor">{label}</text>
                  <path className={styles.trace} d={`M86 ${y}h${18 + index * 5}L145 60`} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" pathLength="1" />
                  <circle cx="86" cy={y} r="3" fill="var(--background)" stroke="currentColor" strokeWidth="1.3" />
                </g>
              );
            })}
          </g>
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M155 31v8m10-8v8m10-8v8m-20 42v8m10-8v8m10-8v8M136 50h8m-8 10h8m-8 10h8m42-20h8m-8 10h8m-8 10h8" />
            <rect x="144" y="39" width="42" height="42" rx="3" fill="var(--background)" />
            <rect x="149" y="44" width="32" height="32" rx="1" fill="currentColor" fillOpacity="0.07" />
          </g>
          <text x="165" y="65" textAnchor="middle" fill="currentColor" fontFamily="var(--font-inter), sans-serif" fontSize="14" fontWeight="700">AI</text>
          <g fill="currentColor" fillOpacity="0.45">
            <circle cx="208" cy="33" r="2" />
            <circle cx="202" cy="44" r="1.5" />
            <circle cx="214" cy="49" r="1" />
          </g>
        </svg>
      </figure>
    );
  }

  if (reportId === 'digital-identity') {
    return (
      <figure className="flex w-[220px] max-w-full flex-col text-foreground/70">
        <figcaption className="text-xs font-semibold tracking-[-0.01em]">
          Your details stay yours.
        </figcaption>
        <svg className="mt-2 w-full" viewBox="0 0 220 130" role="img" aria-label="Illustrative selective disclosure: private identity details remain in a credential while only a confirmation is shared.">
          <g fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25">
            <path d="M22 18h94v84M28 12h94v84" />
          </g>
          <rect x="15" y="24" width="94" height="87" rx="3" fill="var(--background)" stroke="currentColor" strokeOpacity="0.6" />
          <path d="M15 47h94" stroke="currentColor" strokeOpacity="0.18" />
          <g fill="currentColor" fontFamily="var(--font-inter), sans-serif" fontSize="8.5">
            <text x="24" y="39" fontWeight="700" letterSpacing="1">PRIVATE</text>
            <text x="24" y="63">Name</text>
            <text x="24" y="81">Birth date</text>
            <text x="24" y="99">Address</text>
          </g>
          <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.3">
            <path d="M78 60h20m-20 18h20m-20 18h20" />
          </g>
          <path className={styles.dash} d="M110 70h44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
          <path d="m148 66 6 4-6 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <rect x="158" y="43" width="56" height="61" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.45" />
          <circle cx="186" cy="66" r="12" fill="var(--background)" stroke="currentColor" strokeOpacity="0.35" />
          <path className={styles.trace} d="m180 66 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
          <text x="186" y="92" textAnchor="middle" fill="currentColor" fontFamily="var(--font-inter), sans-serif" fontSize="8" fontWeight="700" letterSpacing="1">PROOF</text>
        </svg>
      </figure>
    );
  }

  return null;
}
