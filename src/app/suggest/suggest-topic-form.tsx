'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
} from 'react-icons/fi';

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

  // Focus active step input only after the user starts moving between steps
  // so mobile keyboards don't unexpectedly pop open on initial page load.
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

  function stepBack() {
    if (step === 1) goToStep(0);
    else if (step === 2) goToStep(1);
    else if (step === 3) goToStep(2);
  }

  function stepForward() {
    if (step === 0) advanceFromTopic();
    else if (step === 1) goToStep(2);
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

  // Desktop keyboard shortcuts A / B on the privacy choice step.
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
  const contactSummary = [name.trim(), email.trim(), phone.trim()].filter(Boolean).join(' · ');

  const stepControls = (
    <div className="ml-auto inline-flex items-center gap-2 shrink-0">
      <span className="num text-[10px] uppercase tracking-[0.18em] text-muted mr-1">
        {String(step + 1).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
      </span>
      <button
        type="button"
        onClick={stepBack}
        disabled={step === 0 || sending}
        aria-label="Previous question"
        className="size-10 border border-foreground/20 inline-flex items-center justify-center text-foreground hover:border-foreground hover:bg-foreground/[0.04] active:scale-[0.95] disabled:opacity-30 disabled:cursor-default transition-soft cursor-pointer"
      >
        <FiArrowUp size={15} aria-hidden />
      </button>
      <button
        type="button"
        onClick={stepForward}
        disabled={step >= 2 || sending}
        aria-label="Next question"
        className="size-10 border border-foreground/20 inline-flex items-center justify-center text-foreground hover:border-foreground hover:bg-foreground/[0.04] active:scale-[0.95] disabled:opacity-30 disabled:cursor-default transition-soft cursor-pointer"
      >
        <FiArrowDown size={15} aria-hidden />
      </button>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col">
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
        className="flex-1 flex flex-col justify-center px-6 md:px-10 py-5 sm:py-8 md:py-16"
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

        {/* Centered Typeform question stage */}
        <div className="w-full">
          <fieldset disabled={sending} className="w-full max-w-[660px] mx-auto min-w-0">
            <legend className="sr-only">Research suggestion</legend>

            {step === 0 && (
              <div key="step-0" className="panel-swap">
                <div className="num text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  01 &rarr; Required
                </div>
                <h1 className="mt-2.5 sm:mt-3.5 text-[26px] sm:text-4xl md:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-foreground text-balance">
                  What should Problem Bank research next?
                </h1>
                <p className="mt-2.5 sm:mt-4 font-serif text-[15px] sm:text-lg md:text-xl leading-[1.5] text-muted max-w-[48ch]">
                  A question you keep coming back to, a local issue in Sierra
                  Leone, or a data gap that deserves a closer look.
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
                  className="mt-5 sm:mt-8 w-full min-w-0 bg-transparent border-0 border-b-2 border-foreground/25 py-2.5 sm:py-3 text-lg sm:text-2xl text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none transition-soft"
                />

                <div className="mt-3.5 sm:mt-4 flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => {
                        setTopic(prompt);
                        setError('');
                        topicInputRef.current?.focus();
                      }}
                      className="shrink-0 rounded-full border border-foreground/15 bg-foreground/[0.025] px-3 py-1.5 text-xs text-foreground/75 hover:border-accent hover:text-accent hover:bg-accent/[0.05] active:scale-[0.97] transition-soft cursor-pointer whitespace-nowrap"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                {error && (
                  <p role="alert" className="mt-2.5 text-sm font-medium text-accent">
                    {error}
                  </p>
                )}

                <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    type="submit"
                    className="group inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-3 bg-accent px-6 sm:px-7 py-3 sm:py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper hover:bg-foreground active:scale-[0.97] transition-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
                  {stepControls}
                </div>
              </div>
            )}

            {step === 1 && (
              <div key="step-1" className="panel-swap">
                <div className="num text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  02 &rarr; <span className="text-muted font-medium">Optional</span>
                </div>
                <h1 className="mt-2.5 sm:mt-3.5 text-[26px] sm:text-4xl md:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-foreground text-balance">
                  Why does it matter — and who does it affect?
                </h1>
                <p className="mt-2.5 sm:mt-4 font-serif text-[15px] sm:text-lg leading-[1.5] text-muted max-w-[48ch]">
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
                  rows={3}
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
                  className="mt-4 sm:mt-7 w-full min-w-0 bg-transparent border-0 border-b-2 border-foreground/25 py-2.5 sm:py-3 text-base sm:text-xl leading-relaxed text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none resize-y min-h-24 sm:min-h-28 transition-soft"
                />
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-muted num">
                  <span className="hidden sm:inline">Shift + Enter for a new line</span>
                  <span className="sm:ml-auto">{elaboration.length} / 2000</span>
                </div>

                <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    type="submit"
                    className="group inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-3 bg-accent px-6 sm:px-7 py-3 sm:py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper hover:bg-foreground active:scale-[0.97] transition-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
                    className="hidden sm:inline-flex items-center min-h-11 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted hover:text-foreground transition-soft cursor-pointer"
                  >
                    &larr; Back
                  </button>
                  {stepControls}
                </div>
              </div>
            )}

            {step === 2 && (
              <div key="step-2" className="panel-swap">
                <div className="num text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  03 &rarr; <span className="text-muted font-medium">Privacy</span>
                </div>
                <h1 className="mt-2.5 sm:mt-3.5 text-[26px] sm:text-4xl md:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-foreground text-balance">
                  Would you like Christex to follow up?
                </h1>
                <p className="mt-2.5 sm:mt-4 font-serif text-[15px] sm:text-lg leading-[1.5] text-muted max-w-[46ch]">
                  Submissions are reviewed privately by Christex Foundation —
                  never posted publicly.
                </p>

                <div className="mt-5 sm:mt-7 flex flex-col gap-2.5 sm:gap-3 max-w-[520px]">
                  <button
                    type="button"
                    onClick={chooseAnonymous}
                    disabled={sending}
                    className="group w-full border border-foreground/22 bg-paper/80 px-4 py-3.5 sm:py-4 flex items-center gap-3.5 sm:gap-4 text-left hover:border-accent hover:bg-accent/[0.05] active:scale-[0.985] disabled:opacity-60 disabled:cursor-wait transition-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="size-7 shrink-0 border border-foreground/30 bg-background flex items-center justify-center text-xs font-bold text-foreground group-hover:border-accent group-hover:bg-accent group-hover:text-paper transition-soft">
                      A
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14.5px] sm:text-[15px] font-semibold text-foreground">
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
                    className="group w-full border border-foreground/22 bg-paper/80 px-4 py-3.5 sm:py-4 flex items-center gap-3.5 sm:gap-4 text-left hover:border-accent hover:bg-accent/[0.05] active:scale-[0.985] disabled:opacity-60 transition-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="size-7 shrink-0 border border-foreground/30 bg-background flex items-center justify-center text-xs font-bold text-foreground group-hover:border-accent group-hover:bg-accent group-hover:text-paper transition-soft">
                      B
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14.5px] sm:text-[15px] font-semibold text-foreground">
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
                  <p role="alert" className="mt-3 text-sm font-medium text-accent">
                    {error}
                  </p>
                )}

                <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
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
                  {stepControls}
                </div>

                <p className="mt-4 sm:mt-5 text-[11.5px] sm:text-xs leading-relaxed text-muted max-w-[52ch]">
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
                <div className="num text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  04 &rarr; <span className="text-muted font-medium">All fields optional</span>
                </div>
                <h1 className="mt-2.5 sm:mt-3.5 text-[26px] sm:text-4xl md:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-foreground text-balance">
                  How can our team reach you?
                </h1>
                <p className="mt-2 sm:mt-4 font-serif text-[15px] sm:text-lg leading-[1.5] text-muted max-w-[46ch]">
                  Share whichever details you prefer — everything stays private.
                </p>

                <div className="mt-5 sm:mt-7 space-y-4 sm:space-y-5">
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
                      className="mt-1 w-full min-w-0 bg-transparent border-0 border-b border-foreground/25 py-2 sm:py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none transition-soft"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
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
                        className="mt-1 w-full min-w-0 bg-transparent border-0 border-b border-foreground/25 py-2 sm:py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none transition-soft"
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
                        className="mt-1 w-full min-w-0 bg-transparent border-0 border-b border-foreground/25 py-2 sm:py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none transition-soft"
                      />
                    </div>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="mt-3 text-sm font-medium text-accent">
                    {error}
                  </p>
                )}

                <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    type="submit"
                    disabled={sending}
                    className="group inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-3 bg-accent px-6 sm:px-7 py-3 sm:py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper hover:bg-foreground active:scale-[0.97] disabled:opacity-60 disabled:cursor-wait transition-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
                    className="hidden sm:inline-flex items-center min-h-11 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted hover:text-foreground transition-soft cursor-pointer"
                  >
                    &larr; Back
                  </button>
                  {stepControls}
                </div>

                <p className="mt-4 sm:mt-5 text-[11.5px] sm:text-xs leading-relaxed text-muted max-w-[52ch]">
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
                <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-foreground">
                  Received for review.
                </h1>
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
        </div>
      </form>
    </div>
  );
}
