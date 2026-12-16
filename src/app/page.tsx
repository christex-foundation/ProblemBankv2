import type { Metadata } from "next";
import { AgentSkillSection } from "@/components/AgentSkillSection";
import { Footer } from "@/components/Footer";
import LegoBuild from "@/components/LegoBuild";
import SynapserHero from "@/components/SynapserHero";
import { WorkBeforeWorkVisual } from "@/components/WorkBeforeWorkVisual";
import { SiteNav } from "@/components/SiteNav";
import {
  buildPageMetadata,
  SITE_DESCRIPTION,
  SITE_OG_IMAGE,
  SITE_TITLE,
} from "@/lib/metadata";
import {
  ButtonLink,
  MountSlideReveal,
  Reveal,
  ScrollSlideReveal,
  ScrollWordReveal,
  type ScrollWordSegment,
} from "@/design";

export const metadata: Metadata = buildPageMetadata({
  title: { absolute: SITE_TITLE },
  socialTitle: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
  image: SITE_OG_IMAGE,
});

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

const MOBILE_PROBLEM_LABELS = [
  "Education",
  "Healthcare",
  "Unemployment",
  "Poverty",
];

export default async function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      <SiteNav variant="overlay" showLibraryLink={false} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
      {/* Physics hero: a centered overlay over a field of drifting words.
          The floating words are the site's problem labels. */}
      <SynapserHero words={PROBLEM_LABELS} mobileWords={MOBILE_PROBLEM_LABELS}>
        <div className="text-[11px] uppercase tracking-[0.22em] text-accent mb-2 font-semibold">
          Christex Foundation &middot; Problem Bank
        </div>

        <BuildWhatMattersHeadline />

        <p className="mt-4 sm:mt-6 w-full max-w-[560px] font-serif text-base sm:text-lg md:text-xl text-foreground/90 leading-[1.5] text-center">
          A research library of problems in Sierra Leone, curated by Christex
          Foundation. Each entry explains the problem and the evidence behind
          it.
        </p>

        {/* CTA pair. pointer-events-auto re-enables clicks inside the
            SynapserHero overlay (which is pointer-events-none so the word
            physics underneath stays interactive). */}
        <div className="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 pointer-events-auto">
          <ButtonLink href="/library" variant="accent">
            Browse the library
          </ButtonLink>
        </div>
      </SynapserHero>

      <TheWorkBeforeTheWork />

      <TwoPathsOneLibrary />

      <GetInformedBuildShip />
      </main>

      <Footer tone="navy" />
    </div>
  );
}

function GetInformedBuildShip() {
  return (
    <section className="relative bg-navy text-on-dark px-6 md:px-10 pt-[12vh] md:pt-[18vh] pb-[14vh] md:pb-[20vh]">
      <div className="max-w-[1200px] mx-auto">
        <Reveal as="h2" className="font-black tracking-[-0.03em] leading-[0.95] text-[clamp(3.5rem,11vw,9rem)]">
          <span className="text-on-dark">Get informed!</span>
          <br />
          <span className="text-brass">Build.</span>{" "}
          <span className="text-on-dark/55">Ship.</span>
        </Reveal>

        <Reveal delay={90} as="p" className="mt-12 md:mt-16 max-w-[560px] text-base md:text-lg text-on-dark/75 leading-[1.6]">
          The library is open. Start from the research that&rsquo;s live today,
          not a blank page. New reports and problem entries are added one by
          one.
        </Reveal>

        <Reveal delay={135} as="p" className="mt-8 max-w-[560px] text-lg md:text-xl text-on-dark leading-[1.5]">
          Problem Bank brings the research and evidence into one place.{" "}
          <span className="text-brass font-semibold">
            You take it further.
          </span>
        </Reveal>

        <Reveal delay={180} className="mt-10 md:mt-14 flex flex-col sm:flex-row gap-4">
          <ButtonLink href="/library" variant="inverse">
            Browse the library
          </ButtonLink>
        </Reveal>

        <AgentSkillSection />
      </div>
    </section>
  );
}

const ENTRIES_ARRIVE_SEGMENTS: ScrollWordSegment[] = [
  "The library fills from ",
  { text: "three sources", strong: true },
  ": priorities raised in community fieldwork, problems Christex Foundation researches directly, and published reports from public and partner institutions. Every source goes through the same process: verification, evidence, and clear documentation before the entry is published.",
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

        <Reveal as="p" className="mt-16 md:mt-24 font-serif italic text-muted text-2xl md:text-3xl tracking-[0.02em] text-right">
          Every source goes through the same process.{" "}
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
    <h2 className="@container w-full max-w-[980px] ml-auto">
      <span className="sr-only">What it takes to enter the library.</span>
      <ScrollSlideReveal from="left" distance="30%" className="block w-full">
        <div
          aria-hidden="true"
          className="whitespace-nowrap text-right font-black leading-[0.84] tracking-[-0.04em] text-[14cqw] text-accent"
        >
          What it takes
        </div>
      </ScrollSlideReveal>

      <ScrollSlideReveal
        from="right"
        distance="30%"
        className="block w-full -mt-[1%]"
      >
        <div
          aria-hidden="true"
          className="whitespace-nowrap text-right font-black leading-[0.86] tracking-[-0.04em] text-[8.4cqw] text-foreground"
        >
          to enter the library
        </div>
      </ScrollSlideReveal>
    </h2>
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
    <h1 className="w-full max-w-[min(760px,68vh)] block">
      <span className="sr-only">Build what matters.</span>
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
          aria-hidden="true"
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
          aria-hidden="true"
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
    </h1>
  );
}

function TwoPathsOneLibraryHeadline() {
  return (
    <h2 className="@container w-full max-w-[980px] mr-auto">
      <span className="sr-only">Where entries come from.</span>
      <ScrollSlideReveal from="left" distance="30%" className="block w-full">
        <div
          aria-hidden="true"
          className="whitespace-nowrap font-black leading-[0.84] tracking-[-0.04em] text-[13cqw] text-accent"
        >
          Where entries
        </div>
      </ScrollSlideReveal>

      <ScrollSlideReveal
        from="right"
        distance="30%"
        className="block w-full -mt-[1%]"
      >
        <div
          aria-hidden="true"
          className="whitespace-nowrap font-black leading-[0.86] tracking-[-0.04em] text-[13cqw] text-foreground"
        >
          come from
        </div>
      </ScrollSlideReveal>
    </h2>
  );
}
