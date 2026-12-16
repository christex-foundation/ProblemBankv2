import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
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
      <SiteNav active="suggest" />
      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">
        <SuggestTopicForm />
      </main>
      {/* Compact single-line footer on mobile so the whole Typeform view fits without scrolling; full footer on desktop. */}
      <footer className="md:hidden border-t border-foreground/10 px-6 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] flex items-center justify-between gap-4 bg-background text-foreground">
        <p className="text-[9.5px] uppercase tracking-[0.14em] text-muted num">
          © 2026 Problem Bank
        </p>
        <Link
          href="/terms"
          className="text-[9.5px] uppercase tracking-[0.18em] text-accent hover:text-foreground transition-soft"
        >
          Terms &amp; Privacy
        </Link>
      </footer>
      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
}
