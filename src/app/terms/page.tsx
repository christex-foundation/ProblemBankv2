/* ──────────────────────────────────────────────────────────────────────────
 * Project-specific Terms of Use and Privacy Policy for Problem Bank.
 * This copy reflects the current product behavior but has not been reviewed
 * by qualified legal counsel. It should be reviewed before public launch.
 * This is not legal advice.
 * ────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';

import { Section, Container, RuleLine } from '@/design/primitives';
import { Eyebrow, Heading, Body, Lede } from '@/design/typography';
import { Reveal } from '@/design/motion';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
import { buildPageMetadata, SITE_OG_IMAGE } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Privacy',
  socialTitle: 'Terms & Privacy · Problem Bank',
  description:
    'Terms of use and privacy policy for Problem Bank, a Christex Foundation research library focused on Sierra Leone.',
  path: '/terms',
  image: SITE_OG_IMAGE,
});

// Hardcoded so the legal document carries a fixed effective date rather than
// being stamped with whatever date it happens to be rendered on.
const LAST_UPDATED = '14 December 2026';

const CONTACT_EMAIL = 'hello@christex.foundation';

type Block = { heading: string; paras: string[] };
type Part = { id: string; eyebrow: string; title: string; intro: string; blocks: Block[] };

const SECTIONS: Part[] = [
  {
    id: 'terms',
    eyebrow: 'Part I',
    title: 'Terms of Use',
    intro:
      'These terms govern your use of Problem Bank, including the public library, report pages, and forms for topic suggestions and report notifications.',
    blocks: [
      {
        heading: 'Who operates Problem Bank',
        paras: [
          'Problem Bank is operated by Christex Foundation. By accessing or using the site, you agree to these Terms of Use and to the Privacy Policy below. If you do not agree, please do not use the site.',
          'If you use Problem Bank on behalf of an organisation, you confirm that you are authorised to accept these terms on its behalf.',
        ],
      },
      {
        heading: 'What Problem Bank is',
        paras: [
          "Problem Bank is a public research library focused on Sierra Leone's unsolved problems. It publishes research entries and reports, including problem statements, summaries, data visualisations, and supporting context intended to inform builders, partners, investors, and the public.",
          'The site currently includes a landing page, a library index, individual report pages, a private topic suggestion form, and report publication notification signups. We may add, change, pause, or remove features, reports, or content at any time.',
        ],
      },
      {
        heading: 'Research content and sources',
        paras: [
          'Problem Bank content may be produced by Christex Foundation or may include material gathered from, prepared with, or contributed by other sources, including community participants, research partners, public data, and third-party materials. Where content comes from another source, that source may retain its own rights in that material.',
          'We make reasonable efforts to present research carefully, but Problem Bank content is provided for general information only. It may be incomplete, summarised, based on limited samples, or updated over time. You are responsible for evaluating whether the content is suitable for your purpose and for independently verifying information before relying on it.',
          'Nothing on Problem Bank constitutes legal, financial, medical, investment, or other professional advice. Inclusion of a problem, report, data point, organisation, link, or source does not mean Christex Foundation endorses it or guarantees its accuracy.',
        ],
      },
      {
        heading: 'Suggestions and report notifications',
        paras: [
          'You may suggest a research topic or question through the suggestion form. Only the topic is required; any explanation, name, email address, or phone number you provide is optional. Submitting a suggestion does not create an obligation for Christex Foundation to research, publish, respond to, or credit the suggestion.',
          'If you provide contact details with a suggestion, you agree that Christex Foundation may use them to follow up about that suggestion. If you sign up for a report notification, you agree that we may email you when that specific report is published.',
          'You must not submit unlawful, defamatory, infringing, malicious, or misleading content, or personal information that you do not have the right to share. Please avoid including sensitive personal information in suggestion fields unless it is necessary and you have the right to provide it.',
        ],
      },
      {
        heading: 'Your submissions',
        paras: [
          'You keep ownership of the content you submit, but by submitting a suggestion or related materials to Problem Bank, you give Christex Foundation a non-exclusive, worldwide, royalty-free licence to receive, store, review, reproduce, and use that submission for the purposes of operating Problem Bank, evaluating research priorities, conducting research, and improving the service.',
          'We may choose not to review, keep, or act on a submission. Suggestions are intended for private review by Christex Foundation and are not published as public comments on the site.',
        ],
      },
      {
        heading: 'Acceptable use',
        paras: [
          'You agree not to misuse Problem Bank. You must not attempt to gain unauthorised access to the site, its forms, or related systems; interfere with or overload the service; scrape or collect information in a way that harms the service; submit automated spam; or use the site in a way that violates applicable law or the rights of others.',
        ],
      },
      {
        heading: 'Intellectual property',
        paras: [
          'The Problem Bank name, branding, design, site software, and original materials created by Christex Foundation are owned by or licensed to Christex Foundation and are protected by applicable intellectual-property laws, except where third-party rights apply.',
          'You may view and share links to public Problem Bank pages for lawful, non-commercial informational purposes. You may not copy, reproduce, republish, sell, or create derivative works from site content except where allowed by law or with prior written permission from Christex Foundation or the relevant rights holder.',
        ],
      },
      {
        heading: 'Third-party links and services',
        paras: [
          'Problem Bank may link to third-party websites, social media profiles, documents, or resources, and it relies on third-party service providers to operate. We do not control third-party services and are not responsible for their content, availability, security, or practices. Your use of third-party services is subject to their own terms and policies.',
        ],
      },
      {
        heading: 'Disclaimers',
        paras: [
          'Problem Bank is provided on an "as is" and "as available" basis. To the fullest extent permitted by law, Christex Foundation disclaims all warranties, express or implied, including warranties of accuracy, completeness, fitness for a particular purpose, non-infringement, and uninterrupted or error-free operation.',
        ],
      },
      {
        heading: 'Limitation of liability',
        paras: [
          'To the fullest extent permitted by law, Christex Foundation and its directors, officers, employees, contributors, and partners will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of data, revenue, goodwill, or business opportunity, arising out of or in connection with your use of, inability to use, or reliance on Problem Bank or its content.',
        ],
      },
      {
        heading: 'Changes to these terms',
        paras: [
          'We may update these terms from time to time. When we do, we will revise the "last updated" date on this page. If changes are material, we may also provide notice on the site. Your continued use of Problem Bank after updated terms take effect means you accept them.',
        ],
      },
      {
        heading: 'Governing law',
        paras: [
          'These terms are governed by the laws of Sierra Leone, without regard to conflict-of-laws rules. Subject to any mandatory rights that apply under law, disputes arising from these terms or your use of Problem Bank will be subject to the jurisdiction of the courts of Sierra Leone.',
        ],
      },
      {
        heading: 'Contact',
        paras: [
          `Questions about these terms? Contact Christex Foundation at ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
  {
    id: 'privacy',
    eyebrow: 'Part II',
    title: 'Privacy Policy',
    intro:
      'This policy explains what information Problem Bank collects, how it is used, and the choices available to you.',
    blocks: [
      {
        heading: 'Information you provide',
        paras: [
          'Problem Bank does not require an account or sign-in to use the public library. We collect personal information only when you choose to provide it.',
          'If you submit a research suggestion, we receive the topic you provide and any optional information you choose to include: explanation, name, email address, and phone number. The suggestion form also includes a hidden website field used to detect automated spam submissions.',
          'If you ask to be notified when a report is published, we receive your email address, the report you selected, and the time of your signup.',
          'If you contact Christex Foundation directly, we receive the information you include in that message and any contact details you provide.',
        ],
      },
      {
        heading: 'Information processed automatically',
        paras: [
          'When you visit Problem Bank, our hosting and infrastructure providers may process technical information needed to deliver the site and keep it secure, such as IP address, browser and device information, requested pages, timestamps, and basic request logs.',
          'The application does not provide user accounts and does not set sign-in cookies. We do not currently use an in-app analytics tracker on the public site. Third-party sites you visit through links from Problem Bank may use their own cookies or tracking technologies under their own policies.',
        ],
      },
      {
        heading: 'How we use information',
        paras: [
          'We use information to operate and maintain Problem Bank, store and review research suggestions, send report publication notifications you requested, respond to enquiries, prevent abuse, monitor service reliability, and comply with legal obligations.',
          'We use research suggestions to understand what topics matter to people and to inform Christex Foundation research priorities. A suggestion may influence future research, but it does not guarantee a report, response, or publication.',
        ],
      },
      {
        heading: 'How we share information',
        paras: [
          'We do not sell your personal information. We do not publish your research suggestions or notification signup details on the public site.',
          'We share information with service providers that help us run Problem Bank. This includes hosting providers that deliver the site and Airtable, which we use as private storage for suggestion submissions and report notification signups. These providers process information on our instructions or as part of providing their services.',
          'We may also disclose information if we reasonably believe it is necessary to comply with law, respond to a valid legal request, protect the rights and safety of users or others, prevent fraud or abuse, or enforce our terms.',
        ],
      },
      {
        heading: 'International processing',
        paras: [
          'Our service providers may process or store information in countries other than Sierra Leone. Where that happens, we take reasonable steps to use reputable providers and to limit access to information needed to operate the service.',
        ],
      },
      {
        heading: 'Data retention',
        paras: [
          'We keep research suggestions and related contact details for as long as reasonably needed to review them, follow up where appropriate, maintain research records, and operate Problem Bank.',
          'We keep report notification signup details until we have sent the requested publication notification, unless you ask us to remove your details sooner or we need to keep them for legitimate operational or legal reasons. We may keep limited records as needed to prevent abuse, resolve disputes, or comply with legal obligations.',
        ],
      },
      {
        heading: 'Your choices and rights',
        paras: [
          'You can choose not to provide optional contact details when suggesting a topic. You can also ask us to remove your report notification signup or to access, correct, or delete personal information you have provided, subject to applicable law and legitimate operational needs.',
          `To make a privacy request, contact ${CONTACT_EMAIL}. We may need to confirm your identity or request enough information to locate the relevant record before acting on a request.`,
        ],
      },
      {
        heading: 'Security',
        paras: [
          'We take reasonable technical and organisational measures to protect personal information, including limiting access to submission data and using reputable service providers. No website, transmission method, or storage system is completely secure, so we cannot guarantee absolute security.',
        ],
      },
      {
        heading: "Children's privacy",
        paras: [
          'Problem Bank is not directed to children. If you believe a child has provided personal information to us through the site, contact us and we will take reasonable steps to review and remove it where appropriate.',
        ],
      },
      {
        heading: 'Changes to this policy',
        paras: [
          'We may update this Privacy Policy from time to time. When we do, we will revise the "last updated" date on this page. Your continued use of Problem Bank after an updated policy takes effect means you accept the updated policy.',
        ],
      },
      {
        heading: 'Contact',
        paras: [
          `For privacy questions or requests, contact Christex Foundation at ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="relative bg-background text-foreground min-h-screen flex flex-col">
      <SiteNav />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
      <article>
        {/* Hero */}
        <Section pad="sm">
          <Container size="narrow">
            <Reveal>
              <Eyebrow tone="accent" className="mb-5">
                Legal
              </Eyebrow>
            </Reveal>
            <Reveal delay={90}>
              <Heading level={1} size="h1">
                Terms &amp; Privacy
              </Heading>
            </Reveal>
            <Reveal delay={160}>
              <Body tone="muted" size="sm" className="mt-6 uppercase tracking-[0.22em]">
                Last updated: {LAST_UPDATED}
              </Body>
            </Reveal>
            <Reveal delay={220}>
              <Lede tone="muted" className="mt-8">
                These terms and this privacy policy explain how Problem Bank works, what
                you agree to when you use it, and how Christex Foundation handles
                information you choose to share.
              </Lede>
            </Reveal>
            <Reveal delay={260}>
              <Body tone="muted" size="sm" className="mt-4">
                This page is provided for general information and should be reviewed by
                qualified legal counsel before public launch.
              </Body>
            </Reveal>

            {/* In-page anchor nav */}
            <Reveal delay={320}>
              <nav
                aria-label="On this page"
                className="mt-10 flex flex-wrap gap-x-8 gap-y-2"
              >
                {SECTIONS.map((part) => (
                  <Link
                    key={part.id}
                    href={`#${part.id}`}
                    className="text-[11px] uppercase tracking-[0.22em] font-semibold text-muted hover:text-accent transition-soft link-underline"
                  >
                    {part.title}
                  </Link>
                ))}
              </nav>
            </Reveal>
          </Container>
        </Section>

        {/* Body */}
        <Section pad="md" className="pt-0">
          <Container size="narrow">
            {SECTIONS.map((part, partIndex) => (
              <section key={part.id} id={part.id} className="scroll-mt-28">
                {partIndex > 0 && <RuleLine className="mb-[10vh]" />}

                <Reveal>
                  <Eyebrow tone="accent" className="mb-4">
                    {part.eyebrow}
                  </Eyebrow>
                  <Heading level={2} size="h2">
                    {part.title}
                  </Heading>
                  <Lede tone="muted" className="mt-6">
                    {part.intro}
                  </Lede>
                </Reveal>

                <div className="mt-12 flex flex-col gap-10">
                  {part.blocks.map((block) => (
                    <Reveal key={block.heading}>
                      <Heading level={3} size="h3" className="mb-4">
                        {block.heading}
                      </Heading>
                      <div className="flex flex-col gap-4">
                        {block.paras.map((para, i) => (
                          <Body key={i}>{para}</Body>
                        ))}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </Container>
        </Section>
      </article>
      </main>

      <Footer />
    </div>
  );
}
