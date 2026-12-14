/* ──────────────────────────────────────────────────────────────────────────
 * DRAFT — placeholder legal copy, NOT reviewed by counsel.
 * The Terms of Use and Privacy Policy text below is on-brand boilerplate to
 * stand up the page and fix the dead Footer link. It must be reviewed and
 * adjusted by a qualified lawyer before public launch. This is not legal advice.
 * ────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';

import { Section, Container, RuleLine } from '@/design/primitives';
import { Eyebrow, Heading, Body, Lede } from '@/design/typography';
import { Reveal } from '@/design/motion';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms & Privacy · Problem Bank',
  description:
    'Terms of use and privacy policy for Problem Bank by Christex Foundation.',
};

// Hardcoded so the legal document carries a fixed effective date rather than
// being stamped with whatever date it happens to be rendered on.
const LAST_UPDATED = '11 December 2026';

const CONTACT_EMAIL = 'hello@christex.foundation';

type Block = { heading: string; paras: string[] };
type Part = { id: string; eyebrow: string; title: string; intro: string; blocks: Block[] };

const SECTIONS: Part[] = [
  {
    id: 'terms',
    eyebrow: 'Part I',
    title: 'Terms of Use',
    intro:
      'These terms govern your use of Problem Bank. By accessing or using the site, you agree to them.',
    blocks: [
      {
        heading: 'Acceptance of these terms',
        paras: [
          'Problem Bank is operated by Christex Foundation. By accessing or using the site, you agree to be bound by these Terms of Use and by the Privacy Policy below. If you do not agree, please do not use the site.',
          'If you use Problem Bank on behalf of an organisation, you represent that you are authorised to accept these terms on its behalf.',
        ],
      },
      {
        heading: 'About Problem Bank',
        paras: [
          "Problem Bank is a research-backed library of Sierra Leone's unsolved problems, sourced, studied, and documented by Christex Foundation. It exists to inform builders, partners, and investors and to help connect them around real, well-defined problems.",
          'We may add, change, or remove features at any time. We may also limit, suspend, or discontinue all or part of the service.',
        ],
      },
      {
        heading: 'Acceptable use',
        paras: [
          'You agree not to misuse Problem Bank. In particular, you will not attempt to gain unauthorised access to the site or its systems; overload or disrupt the service; or use it to violate the rights of others or any applicable law.',
        ],
      },
      {
        heading: 'Intellectual property',
        paras: [
          'The Problem Bank name, branding, design, text, and software are owned by or licensed to Christex Foundation and are protected by intellectual-property laws. You may not copy, modify, or create derivative works from them except as permitted by these terms or by law.',
        ],
      },
      {
        heading: 'Third-party links',
        paras: [
          'Problem Bank may link to third-party sites, profiles, or resources that we do not control. We are not responsible for their content, policies, or practices, and including a link does not imply endorsement.',
        ],
      },
      {
        heading: 'Disclaimers',
        paras: [
          'Problem Bank, including its research and library content, is provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied, including fitness for a particular purpose and non-infringement. We do not warrant that the content is complete, accurate, or up to date, or that the service will be uninterrupted or error-free. Nothing on the site constitutes professional, financial, or legal advice.',
        ],
      },
      {
        heading: 'Limitation of liability',
        paras: [
          'To the fullest extent permitted by law, Christex Foundation and its contributors will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of data, revenue, or goodwill, arising out of or in connection with your use of Problem Bank.',
        ],
      },
      {
        heading: 'Changes to these terms',
        paras: [
          'We may update these terms from time to time. When we do, we will revise the "last updated" date above. Material changes may be highlighted on the site. Your continued use after changes take effect constitutes acceptance of the revised terms.',
        ],
      },
      {
        heading: 'Governing law',
        paras: [
          'These terms are governed by the laws of Sierra Leone, without regard to its conflict-of-laws rules. The courts of Sierra Leone will have jurisdiction over any dispute arising from these terms or your use of Problem Bank.',
        ],
      },
      {
        heading: 'Contact',
        paras: [
          `Questions about these terms? Write to us at ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
  {
    id: 'privacy',
    eyebrow: 'Part II',
    title: 'Privacy Policy',
    intro:
      'This policy explains what information Problem Bank collects, how we use it, and the choices you have.',
    blocks: [
      {
        heading: 'Information we collect',
        paras: [
          'The public library does not offer user accounts or sign-in. If you suggest a research topic, we receive the topic and any explanation, name, email address, or phone number you choose to provide. Only the topic is required.',
          'If you request a report notification, we store your email address, report choice, and signup date in Airtable so we can notify you when that report is published.',
          'If you contact Christex Foundation by email, we receive the contact details and information you choose to send.',
          'Hosting providers may process technical information such as IP addresses, requested pages, and browser details to deliver the site and maintain security.',
        ],
      },
      {
        heading: 'How we use information',
        paras: [
          'We use information to provide and maintain Problem Bank, respond to enquiries, keep the site secure, prevent abuse, and comply with our legal obligations.',
          'We review research suggestions to help inform Christex Foundation’s research priorities. If you provide contact details, we may use them to follow up about your suggestion. Submitting a topic does not guarantee a report.',
        ],
      },
      {
        heading: 'Sharing of information',
        paras: [
          'We do not sell your personal information or publish your research suggestions. We use hosting and private data storage service providers to operate the site and store suggestions for the Christex team. These providers process submission content and any optional contact details you supply. We may also share information where required by law or to protect the rights, safety, and property of Christex Foundation and others.',
        ],
      },
      {
        heading: 'Cookies & analytics',
        paras: [
          'The application does not set sign-in cookies or include an analytics tracker. Linked third-party sites have their own cookie and privacy policies.',
        ],
      },
      {
        heading: 'Data retention',
        paras: [
          'We keep correspondence and operational information only as needed to respond to enquiries, operate the service, meet legal obligations, resolve disputes, and enforce our agreements.',
          'We keep report notification details until the publication notification has been handled or you ask us to remove your signup. Contact hello@christex.foundation to withdraw your request.',
        ],
      },
      {
        heading: 'Your rights & choices',
        paras: [
          'Depending on your location, you may have the right to access, correct, export, or delete your personal information, and to object to or restrict certain processing. Contact us to make a request. We will respond in line with applicable law.',
        ],
      },
      {
        heading: 'Security',
        paras: [
          'We take reasonable technical and organisational measures to protect personal information against loss, misuse, and unauthorised access. No method of transmission or storage is completely secure, however, and we cannot guarantee absolute security.',
        ],
      },
      {
        heading: "Children's privacy",
        paras: [
          'Problem Bank is not directed to children, and we do not knowingly collect personal information from children below the age of majority without appropriate consent. If you believe a child has provided us with personal information, please contact us so we can remove it.',
        ],
      },
      {
        heading: 'Changes to this policy',
        paras: [
          'We may update this Privacy Policy from time to time. When we do, we will revise the "last updated" date above and, where appropriate, notify you. Your continued use of Problem Bank after changes take effect constitutes acceptance of the revised policy.',
        ],
      },
      {
        heading: 'Contact',
        paras: [
          `Questions about your privacy or this policy? Write to us at ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="relative bg-background text-foreground min-h-screen flex flex-col">
      <SiteNav />

      <article className="flex-1">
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
                you agree to when you use it, and how Christex Foundation handles your
                information.
              </Lede>
            </Reveal>

            {/* In-page anchor nav */}
            <Reveal delay={280}>
              <nav
                aria-label="On this page"
                className="mt-10 flex flex-wrap gap-x-8 gap-y-2"
              >
                {SECTIONS.map((part) => (
                  <Link
                    key={part.id}
                    href={`#${part.id}`}
                    className="text-[11px] uppercase tracking-[0.22em] font-semibold text-foreground/55 hover:text-accent transition-soft link-underline"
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

      <Footer />
    </main>
  );
}
