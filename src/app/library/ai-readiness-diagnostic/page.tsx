import type { Metadata } from 'next';
import Link from 'next/link';
import { LuArrowLeft } from 'react-icons/lu';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
import { Lede } from '@/design/typography';
import { AiPathwayExplorer } from '@/components/reports/ai-readiness/AiPathwayExplorer';
import { AiReportChapters } from '@/components/reports/ai-readiness/AiReportChapters';
import { AiIntroduction } from '@/components/reports/ai-readiness/AiIntroduction';
import { ReadinessLandscape } from '@/components/reports/ai-readiness/AiReportVisuals';
import styles from '@/components/reports/ai-readiness/AiReadiness.module.css';

export const metadata: Metadata = {
  title: 'Sierra Leone AI Readiness Diagnostic · Problem Bank',
  description: 'Explore Sierra Leone’s AI readiness through the World Bank’s findings on local data, connectivity, compute, skills, and responsible AI.',
};

export default function AiReadinessDiagnosticPage() {
  return (
    <main className="relative min-h-screen flex flex-col bg-background text-foreground">
      <SiteNav active="library" />
      <div className={styles.report}>
      <a href="#introduction" className={styles.skip}>Skip to the report</a>

      <article>
        <div className={styles.wrap}>
          <Link href="/library" className={styles.back}><LuArrowLeft aria-hidden="true" />Back to the Library</Link>
          <section className={styles.hero} aria-labelledby="report-title">
            <header className={styles.heroHeading}>
              <h1 id="report-title"><span className={styles.titleHighlight}>AI Readiness</span>{' '}<span>Diagnostic</span></h1>
              <p className={styles.location}><span className={styles.flag} aria-hidden="true" />Sierra Leone <span aria-hidden="true">·</span> 2026</p>
            </header>
            <div className={styles.heroCopy}>
              <Lede className={styles.heroDescription}>A practical path to AI.<br />Rooted in local needs.<br />Built on stronger foundations.</Lede>
              <p className={styles.byline}>Research by the World Bank · Visual adaptation by Problem Bank</p>
            </div>
            <ReadinessLandscape />
          </section>
        </div>

        <div className={styles.wrap}>
          <AiIntroduction />
          <section id="pathways" className={styles.section}><AiPathwayExplorer /></section>
          <AiReportChapters />
        </div>
      </article>
      </div>
      <Footer />
    </main>
  );
}
