'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          background: '#F4EDE0',
          color: '#16130E',
          fontFamily: 'system-ui, sans-serif',
          padding: '4rem 1rem',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Something went wrong
        </h1>
        <p style={{ color: '#6E6A62', marginBottom: '1.5rem' }}>
          {error.message || 'Unexpected error'}
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            background: '#16130E',
            color: '#F4EDE0',
            border: 0,
            padding: '0.625rem 1.25rem',
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
