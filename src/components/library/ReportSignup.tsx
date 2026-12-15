'use client';

import { useCallback, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { Modal } from '@/design/Modal';

export function ReportSignup({ reportId, title }: { reportId: string; title: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [feedback, setFeedback] = useState('');
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          if (!subscribed) setFeedback('');
          setOpen(true);
        }}
        className="group inline-flex min-h-11 -my-2.5 items-center gap-1.5 text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-accent cursor-pointer transition-soft active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        Notify me when published
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="transition-soft group-hover:translate-x-1"
          aria-hidden="true"
        >
          <path d="M4 12h16m-6-6 6 6-6 6" />
        </svg>
      </button>
      {open && createPortal(
        <Modal
          onClose={close}
          labelledBy={`${id}-title`}
          containerClassName="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          overlayClassName="modal-backdrop-enter absolute inset-0 bg-foreground/50"
          className="modal-enter relative max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto overscroll-contain bg-background p-6 sm:p-8"
          closeAriaLabel="Dismiss notification signup"
        >
          <h2 id={`${id}-title`} className="pr-10 text-3xl font-semibold leading-tight tracking-[-0.025em]">
            Notify me when published
          </h2>
          <p className="mt-4 font-serif text-lg leading-relaxed text-foreground/75">{title}</p>
          <form
            aria-label={`Publication update for ${title}`}
            aria-busy={sending}
            className="mt-7"
            onSubmit={async (event) => {
              event.preventDefault();
              if (sending || subscribed) return;
              const values = new FormData(event.currentTarget);
              setSending(true);
              setFeedback('');
              try {
                const response = await fetch('/api/report-subscriptions', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  signal: AbortSignal.timeout(25000),
                  body: JSON.stringify({ email: values.get('email'), reportId, website: values.get('website') }),
                });
                let result: { ok?: unknown; error?: unknown } | null = null;
                try {
                  result = await response.json();
                } catch {
                  result = null;
                }
                if (response.ok && result?.ok === true) {
                  setSubscribed(true);
                  setFeedback(`You’re on the list for “${title}”. We’ll email you when it’s published.`);
                } else if (response.status === 429) {
                  setFeedback(
                    typeof result?.error === 'string'
                      ? result.error
                      : 'Too many requests right now. Please wait a moment and try again.',
                  );
                } else if (response.status === 504) {
                  setFeedback(
                    typeof result?.error === 'string'
                      ? result.error
                      : 'We couldn’t confirm your signup. Please wait before trying again to avoid sending it twice.',
                  );
                } else {
                  setFeedback(
                    typeof result?.error === 'string'
                      ? result.error
                      : 'We couldn’t save your signup. Please try again later.',
                  );
                }
              } catch {
                setFeedback('We couldn’t confirm your signup. Please wait before trying again to avoid sending it twice.');
              } finally {
                setSending(false);
              }
            }}
            onChange={() => setFeedback('')}
          >
            <fieldset disabled={sending || subscribed} className="min-w-0">
              <legend className="sr-only">Publication notification signup</legend>
              <label htmlFor={id} className="text-sm font-medium">Email address</label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <input
                  id={id}
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  enterKeyHint="send"
                  placeholder="you@example.com"
                  aria-describedby={`${id}-hint`}
                  className="min-h-12 min-w-0 flex-1 border border-foreground/30 bg-background px-4 py-3 text-base placeholder:text-muted transition-soft hover:border-foreground/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                />
                <button type="submit" className="min-h-12 shrink-0 bg-accent px-6 py-3 text-sm font-semibold text-paper cursor-pointer transition-soft hover:bg-foreground active:scale-[0.97] disabled:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-default disabled:opacity-60">
                  {sending ? 'Saving…' : subscribed ? 'Subscribed' : 'Notify me'}
                </button>
              </div>
              <div hidden>
                <label htmlFor={`${id}-website`}>Leave this field empty</label>
                <input id={`${id}-website`} name="website" autoComplete="off" tabIndex={-1} disabled={sending || subscribed} />
              </div>
            </fieldset>
            <p id={`${id}-hint`} className="mt-3 text-sm leading-relaxed text-muted">
              An email when this report is published. No other updates.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              By selecting Notify me, you agree to Christex storing your email and report choice in Airtable for this notification.{' '}
              <Link href="/terms#privacy" className="underline underline-offset-4 hover:text-foreground">Privacy policy</Link>.
            </p>
            <p role="status" className="text-sm leading-relaxed text-foreground">
              {feedback && <span className="mt-4 block border-t border-foreground/15 pt-4">{feedback}</span>}
            </p>
          </form>
          <button
            type="button"
            onClick={close}
            aria-label="Close notification signup"
            className="absolute right-3 top-3 flex size-11 items-center justify-center text-muted cursor-pointer transition-soft hover:text-foreground hover:bg-foreground/[0.06] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-5 sm:top-5"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="m6 6 12 12M6 18 18 6" />
            </svg>
          </button>
        </Modal>,
        document.body,
      )}
    </>
  );
}
