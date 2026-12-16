"use client";

import { type ReactNode } from "react";

import { ScrollWordReveal, type ScrollWordSegment } from "@/design";

const BODY_SEGMENTS: ScrollWordSegment[] = [
  "Every entry in the library starts from community fieldwork, Christex Foundation research, or a published report from a public or partner institution. We ",
  { text: "check", strong: true },
  " each one against the evidence, write down what is known and what is missing, and ",
  { text: "document", strong: true },
  " it to a standard a funder or developer can build from. The research is finished before the entry is published.",
];

const TAGLINE_SEGMENTS: ScrollWordSegment[] = [
  "Every entry is ",
  { text: "researched", accent: true },
  " before it is published.",
];

/**
 * Section body + tagline that reveal word-by-word as each block scrolls
 * past the bottom of the viewport (anchored per-block, not per-section).
 * Headline is passed in as JSX so the page keeps ownership of the SVG.
 */
export function WorkBeforeWorkVisual({
  headline,
}: {
  headline: ReactNode;
}) {
  return (
    <section className="relative px-6 md:px-10 pt-[2vh] md:pt-[3vh] pb-[14vh] md:pb-[18vh]">
      <div className="max-w-[1200px] mx-auto">
        {headline}

        <ScrollWordReveal
          segments={BODY_SEGMENTS}
          className="mt-20 md:mt-32 max-w-[760px] font-serif text-2xl md:text-3xl text-foreground/90 leading-[1.5]"
        />

        <ScrollWordReveal
          segments={TAGLINE_SEGMENTS}
          className="mt-16 md:mt-24 font-serif italic text-muted text-2xl md:text-3xl tracking-[0.02em] text-right"
        />
      </div>
    </section>
  );
}
