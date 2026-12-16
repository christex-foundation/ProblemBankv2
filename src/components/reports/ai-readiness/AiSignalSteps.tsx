'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export function AiSignalSteps({ children }: { children: ReactNode }) {
  const stepsRef = useRef<HTMLOListElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const steps = stepsRef.current;
    if (!steps || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      steps.toggleAttribute('data-signal-visible', entry.isIntersecting);
    });

    observer.observe(steps);
    steps.setAttribute('data-signal-ready', '');
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ol ref={stepsRef} role="list" data-signal-paused={paused || undefined}>{children}</ol>
      <button type="button" data-signal-control onClick={() => setPaused((value) => !value)}>
        {paused ? 'Resume signal animation' : 'Pause signal animation'}
      </button>
    </>
  );
}
