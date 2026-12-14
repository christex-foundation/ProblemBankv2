import { Footer } from "@/components/Footer";
import LegoBuild from "@/components/LegoBuild";
import SynapserHero from "@/components/SynapserHero";
import { WorkBeforeWorkVisual } from "@/components/WorkBeforeWorkVisual";
import { SiteNav } from "@/components/SiteNav";
import {
  ButtonLink,
  MountSlideReveal,
  Reveal,
  ScrollSlideReveal,
  ScrollWordReveal,
  type ScrollWordSegment,
} from "@/design";

const PROBLEM_LABELS = [
  "Water & sanitation",
  "Unemployment",
  "Education",
  "Healthcare",
  "Poverty",
  "Drug & substance abuse",
  "Insecurity",
  "Mental health",
  "Gender-based violence",
];

export default async function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav variant="overlay" />

      {/* Physics hero: a centered overlay over a field of drifting words.
          The floating words are the site's problem labels. */}
      <SynapserHero words={PROBLEM_LABELS}>
        <div className="text-[11px] uppercase tracking-[0.22em] text-accent mb-2 font-semibold">
          Christex Foundation &middot; Problem Bank
        </div>

        <BuildWhatMattersHeadline />

        <p className="mt-6 w-full max-w-[560px] font-serif text-lg md:text-xl text-foreground/90 leading-[1.5] text-center">
          A research library of problems in Sierra Leone, built by Christex
          Foundation. Each entry explains the problem, gives the evidence behind
          it, and lists what a team needs to start building.
        </p>

        {/* CTA pair. pointer-events-auto re-enables clicks inside the
            SynapserHero overlay (which is pointer-events-none so the word
            physics underneath stays interactive). */}
        <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 pointer-events-auto">
          <ButtonLink href="/library" variant="accent">
            Browse the library
          </ButtonLink>
        </div>
      </SynapserHero>

      <TheWorkBeforeTheWork />

      <EachEntryArrives />

      <TwoPathsOneLibrary />

      <GetInformedBuildShip />

      <Footer />
    </main>
  );
}

function GetInformedBuildShip() {
  return (
    <section className="relative bg-navy text-on-dark px-6 md:px-10 pt-[12vh] md:pt-[18vh] pb-[14vh] md:pb-[20vh]">
      <div className="@container max-w-[1200px] mx-auto">
        <Reveal as="h2" className="font-black tracking-[-0.04em] leading-[0.9] text-[13cqw]">
          <span className="block whitespace-nowrap text-on-dark">
            Start with
          </span>
          <span className="block whitespace-nowrap text-brass">
            the library
          </span>
        </Reveal>

        <Reveal delay={90} as="p" className="mt-12 md:mt-16 max-w-[560px] text-base md:text-lg text-on-dark/55 leading-[1.6]">
          The library is free to read. Each entry includes the research behind
          the problem and the documents Christex used to assess it. New entries
          are added as research is completed.
        </Reveal>

        <Reveal delay={135} as="p" className="mt-8 max-w-[560px] text-lg md:text-xl text-on-dark leading-[1.5]">
          Christex Foundation researches and publishes each entry. Funders,
          builders and researchers use them to decide what to work on.
        </Reveal>

        <Reveal delay={180} className="mt-10 md:mt-14 flex flex-col sm:flex-row gap-4">
          <ButtonLink href="/library" variant="inverse">
            Browse the library
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

const ENTRIES_ARRIVE_SEGMENTS: ScrollWordSegment[] = [
  "The library fills from ",
  { text: "two sources", strong: true },
  ": priorities raised in community fieldwork, and problems Christex Foundation researches directly. Both sources go through the same process: research, evidence, and documentation before the entry is published.",
];

function TwoPathsOneLibrary() {
  return (
    <section className="relative px-6 md:px-10 pt-[6vh] md:pt-[10vh] pb-[14vh] md:pb-[18vh]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-end">
          <div className="col-span-12 md:col-span-9">
            <TwoPathsOneLibraryHeadline />
          </div>
          <div className="hidden md:block md:col-span-3" />
        </div>

        <ScrollWordReveal
          segments={ENTRIES_ARRIVE_SEGMENTS}
          className="mt-20 md:mt-28 max-w-[760px] font-serif text-2xl md:text-3xl text-foreground/90 leading-[1.5]"
        />

        <Reveal delay={180} className="mt-16 md:mt-24">
          <LegoBuild />
        </Reveal>

        <Reveal as="p" className="mt-16 md:mt-24 font-serif italic text-foreground/55 text-2xl md:text-3xl tracking-[0.02em] text-right">
          Both sources go through the same process.{" "}
          <span className="text-accent font-bold not-italic">The same standard.</span>
        </Reveal>
      </div>
    </section>
  );
}

function TheWorkBeforeTheWork() {
  return (
    <WorkBeforeWorkVisual
      headline={
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-end">
          <div className="hidden md:block md:col-span-3" />
          <div className="col-span-12 md:col-span-9">
            <TheWorkBeforeTheWorkHeadline />
          </div>
        </div>
      }
    />
  );
}

function TheWorkBeforeTheWorkHeadline() {
  return (
    <div
      className="@container w-full max-w-[980px] ml-auto"
      role="img"
      aria-label="What it takes to enter the library."
    >
      <ScrollSlideReveal from="left" distance="30%" className="block w-full">
        <div className="whitespace-nowrap text-right font-black leading-[0.84] tracking-[-0.04em] text-[14cqw] text-accent">
          What it takes
        </div>
      </ScrollSlideReveal>

      <ScrollSlideReveal
        from="right"
        distance="30%"
        className="block w-full -mt-[1%]"
      >
        <div className="whitespace-nowrap text-right font-black leading-[0.86] tracking-[-0.04em] text-[8.4cqw] text-foreground">
          to enter the library
        </div>
      </ScrollSlideReveal>
    </div>
  );
}

// Six PDFs displayed in a uniform 2x3 grid per the sketch.
const KIT_DOCS = [
  {
    label: "Concept Note",
    body: "The problem in plain language: who it affects, where, and why it matters now.",
  },
  {
    label: "PRD",
    body: "What version one includes and what comes later.",
  },
  {
    label: "Technical Design",
    body: "Architecture, data model and integrations, reviewed by engineers.",
  },
  {
    label: "Wireframes",
    body: "User flows and screen layouts, ready for a designer.",
  },
  {
    label: "Roadmap",
    body: "Milestones for the first week, month and quarter.",
  },
  {
    label: "Pitch Deck",
    body: "A short deck for funders and the founding team.",
  },
] as const;

function EachEntryArrives() {
  return (
    <section className="relative px-6 md:px-10 pt-[6vh] md:pt-[10vh] pb-[14vh] md:pb-[18vh]">
      <div className="max-w-[1200px] mx-auto">
        {/* Layered headline: three lines, each with its own scroll-driven
            entrance. Sized in container units so nothing stretches. */}
        <EachEntryArrivesHeadline />

        <Reveal delay={90} className="mt-16 md:mt-20 max-w-[760px]">
          <p className="font-serif text-2xl md:text-3xl text-foreground/90 leading-[1.5]">
            Every entry carries the evidence needed to decide whether to
            build, plus the documents a team needs to start. Some entries
            include all six documents; others include two or three. The minimum
            is the same: enough evidence to act.
          </p>
        </Reveal>

        <Reveal delay={180} className="mt-12 md:mt-16 text-[11px] uppercase tracking-[0.22em] text-foreground/45 font-semibold">
          Documents in an entry
        </Reveal>

        {/* Six papers — 2-row × 3-column grid per the new sketch.
            Vertical and horizontal divider rules form the cross-hatch frame. */}
        <div className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 [&>*]:py-5 [&>*]:px-4 md:[&>*]:py-6 md:[&>*]:px-5 [&>*]:border-r [&>*]:border-b [&>*]:border-foreground/15 sm:[&>*:nth-child(2n)]:border-r-0 md:[&>*:nth-child(2n)]:border-r md:[&>*:nth-child(3n)]:border-r-0 [&>*:nth-last-child(-n+1)]:border-b-0 sm:[&>*:nth-last-child(-n+2)]:border-b-0 md:[&>*:nth-last-child(-n+3)]:border-b-0">
          {KIT_DOCS.map((d, i) => (
            <Reveal key={d.label} delay={i * 60}>
              <PaperIcon label={d.label} body={d.body} index={i} />
            </Reveal>
          ))}
        </div>

        {/* Tagline — bottom-right, matches the sketch caption */}
        <Reveal as="p" className="mt-20 md:mt-28 font-serif italic text-foreground/55 text-2xl md:text-3xl tracking-[0.02em] text-right max-w-[640px] ml-auto leading-[1.4]">
          <span className="block">Where a proof of concept exists,</span>
          <span className="block text-accent font-black not-italic">
            it is included with the entry.
          </span>
        </Reveal>
      </div>
    </section>
  );
}

function BuildWhatMattersHeadline() {
  // Hero headline. Both lines stretch to the SVG viewBox width (1200) and
  // right-align inside the centered overlay. Uses MountSlideReveal because
  // the hero is in view on initial load — scroll-driven would complete
  // before the user can see anything. Delay matches SynapserHero's 450ms
  // overlay reveal; duration matches its 900ms fade. WHAT MATTERS starts
  // 100ms after BUILD so the two lines arrive in sequence.
  return (
    <div
      className="w-full max-w-[min(760px,68vh)] block"
      role="img"
      aria-label="Build what matters."
    >
      <MountSlideReveal
        from="left"
        distance="30%"
        delay={450}
        duration={900}
        className="block w-full"
      >
        <svg
          viewBox="0 0 1200 320"
          className="block w-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <text
            x={1200}
            y={312}
            textAnchor="end"
            textLength={1200}
            lengthAdjust="spacingAndGlyphs"
            style={{
              fontFamily: "inherit",
              fontSize: 400,
              fontWeight: 900,
              fill: "var(--accent)",
            }}
          >
            BUILD
          </text>
        </svg>
      </MountSlideReveal>

      <MountSlideReveal
        from="right"
        distance="30%"
        delay={550}
        duration={900}
        className="block w-full -mt-[1%]"
      >
        <svg
          viewBox="0 0 1200 170"
          className="block w-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <text
            x={1200}
            y={156}
            textAnchor="end"
            textLength={1200}
            lengthAdjust="spacingAndGlyphs"
            style={{
              fontFamily: "inherit",
              fontSize: 190,
              fontWeight: 900,
              fill: "var(--foreground)",
            }}
          >
            WHAT MATTERS
          </text>
        </svg>
      </MountSlideReveal>
    </div>
  );
}

function TwoPathsOneLibraryHeadline() {
  return (
    <div
      className="@container w-full max-w-[980px] mr-auto"
      role="img"
      aria-label="Where entries come from."
    >
      <ScrollSlideReveal from="left" distance="30%" className="block w-full">
        <div className="whitespace-nowrap font-black leading-[0.84] tracking-[-0.04em] text-[13cqw] text-accent">
          Where entries
        </div>
      </ScrollSlideReveal>

      <ScrollSlideReveal
        from="right"
        distance="30%"
        className="block w-full -mt-[1%]"
      >
        <div className="whitespace-nowrap font-black leading-[0.86] tracking-[-0.04em] text-[13cqw] text-foreground">
          come from
        </div>
      </ScrollSlideReveal>
    </div>
  );
}

function EachEntryArrivesHeadline() {
  return (
    <div
      className="@container w-full"
      role="img"
      aria-label="What every entry includes. Two to six documents."
    >
      <ScrollSlideReveal
        from="left"
        distance="40%"
        scrollSpan={2.5}
        className="block w-full"
      >
        <div className="whitespace-nowrap font-black leading-[0.84] tracking-[-0.04em] text-[8cqw] text-foreground">
          What every
        </div>
      </ScrollSlideReveal>

      <div className="block w-full -mt-[0.5%] md:-mt-[1%]">
        <div className="whitespace-nowrap font-black leading-[0.84] tracking-[-0.045em] text-[12.5cqw] text-accent">
          entry includes
        </div>
      </div>

      <ScrollSlideReveal
        from="right"
        distance="35%"
        scrollSpan={2.5}
        className="block w-full -mt-[0.5%]"
      >
        <div className="whitespace-nowrap text-right font-bold italic leading-[0.95] tracking-[-0.02em] text-[5.2cqw] text-foreground">
          Two to six documents.
        </div>
      </ScrollSlideReveal>
    </div>
  );
}

function PaperIcon({
  label,
  body,
  index,
}: {
  label: string;
  body: string;
  index: number;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 h-full min-h-[120px] md:min-h-[140px] text-center">
      <span className="text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-accent font-semibold num">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="text-base md:text-lg uppercase tracking-[0.22em] font-semibold text-foreground leading-tight">
        {label}
      </span>
      <p className="mt-1 font-serif text-sm md:text-[15px] text-foreground/65 leading-[1.45] max-w-[28ch]">
        {body}
      </p>
    </div>
  );
}
