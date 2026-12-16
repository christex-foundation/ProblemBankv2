'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight, FiCheck, FiLock } from 'react-icons/fi';

const STARTER_PROMPTS = [
  'Power reliability outside Freetown',
  'Youth access to startup credit',
  'Maternal clinic transport gaps',
  'Market food waste & cold storage',
];

type Step = 0 | 1 | 2 | 3 | 4;

export function SuggestTopicForm() {
  const [step, setStep] = useState<Step>(0);
  const [topic, setTopic] = useState('');
  const [elaboration, setElaboration] = useState('');
  const [wantsFollowUp, setWantsFollowUp] = useState<boolean | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');

  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [submittedAnon, setSubmittedAnon] = useState(true);

  const hasNavigatedRef = useRef(false);
  const topicInputRef = useRef<HTMLInputElement>(null);
  const elabInputRef = useRef<HTMLTextAreaElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Focus active step input only after the user starts navigating between steps
  // (avoids unexpectedly popping the software keyboard on mobile page load).
  useEffect(() => {
    if (!hasNavigatedRef.current) return;
    const id = window.requestAnimationFrame(() => {
      if (step === 0) topicInputRef.current?.focus();
      else if (step === 1) elabInputRef.current?.focus();
      else if (step === 3) nameInputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(id);
  }, [step]);

  async function submitSuggestion(includeContact: boolean) {
    if (sending) return;
    const trimmedTopic = topic.trim();
    if (!trimmedTopic) {
      setError('Please enter a topic or question.');
      setStep(0);
      return;
    }
    const trimmedEmail = email.trim();
    if (includeContact && trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address, or leave it blank.');
      return;
    }

    setSending(true);
    setError('');
    try {
      const payload: Record<string, string> = {
        topic: trimmedTopic,
        elaboration: elaboration.trim(),
        website,
      };
      if (includeContact) {
        payload.name = name.trim();
        payload.email = trimmedEmail;
        payload.phone = phone.trim();
      }

      const response = await fetch('/api/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(25000),
        body: JSON.stringify(payload),
      });

      let result: { ok?: unknown; error?: unknown } | null = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      if (response.ok && result?.ok === true) {
        setSubmittedAnon(!includeContact || (!name.trim() && !trimmedEmail && !phone.trim()));
        hasNavigatedRef.current = true;
        setStep(4);
      } else if (response.status === 429) {
        setError(
          typeof result?.error === 'string'
            ? result.error
            : 'Too many requests right now. Please wait a moment and try again.',
        );
      } else if (response.status === 504) {
        setError(
          typeof result?.error === 'string'
            ? result.error
            : 'We couldn’t confirm delivery. Please wait before trying again to avoid sending it twice.',
        );
      } else {
        setError(
          typeof result?.error === 'string'
            ? result.error
            : 'We couldn’t send your suggestion. Please try again later.',
        );
      }
    } catch {
      setError('We couldn’t confirm delivery. Please wait before trying again to avoid sending it twice.');
    } finally {
      setSending(false);
    }
  }

  function goToStep(next: Step) {
    hasNavigatedRef.current = true;
    setError('');
    setStep(next);
  }

  function advanceFromTopic() {
    if (!topic.trim()) {
      setError('Enter a topic or question to continue.');
      topicInputRef.current?.focus();
      return;
    }
    goToStep(1);
  }

  function chooseAnonymous() {
    if (sending) return;
    setWantsFollowUp(false);
    void submitSuggestion(false);
  }

  function chooseFollowUp() {
    if (sending) return;
    setWantsFollowUp(true);
    goToStep(3);
  }

  function resetAll() {
    hasNavigatedRef.current = true;
    setTopic('');
    setElaboration('');
    setWantsFollowUp(null);
    setName('');
    setEmail('');
    setPhone('');
    setWebsite('');
    setError('');
    setStep(0);
  }

  // Desktop keyboard shortcuts A / B on the privacy step.
  useEffect(() => {
    if (step !== 2 || sending) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const key = event.key.toLowerCase();
      if (key === 'a') {
        event.preventDefault();
        setWantsFollowUp(false);
        void submitSuggestion(false);
      } else if (key === 'b') {
        event.preventDefault();
        setWantsFollowUp(true);
        hasNavigatedRef.current = true;
        setError('');
        setStep(3);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, sending, topic, elaboration, website]);

  const totalSteps = wantsFollowUp ? 4 : 3;
  const progressPct = step === 4 ? 100 : Math.round(((step + 1) / totalSteps) * 100);

  const railSteps: Array<{ idx: Step; name: string; preview: string }> = [
    { idx: 0, name: 'Topic', preview: topic.trim() || 'Required' },
    { idx: 1, name: 'Context', preview: elaboration.trim() || 'Optional background' },
    {
      idx: 2,
      name: 'Privacy',
      preview:
        wantsFollowUp === false
          ? 'Anonymous'
          : wantsFollowUp === true
            ? 'Follow-up requested'
            : 'Your choice',
    },
    ...(wantsFollowUp
      ? [
          {
            idx: 3 as Step,
            name: 'Contact',
            preview: email.trim() || name.trim() || phone.trim() || 'All fields optional',
          },
        ]
      : []),
  ];

  const contactSummary = [name.trim(), email.trim(), phone.trim()].filter(Boolean).join(' · ');

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2">
      {/* ─── Left 50% Deep Navy Mission & Live Dossier Rail ─── */}
      <aside className="bg-navy text-on-dark px-6 pt-5 pb-6 sm:px-8 lg:px-14 xl:px-20 lg:py-16 flex flex-col justify-between gap-6 lg:gap-12">
        <div className="w-full max-w-[460px] lg:ml-auto lg:mr-4">
          <div className="text-[10px] uppercase tracking-[0.22em] font-semibold text-brass">
            Research Intake
          </div>
          <h1 className="mt-2.5 text-2xl sm:text-3xl lg:text-5xl font-black tracking-[-0.03em] leading-[1.04] text-on-dark text-balance">
            Shape what we <span className="text-brass">research next.</span>
          </h1>
          <p className="hidden lg:block mt-5 font-serif text-lg leading-[1.55] text-on-dark/75 max-w-[36ch]">
            A question you keep coming back to, a local issue in Sierra Leone,
            or a gap in public data.
          </p>

          {/* Live stepped progress rail */}
          <ol
            aria-label="Form progress"
            className="mt-5 lg:mt-10 flex flex-row flex-wrap gap-2 lg:flex-col lg:gap-4"
          >
            {railSteps.map((item) => {
              const isActive = step === item.idx;
              const isDone = step > item.idx;
              const canJump = isDone && step < 4 && !sending;
              return (
                <li key={item.name} className="min-w-0">
                  <button
                    type="button"
                    disabled={!canJump}
                    onClick={() => canJump && goToStep(item.idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`flex items-start gap-2.5 lg:gap-3.5 text-left transition-soft ${
                      isActive
                        ? 'opacity-100'
                        : isDone
                          ? 'opacity-80 hover:opacity-100 cursor-pointer'
                          : 'opacity-40 cursor-default'
                    }`}
                  >
                    <span
                      className={`num shrink-0 size-6 border flex items-center justify-center text-[10px] font-bold transition-soft ${
                        isActive
                          ? 'border-brass bg-brass text-foreground'
                          : isDone
                            ? 'border-brass/70 text-brass'
                            : 'border-on-dark/30 text-on-dark/70'
                      }`}
                    >
                      {isDone ? (
                        <FiCheck size={12} aria-hidden />
                      ) : (
                        String(item.idx + 1).padStart(2, '0')
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] leading-6 lg:leading-tight">
                        {item.name}
                      </span>
                      <span className="hidden lg:block mt-1 text-xs text-on-dark/60 truncate max-w-[26ch]">
                        {item.preview}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Private-by-design pledge (desktop rail footer) */}
        <div className="hidden lg:flex items-start gap-3 border-t border-on-dark/15 pt-6 w-full max-w-[460px] lg:ml-auto lg:mr-4">
          <FiLock className="mt-0.5 shrink-0 text-brass" size={16} aria-hidden />
          <div>
            <p className="text-xs font-semibold tracking-[0.02em] text-on-dark">
              Your idea. Your choice to stay anonymous.
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-on-dark/65">
              No account needed. Leave contact details blank to stay anonymous.
              Submissions go to Christex Foundation for private review, never a
              public board.
            </p>
          </div>
        </div>
      </aside>

      {/* ─── Right 50% Warm Paper Typeform Stage ─── */}
      <section className="flex flex-col bg-background text-foreground">
        {/* Slim 2px oxblood progress hairline */}
        <div className="h-[2px] w-full bg-foreground/10 shrink-0">
          <div
            className="h-full bg-accent transition-[width] duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <form
          aria-label="Suggest a research topic"
          aria-busy={sending}
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (step === 0) advanceFromTopic();
            else if (step === 1) goToStep(2);
            else if (step === 3) void submitSuggestion(true);
          }}
          className="flex-1 flex flex-col justify-center px-6 py-10 sm:px-10 md:px-14 lg:px-14 xl:px-20"
        >
          {/* Honeypot field for spam detection */}
          <div hidden>
            <label htmlFor="website">Leave this field empty</label>
            <input
              id="website"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              autoComplete="off"
              tabIndex={-1}
            />
          </div>

          <fieldset disabled={sending} className="w-full max-w-[520px] mx-auto lg:mx-0 lg:ml-4 min-w-0">
            <legend className="sr-only">Research suggestion</legend>

            {step === 0 && (
              <div key="step-0" className="panel-swap">
                <div className="num text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  01 &rarr; Required
                </div>
                <h2 className="mt-3.5 text-2xl sm:text-3xl md:text-4xl font-black tracking-[-0.025em] leading-[1.1] text-foreground">
                  What should Problem Bank research next?
                </h2>
                <p className="mt-3 font-serif text-base sm:text-lg leading-[1.55] text-muted max-w-[46ch]">
                  Name a problem in your community or a question about Sierra
                  Leone that deserves rigorous evidence.
                </p>

                <label htmlFor="topic" className="sr-only">
                  Topic or question
                </label>
                <input
                  ref={topicInputRef}
                  id="topic"
                  name="topic"
                  type="text"
                  required
                  maxLength={200}
                  enterKeyHint="next"
                  value={topic}
                  onChange={(e) => {
                    setTopic(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Type a problem or question…"
                  className="mt-7 w-full min-w-0 bg-transparent border-0 border-b-2 border-foreground/25 py-3 text-lg sm:text-2xl text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none transition-soft"
                />

                <div className="mt-4 flex flex-wrap gap-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => {
                        setTopic(prompt);
                        setError('');
                        topicInputRef.current?.focus();
                      }}
                      className="rounded-full border border-foreground/15 bg-foreground/[0.025] px-3 py-1.5 text-xs text-foreground/75 hover:border-accent hover:text-accent hover:bg-accent/[0.05] active:scale-[0.97] transition-soft cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                {error && (
                  <p role="alert" className="mt-3 text-sm font-medium text-accent">
                    {error}
                  </p>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="group inline-flex min-h-12 items-center justify-center gap-3 bg-accent px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper hover:bg-foreground active:scale-[0.97] transition-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    Continue
                    <FiArrowRight
                      size={15}
                      aria-hidden
                      className="transition-soft group-hover:translate-x-1"
                    />
                  </button>
                  <span className="hidden sm:inline text-xs text-muted">
                    press <strong className="font-semibold text-foreground">Enter ↵</strong>
                  </span>
                </div>
              </div>
            )}

            {step === 1 && (
              <div key="step-1" className="panel-swap">
                <div className="num text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  02 &rarr; <span className="text-muted font-medium">Optional</span>
                </div>
                <h2 className="mt-3.5 text-2xl sm:text-3xl md:text-4xl font-black tracking-[-0.025em] leading-[1.1] text-foreground">
                  Why does it matter — and who does it affect?
                </h2>
                <p className="mt-3 font-serif text-base sm:text-lg leading-[1.55] text-muted max-w-[48ch]">
                  A few sentences help our researchers scope where to begin.
                  Please avoid sensitive personal details.
                </p>

                <label htmlFor="elaboration" className="sr-only">
                  Tell us more (optional)
                </label>
                <textarea
                  ref={elabInputRef}
                  id="elaboration"
                  name="elaboration"
                  rows={4}
                  maxLength={2000}
                  value={elaboration}
                  onChange={(e) => setElaboration(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      goToStep(2);
                    }
                  }}
                  placeholder="Where is this happening? What evidence is missing?"
                  className="mt-6 w-full min-w-0 bg-transparent border-0 border-b-2 border-foreground/25 py-3 text-base sm:text-lg leading-relaxed text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none resize-y min-h-28 transition-soft"
                />
                <div className="mt-2 flex items-center justify-between text-[11px] text-muted num">
                  <span>Shift + Enter for a new line</span>
                  <span>{elaboration.length} / 2000</span>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="group inline-flex min-h-12 items-center justify-center gap-3 bg-accent px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper hover:bg-foreground active:scale-[0.97] transition-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    Continue
                    <FiArrowRight
                      size={15}
                      aria-hidden
                      className="transition-soft group-hover:translate-x-1"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setElaboration('');
                      goToStep(2);
                    }}
                    className="min-h-11 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted hover:text-foreground transition-soft cursor-pointer"
                  >
                    Skip
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStep(0)}
                    className="min-h-11 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted hover:text-foreground transition-soft cursor-pointer"
                  >
                    &larr; Back
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div key="step-2" className="panel-swap">
                <div className="num text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  03 &rarr; <span className="text-muted font-medium">Privacy</span>
                </div>
                <h2 className="mt-3.5 text-2xl sm:text-3xl md:text-4xl font-black tracking-[-0.025em] leading-[1.1] text-foreground">
                  Would you like Christex to follow up?
                </h2>
                <p className="mt-3 font-serif text-base sm:text-lg leading-[1.55] text-muted max-w-[46ch]">
                  Suggestions are reviewed privately by Christex Foundation,
                  never posted publicly.
                </p>

                <div className="mt-7 flex flex-col gap-3 max-w-[500px]">
                  <button
                    type="button"
                    onClick={chooseAnonymous}
                    disabled={sending}
                    className="group w-full border border-foreground/22 bg-paper/80 px-4 py-4 flex items-center gap-4 text-left hover:border-accent hover:bg-accent/[0.05] active:scale-[0.985] disabled:opacity-60 disabled:cursor-wait transition-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="size-7 shrink-0 border border-foreground/30 bg-background flex items-center justify-center text-xs font-bold text-foreground group-hover:border-accent group-hover:bg-accent group-hover:text-paper transition-soft">
                      A
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold text-foreground">
                        {sending && wantsFollowUp === false
                          ? 'Sending suggestion…'
                          : 'Stay anonymous & send now'}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">
                        Submit immediately with no contact details.
                      </span>
                    </span>
                    <FiArrowUpRight
                      size={17}
                      aria-hidden
                      className="shrink-0 text-muted group-hover:text-accent transition-soft"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={chooseFollowUp}
                    disabled={sending}
                    className="group w-full border border-foreground/22 bg-paper/80 px-4 py-4 flex items-center gap-4 text-left hover:border-accent hover:bg-accent/[0.05] active:scale-[0.985] disabled:opacity-60 transition-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="size-7 shrink-0 border border-foreground/30 bg-background flex items-center justify-center text-xs font-bold text-foreground group-hover:border-accent group-hover:bg-accent group-hover:text-paper transition-soft">
                      B
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold text-foreground">
                        Leave my contact details
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">
                        Optional name, email, or phone so researchers can reach
                        out.
                      </span>
                    </span>
                    <FiArrowRight
                      size={17}
                      aria-hidden
                      className="shrink-0 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-soft"
                    />
                  </button>
                </div>

                {error && (
                  <p role="alert" className="mt-4 text-sm font-medium text-accent">
                    {error}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="min-h-11 px-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted hover:text-foreground transition-soft cursor-pointer"
                  >
                    &larr; Back
                  </button>
                  <span className="hidden sm:inline text-xs text-muted">
                    press <strong className="font-semibold text-foreground">A</strong> or{' '}
                    <strong className="font-semibold text-foreground">B</strong>
                  </span>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-muted max-w-[52ch]">
                  Shared privately with Christex via Airtable. Suggesting a
                  topic does not guarantee a report. Read our{' '}
                  <Link
                    href="/terms#privacy"
                    className="underline underline-offset-4 hover:text-foreground transition-soft"
                  >
                    privacy policy
                  </Link>
                  .
                </p>
              </div>
            )}

            {step === 3 && (
              <div key="step-3" className="panel-swap">
                <div className="num text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  04 &rarr; <span className="text-muted font-medium">All fields optional</span>
                </div>
                <h2 className="mt-3.5 text-2xl sm:text-3xl md:text-4xl font-black tracking-[-0.025em] leading-[1.1] text-foreground">
                  How can our team reach you?
                </h2>
                <p className="mt-3 font-serif text-base sm:text-lg leading-[1.55] text-muted max-w-[46ch]">
                  Share whichever details you prefer — everything stays private.
                </p>

                <div className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
                    >
                      Name (optional)
                    </label>
                    <input
                      ref={nameInputRef}
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={150}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full min-w-0 bg-transparent border-0 border-b border-foreground/25 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none transition-soft"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
                      >
                        Email (optional)
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        autoCorrect="off"
                        maxLength={254}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full min-w-0 bg-transparent border-0 border-b border-foreground/25 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none transition-soft"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted"
                      >
                        Phone / WhatsApp (optional)
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        enterKeyHint="send"
                        maxLength={50}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+232 …"
                        className="mt-1.5 w-full min-w-0 bg-transparent border-0 border-b border-foreground/25 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none transition-soft"
                      />
                    </div>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="mt-4 text-sm font-medium text-accent">
                    {error}
                  </p>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={sending}
                    className="group w-full sm:w-auto inline-flex min-h-12 items-center justify-center gap-3 bg-accent px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper hover:bg-foreground active:scale-[0.97] disabled:opacity-60 disabled:cursor-wait transition-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {sending ? 'Sending…' : 'Send suggestion'}
                    <FiArrowUpRight
                      size={16}
                      aria-hidden
                      className="transition-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className="min-h-11 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted hover:text-foreground transition-soft cursor-pointer"
                  >
                    &larr; Back
                  </button>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-muted max-w-[52ch]">
                  Stored privately in Airtable for Christex Foundation review.
                  Suggesting a topic does not guarantee a report. Read our{' '}
                  <Link
                    href="/terms#privacy"
                    className="underline underline-offset-4 hover:text-foreground transition-soft"
                  >
                    privacy policy
                  </Link>
                  .
                </p>
              </div>
            )}

            {step === 4 && (
              <div key="step-4" className="panel-swap" role="status" aria-live="polite">
                <div className="size-11 bg-accent text-paper flex items-center justify-center">
                  <FiCheck size={22} aria-hidden />
                </div>
                <h2 className="mt-5 text-3xl sm:text-4xl font-black tracking-[-0.025em] leading-[1.08] text-foreground">
                  Received for review.
                </h2>
                <p className="mt-3 font-serif text-base sm:text-lg leading-[1.55] text-muted max-w-[46ch]">
                  Thank you. Your suggestion has been sent privately to Christex
                  Foundation’s research team.
                </p>

                <div className="mt-6 border-l-[3px] border-accent bg-foreground/[0.03] px-5 py-4">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                    Topic submitted
                  </div>
                  <p className="mt-1.5 text-base font-medium text-foreground">
                    {topic.trim()}
                  </p>
                </div>

                <dl className="mt-5 border-t border-foreground/15 text-sm">
                  {elaboration.trim() && (
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6 py-3 border-b border-foreground/15">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted shrink-0">
                        Context
                      </dt>
                      <dd className="text-foreground/80 sm:text-right line-clamp-2">
                        {elaboration.trim()}
                      </dd>
                    </div>
                  )}
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6 py-3 border-b border-foreground/15">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted shrink-0">
                      Attribution
                    </dt>
                    <dd className="text-foreground/80 sm:text-right">
                      {submittedAnon ? 'Anonymous' : contactSummary}
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/library"
                    className="group inline-flex min-h-12 items-center justify-center gap-3 bg-accent px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper hover:bg-foreground active:scale-[0.97] transition-soft"
                  >
                    Browse the library
                    <FiArrowRight
                      size={15}
                      aria-hidden
                      className="transition-soft group-hover:translate-x-1"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="min-h-11 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted hover:text-foreground transition-soft cursor-pointer"
                  >
                    Suggest another topic
                  </button>
                </div>
              </div>
            )}
          </fieldset>
        </form>
      </section>
    </div>
  );
}
