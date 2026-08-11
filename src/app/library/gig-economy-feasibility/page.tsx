import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { Footer } from '@/components/Footer';
import { BarList, CountUp, PopIn } from '@/components/reports/Charts';
import { Container, Section } from '@/design/primitives';
import { Reveal } from '@/design/motion';
import { Eyebrow, Lede } from '@/design/typography';
import { gigEconomyReport as report } from '@/data/reports/gig-economy-feasibility';

export const metadata: Metadata = {
  title: `${report.title} · Problem Bank`,
  description: report.lede,
};

const oceanTheme = {
  '--accent': '#087f9f',
} as CSSProperties;

function SectionHeading({ number, eyebrow, title, copy, inverse = false }: { number: string; eyebrow: string; title: string; copy?: string; inverse?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-[8rem_1fr] md:gap-10">
      <Reveal className={`num text-sm ${inverse ? 'text-[#f8f0e7]/75' : 'text-accent'}`}>{number}</Reveal>
      <div>
        <Reveal><Eyebrow tone="accent" size="sm" className={inverse ? 'text-[#f8f0e7]/80' : undefined}>{eyebrow}</Eyebrow></Reveal>
        <Reveal delay={80}>
          <h2 className={`mt-5 max-w-[16ch] text-4xl font-black leading-[0.98] tracking-[-0.035em] md:text-6xl ${inverse ? 'text-[#f8f0e7]' : 'text-foreground'}`}>{title}</h2>
        </Reveal>
        {copy && <Reveal delay={140}><p className={`mt-7 max-w-[64ch] font-serif text-lg leading-relaxed md:text-xl ${inverse ? 'text-[#f8f0e7]/80' : 'text-foreground/65'}`}>{copy}</p></Reveal>}
      </div>
    </div>
  );
}

export default function GigEconomyFeasibilityPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground" style={oceanTheme}>
      <SiteNav active="library" />
      <article>
        <Section pad="sm" className="!pb-[7vh] !pt-[2vh] md:!pt-[4vh]">
          <Container size="wide">
            <Reveal className="mb-8 text-[11px] uppercase tracking-[0.22em] text-foreground/55">
              <Link href="/library" className="link-underline transition-soft hover:text-foreground">← Back to the Library</Link>
            </Reveal>
            <div className="flex flex-col items-center text-center">
              <Reveal><Eyebrow tone="accent" size="sm" align="center">{report.eyebrow}</Eyebrow></Reveal>
              <Reveal delay={80}>
                <h1 className="mt-6 text-[clamp(3.2rem,9vw,7.5rem)] font-black leading-[0.86] tracking-[-0.055em]">
                  <span className="relative inline-block px-[0.08em]">
                    <span aria-hidden className="absolute inset-x-0 inset-y-[0.08em] -rotate-2 bg-accent/35" />
                    <span className="relative">Gig Economy</span>
                  </span>
                  <br />Feasibility
                </h1>
              </Reveal>
              <Reveal delay={160} className="max-w-[720px]"><Lede tone="muted" align="center" className="mt-9">{report.lede}</Lede></Reveal>
              <div className="mt-12 grid w-full max-w-[940px] grid-cols-2 gap-px border border-accent bg-background/20 md:grid-cols-4">
                {report.headline.map((item, index) => (
                  <PopIn key={item.key} delay={index * 80} className="bg-accent p-5 text-center text-background">
                    <p className="text-[10px] uppercase tracking-[0.22em] opacity-65">{item.key}</p>
                    <p className="mt-3 text-2xl font-semibold md:text-3xl">{item.stat}</p>
                    <p className="mt-2 text-[11px] leading-snug opacity-75">{item.note}</p>
                  </PopIn>
                ))}
              </div>
              <Reveal delay={260}><p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-foreground/40">{report.date} · {report.status}</p></Reveal>
            </div>
          </Container>
        </Section>

        <Section pad="lg" className="border-y border-foreground/10 bg-[color-mix(in_srgb,var(--accent)_8%,var(--background))]">
          <Container size="wide">
            <SectionHeading number="01" eyebrow="The verdict" title="High potential. Low readiness." copy="Sierra Leone has the people, languages and geographic position to participate in digital work. What it does not yet have is reliable access at the scale required. The opportunity and the constraint must be designed together." />
            <div className="mt-14 grid gap-px bg-foreground/15 sm:grid-cols-2 lg:grid-cols-3">
              {report.sample.map((item, index) => (
                <Reveal key={item.label} delay={index * 45} className="bg-background p-7">
                  <p className="num text-4xl font-semibold tracking-tight text-accent">{item.value.endsWith('+') ? <><CountUp value={Number(item.value.slice(0, -1))} />+</> : item.value}</p>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-foreground/55">{item.label}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-5 text-[10px] leading-relaxed text-foreground/40">Mixed-method study: surveys, focus groups, key-informant interviews, desk research and regional benchmarking. Survey figures are reported by the source study.</p>
          </Container>
        </Section>

        <Section pad="lg"><Container size="wide">
          <SectionHeading number="02" eyebrow="The opening" title="Sierra Leone has something distinct to sell." />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {report.advantages.map((item, index) => (
              <Reveal key={item.title} delay={index * 80} className="border-t-4 border-accent bg-paper p-7 shadow-card">
                <p className="num text-sm text-accent">0{index + 1}</p>
                <h3 className="mt-8 text-2xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-4 font-serif leading-relaxed text-foreground/65">{item.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 rounded-lg bg-accent p-8 text-background md:p-12">
            <p className="max-w-[26ch] text-3xl font-black leading-tight tracking-tight md:text-5xl">The strongest niche may be the work only Sierra Leoneans can do well.</p>
            <p className="mt-6 max-w-[68ch] font-serif text-lg leading-relaxed text-background/75">Krio and local-language services, culturally grounded content, local data annotation, market research, tourism support and community-facing work create a more defensible position than competing only on price.</p>
          </Reveal>
        </Container></Section>

        <Section pad="lg" className="bg-foreground text-background"><Container size="wide">
          <div style={{ '--foreground': '#f8f0e7', '--background': '#0e0e0d' } as CSSProperties}>
            <SectionHeading number="03" eyebrow="The reality" title="The connection is the job." copy="Online work depends on stable power, affordable data and a capable device. For many Sierra Leoneans, each is still uncertain." inverse />
            <div className="mt-14 grid gap-10 md:grid-cols-[1fr_0.9fr]">
              <div className="rounded-lg border border-white/15 bg-white/[0.08] p-7 shadow-[0_18px_50px_rgba(0,0,0,0.28)] md:p-10"><BarList items={[...report.infrastructure]} max={100} /></div>
              <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/20">
                <div className="bg-[#111b20] p-7"><p className="num text-5xl font-semibold text-accent">2.32m</p><p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">internet users</p></div>
                <div className="bg-[#111b20] p-7"><p className="num text-5xl font-semibold text-accent">$0.71</p><p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">average 1GB data</p></div>
                <div className="col-span-2 bg-[#111b20] p-7"><p className="num text-5xl font-semibold text-accent">15 / 16</p><p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">West African data-affordability rank</p></div>
              </div>
            </div>
          </div>
        </Container></Section>

        <Section pad="lg"><Container size="wide">
          <SectionHeading number="04" eyebrow="Barriers" title="Readiness is a system, not a course." copy="Training alone cannot overcome unreliable power, high data costs, inaccessible tools or a regulatory vacuum. The six constraints reinforce one another." />
          <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {report.barriers.map((item, index) => <Reveal key={item.title} delay={index * 45} className="border-t border-foreground/20 pt-6"><p className="num text-xs text-accent">0{index + 1}</p><h3 className="mt-4 text-2xl font-bold">{item.title}</h3><p className="mt-3 font-serif leading-relaxed text-foreground/65">{item.body}</p></Reveal>)}
          </div>
        </Container></Section>

        <Section pad="lg" className="bg-[color-mix(in_srgb,var(--accent)_12%,var(--background))]"><Container size="wide">
          <SectionHeading number="05" eyebrow="Where work can begin" title="Start accessible. Build toward specialisation." />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {report.work.map((group, index) => <Reveal key={group.title} delay={index * 75} className="rounded-lg border border-accent/30 bg-background p-7"><p className="text-xs uppercase tracking-[0.2em] text-accent">{group.title}</p><ul className="mt-7 space-y-4">{group.items.map(item => <li key={item} className="flex gap-3 font-serif text-lg"><span className="text-accent">●</span>{item}</li>)}</ul></Reveal>)}
          </div>
        </Container></Section>

        <Section pad="lg"><Container size="wide">
          <SectionHeading number="06" eyebrow="Programme design" title="Build the bridge to paid work." />
          <div className="mt-14 border-y border-foreground/15">
            {report.programme.map((item, index) => <Reveal key={item.no} delay={index * 45} className="grid gap-5 border-b border-foreground/15 py-8 last:border-b-0 md:grid-cols-[8rem_1fr_1.2fr] md:items-start"><p className="num text-sm text-accent">{item.no}</p><h3 className="text-2xl font-bold tracking-tight">{item.title}</h3><p className="font-serif leading-relaxed text-foreground/65">{item.body}</p></Reveal>)}
          </div>
        </Container></Section>

        <Section pad="lg" className="bg-accent text-background"><Container size="wide">
          <div style={{ '--foreground': '#f8f0e7', '--background': '#087f9f' } as CSSProperties}>
            <SectionHeading number="07" eyebrow="Policy roadmap" title="Protect the worker. Enable the market." inverse />
            <ol className="mt-14 grid gap-px bg-white/25 md:grid-cols-2">
              {report.policy.map((item, index) => <Reveal as="li" key={item} delay={index * 45} className="flex gap-5 bg-accent p-6 md:p-8"><span className="num text-sm text-[#f8f0e7]/65">0{index + 1}</span><span className="text-xl font-semibold leading-snug text-[#f8f0e7]">{item}</span></Reveal>)}
            </ol>
          </div>
        </Container></Section>

        <Section pad="lg"><Container size="wide">
          <Reveal className="mx-auto max-w-[920px] text-center">
            <Eyebrow tone="accent" size="sm" align="center">The decision</Eyebrow>
            <h2 className="mt-7 text-4xl font-black leading-[0.98] tracking-[-0.04em] md:text-7xl">The gig economy is feasible if access, skills and protection arrive together.</h2>
            <p className="mx-auto mt-8 max-w-[68ch] font-serif text-lg leading-relaxed text-foreground/65 md:text-xl">A coordinated effort by government, platforms, employers, training providers, finance institutions and civil society can turn a young labour pool into inclusive digital livelihoods. Without that system, flexibility risks becoming another form of vulnerability.</p>
          </Reveal>
        </Container></Section>
      </article>
      <Footer />
    </main>
  );
}
