import type { Metadata } from 'next';
import Link from 'next/link';
import { SOCIAL_LINKS } from '@/components/Footer';
import { SuggestTopicForm } from './suggest-topic-form';
import { buildPageMetadata, SUGGEST_OG_IMAGE } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Suggest a topic',
  socialTitle: 'Suggest a topic · Problem Bank',
  description:
    'Help shape what Christex Foundation researches next. Suggest a topic or question that matters to you.',
  path: '/suggest',
  image: SUGGEST_OG_IMAGE,
  robots: { index: false, follow: true },
});

export default function SuggestTopicPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      {/* 50/50 split header: left 50% Navy, right 50% Warm Paper on desktop; seamless Navy bar on mobile. */}
      <header className="sticky top-0 z-30 pt-[env(safe-area-inset-top)] bg-navy lg:bg-[linear-gradient(90deg,var(--navy)_50%,var(--background)_50%)] relative">
        <nav
          aria-label="Primary"
          className="px-4 sm:px-6 md:px-10 py-3.5 sm:py-4 flex items-center justify-between gap-4 max-w-[1300px] mx-auto w-full"
        >
          <Link href="/" className="flex items-center gap-2 sm:gap-3 shrink-0 text-on-dark">
            <img
              src="/brand/mark-inverse.svg"
              alt=""
              width={24}
              height={24}
              className="h-5 w-5 sm:h-6 sm:w-6"
            />
            <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.22em] font-semibold whitespace-nowrap">
              Problem Bank
            </span>
          </Link>

          <div className="flex items-center gap-3.5 sm:gap-6 text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.22em] whitespace-nowrap">
            <Link
              href="/library"
              className="inline-flex items-center py-2.5 -my-2.5 text-on-dark/75 hover:text-on-dark lg:text-foreground/70 lg:hover:text-foreground transition-soft"
            >
              Library
            </Link>
            <Link
              href="/suggest"
              aria-current="page"
              className="hidden lg:inline-flex items-center py-2.5 -my-2.5 text-foreground font-semibold transition-soft"
            >
              Suggest a topic
            </Link>
          </div>
        </nav>
        {/* Split bottom hairline matching each side's surface */}
        <div className="grid grid-cols-1 lg:grid-cols-2 h-px w-full">
          <div className="bg-on-dark/12" />
          <div className="hidden lg:block bg-foreground/10" />
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex flex-col focus:outline-none"
      >
        <SuggestTopicForm />
      </main>

      {/* 50/50 split footer keeping standard Brand (left) -> Social -> Terms & Copyright (right) positions. */}
      <footer className="relative bg-background text-foreground lg:bg-[linear-gradient(90deg,var(--navy)_50%,var(--background)_50%)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-px w-full">
          <div className="bg-foreground/15 lg:bg-on-dark/12" />
          <div className="hidden lg:block bg-foreground/15" />
        </div>

        <div className="px-6 md:px-10 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-0 items-center">
          {/* Left 50% (Navy on desktop, Paper on mobile): standard Brand lockup */}
          <div className="lg:pr-10">
            <Link href="/" className="flex items-center gap-3 w-fit text-foreground lg:text-on-dark">
              <img
                src="/brand/mark.svg"
                alt=""
                width={26}
                height={26}
                className="h-[26px] w-[26px] lg:hidden"
              />
              <img
                src="/brand/mark-inverse.svg"
                alt=""
                width={26}
                height={26}
                className="hidden lg:block h-[26px] w-[26px]"
              />
              <span className="flex flex-col gap-1.5">
                <span className="text-[11px] uppercase tracking-[0.22em] font-semibold leading-none">
                  Problem Bank
                </span>
                <span className="text-[8.5px] uppercase tracking-[0.18em] leading-none text-muted lg:text-on-dark/70">
                  Christex Foundation
                </span>
              </span>
            </Link>
          </div>

          {/* Right 50% (Warm Paper): Social icons + Terms & Copyright in normal order */}
          <div className="lg:pl-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <nav
              aria-label="Social"
              className="flex items-center justify-between -mx-2.5 sm:justify-start sm:gap-1 lg:mx-0 lg:gap-0.5"
            >
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="inline-flex items-center justify-center min-w-10 min-h-11 sm:min-w-11 lg:min-w-10 lg:min-h-10 text-foreground/65 hover:text-foreground hover:bg-foreground/[0.05] active:scale-[0.95] transition-soft"
                >
                  <Icon size={18} aria-hidden />
                </a>
              ))}
            </nav>

            <div className="flex flex-row-reverse flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-5 border-t border-foreground/10 lg:flex-col lg:items-end lg:justify-start lg:gap-2 lg:pt-0 lg:border-t-0 shrink-0">
              <Link
                href="/terms"
                className="inline-flex items-center py-2 -my-2 lg:py-0 lg:my-0 text-[9.5px] uppercase tracking-[0.18em] text-accent hover:text-foreground transition-soft link-underline w-fit"
              >
                Terms &amp; Privacy
              </Link>
              <p className="text-[9.5px] uppercase tracking-[0.14em] text-muted num">
                © 2026 Problem Bank
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
