import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
import { Container, Section } from '@/design/primitives';

export const metadata: Metadata = {
  title: 'Upcoming reports · Problem Bank',
  description:
    'A preview of future additions to the Problem Bank research library. Report titles and release details appear here when confirmed.',
};

export default function UpcomingReportsPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteNav active="library" />

      <Section pad="sm" className="flex-1">
        <Container size="wide">
          <div className="pb-12 md:pb-16">
            <h1 className="max-w-[12ch] text-5xl font-black leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
              Upcoming <span className="text-accent">reports</span>
            </h1>
            <p className="mt-7 max-w-[48ch] font-serif text-xl leading-relaxed text-foreground/75 md:text-2xl">
              A look ahead at what&rsquo;s next for the Library.
              New research, before it reaches the shelf.
            </p>
          </div>

          <section aria-labelledby="announcements-heading" className="grid gap-6 border-t border-foreground py-10 md:grid-cols-2 md:gap-16 md:py-14">
            <h2 id="announcements-heading" className="max-w-[18ch] text-3xl font-semibold leading-tight tracking-[-0.025em] md:text-4xl">
              No reports announced yet.
            </h2>
            <div>
              <p className="max-w-[44ch] text-base leading-relaxed text-foreground/75">
                Report titles and release details will appear here when
                confirmed. In the meantime, explore the research already
                published in the Library.
              </p>
              <Link
                href="/library"
                className="mt-8 inline-flex min-h-11 items-center gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Browse published reports
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M4 12h16m-6-6 6 6-6 6" />
                </svg>
              </Link>
            </div>
          </section>
        </Container>
      </Section>

      <Footer />
    </main>
  );
}
