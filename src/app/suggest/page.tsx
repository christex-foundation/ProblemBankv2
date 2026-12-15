import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowLeft, FiLock } from 'react-icons/fi';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
import { Container } from '@/design/primitives';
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
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteNav active="suggest" />
      <main id="main-content" tabIndex={-1} className="flex-1 px-6 md:px-10 py-10 md:py-16 focus:outline-none">
        <Container>
          <Link href="/library" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-soft link-underline">
            <FiArrowLeft aria-hidden className="transition-soft group-hover:-translate-x-1" /> Back to the library
          </Link>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.05] text-balance">
                What should we <span className="text-accent">research next?</span>
              </h1>
              <p className="mt-6 text-base md:text-lg leading-relaxed text-muted max-w-[38ch]">
                A question you keep coming back to. A problem in your community.
                A gap in what we know about Sierra Leone. Tell Christex Foundation
                what deserves a closer look.
              </p>
              <div className="mt-8 lg:mt-12 border-t border-foreground/20 pt-5 flex gap-3 max-w-[38ch]">
                <FiLock className="mt-1 shrink-0 text-accent" size={18} aria-hidden />
                <div>
                  <h2 className="text-sm font-medium">Your idea. Your choice to stay anonymous.</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    No account needed. Leave your name and contact details blank
                    if you prefer. Suggestions are intended for private review
                    by Christex, not a public board.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <SuggestTopicForm />
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
