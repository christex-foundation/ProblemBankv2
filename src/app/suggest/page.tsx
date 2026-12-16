import type { Metadata } from 'next';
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
      <Footer />
    </div>
  );
}
