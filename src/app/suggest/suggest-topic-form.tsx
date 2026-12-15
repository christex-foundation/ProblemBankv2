'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';

const fieldClass = 'mt-2 w-full min-w-0 border border-foreground/25 bg-background px-4 py-3 text-base text-foreground placeholder:text-muted hover:border-foreground/45 focus:outline-2 focus:outline-accent focus:outline-offset-2 transition-soft';

export function SuggestTopicForm() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState('');

  return (
    <form
      className="bg-paper border border-foreground/15 p-6 md:p-8"
      aria-label="Suggest a research topic"
      aria-busy={sending}
      onChange={() => setFeedback('')}
      onSubmit={async (event) => {
        event.preventDefault();
        if (sending) return;
        const form = event.currentTarget;
        const values = new FormData(form);
        setSending(true);
        setFeedback('');
        try {
          const response = await fetch('/api/suggestions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: AbortSignal.timeout(25000),
            body: JSON.stringify(Object.fromEntries(values)),
          });
          let result: { ok?: unknown; error?: unknown } | null = null;
          try {
            result = await response.json();
          } catch {
            result = null;
          }
          if (response.ok && result?.ok === true) {
            form.reset();
            setFeedback('Thank you. Your suggestion has been received by Christex for review.');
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
                : 'We couldn’t confirm delivery. Please wait before trying again to avoid sending it twice.',
            );
          } else {
            setFeedback(
              typeof result?.error === 'string'
                ? result.error
                : 'We couldn’t send your suggestion. Please try again later.',
            );
          }
        } catch {
          setFeedback('We couldn’t confirm delivery. Please wait before trying again to avoid sending it twice.');
        } finally {
          setSending(false);
        }
      }}
    >
      <fieldset disabled={sending} className="min-w-0">
        <legend className="sr-only">Research suggestion</legend>
        <div hidden>
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" autoComplete="off" tabIndex={-1} />
        </div>
        <p className="border-b border-foreground/15 pb-4 text-xs text-muted">
          Only the topic is required.
        </p>

        <div className="mt-6">
          <label htmlFor="topic" className="text-sm font-medium">Topic or question <span className="text-accent" aria-hidden>*</span></label>
          <input id="topic" name="topic" required maxLength={200} placeholder="Your topic or question" className={fieldClass} />
        </div>

        <div className="mt-5">
          <label htmlFor="elaboration" className="text-sm font-medium">Tell us more <span className="font-normal text-muted">(optional)</span></label>
          <textarea id="elaboration" name="elaboration" rows={3} maxLength={2000} aria-describedby="elaboration-hint" placeholder="Why does it matter? Who or where does it affect?" className={`${fieldClass} resize-y min-h-28`} />
          <p id="elaboration-hint" className="mt-2 text-xs leading-relaxed text-muted">A few sentences are enough. Please avoid sensitive personal details.</p>
        </div>

        <fieldset className="mt-7 border-t border-foreground/15 pt-5">
          <legend className="sr-only">Optional name and contact details</legend>
          <h3 className="text-sm font-medium">Stay in touch <span className="font-normal text-muted">(optional)</span></h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">Leave an email or phone number if you’d like Christex to follow up.</p>
          <div className="mt-4">
            <label htmlFor="name" className="text-sm font-medium">Name <span className="font-normal text-muted">(optional)</span></label>
            <input id="name" name="name" autoComplete="name" maxLength={150} className={fieldClass} />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="text-sm font-medium">Email <span className="font-normal text-muted">(optional)</span></label>
              <input id="email" name="email" type="email" autoComplete="email" autoCapitalize="none" autoCorrect="off" maxLength={254} className={fieldClass} />
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-medium">Phone <span className="font-normal text-muted">(optional)</span></label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" enterKeyHint="send" maxLength={50} className={fieldClass} />
            </div>
          </div>
        </fieldset>

        <div className="mt-7 border-t border-foreground/15 pt-5">
          <p className="mb-4 text-xs leading-relaxed text-muted">
            Your suggestion and any contact details are shared privately with Christex through our service providers. Read our <Link href="/terms#privacy" className="underline underline-offset-4 hover:text-foreground">privacy policy</Link>.
          </p>
          <button type="submit" disabled={sending} className="group w-full sm:w-auto inline-flex items-center justify-center gap-6 bg-accent text-paper hover:bg-foreground active:scale-[0.97] disabled:active:scale-100 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 transition-soft cursor-pointer disabled:opacity-60 disabled:cursor-wait px-6 py-3 text-sm font-medium">
            {sending ? 'Sending…' : 'Send suggestion'} <FiArrowUpRight size={18} aria-hidden className="transition-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <p className="mt-3 text-xs leading-relaxed text-muted">Suggesting a topic does not guarantee a report.</p>
        </div>
      </fieldset>
      <p role="status" className="text-sm leading-relaxed text-muted">
        {feedback && <span className="block mt-3">{feedback}</span>}
      </p>
    </form>
  );
}
