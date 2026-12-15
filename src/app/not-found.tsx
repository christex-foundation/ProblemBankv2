import { ButtonLink, MountSlideReveal } from "@/design";
import { Eyebrow } from "@/design/typography";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-dvh flex-1 flex flex-col overflow-x-clip bg-background text-foreground">
      <SiteNav variant="sticky" />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative flex-1 flex flex-col items-center justify-center overflow-hidden px-6 md:px-10 py-6 md:py-8 text-center focus:outline-none"
      >
        <h1 className="sr-only">404 — Page not found</h1>
        <MountSlideReveal from="left" distance="14%" delay={300} duration={700}>
          <Eyebrow tone="accent" align="center" className="mb-5 md:mb-7">
            Page not found
          </Eyebrow>
        </MountSlideReveal>

        {/* The hanging sign. z-10 so the board sweeps in front of the copy
            during its full swing rather than being clipped behind it. */}
        <div className="relative z-10 mb-12 md:mb-16">
          <Billboard />
        </div>

        <MountSlideReveal from="left" distance="10%" delay={750} duration={800}>
          <p className="max-w-[520px] font-serif text-lg md:text-xl text-foreground/90 leading-[1.5]">
            This page does not exist. It may have moved, or the link was
            wrong. Every entry we have researched is in the library.
          </p>
        </MountSlideReveal>

        <MountSlideReveal from="left" distance="8%" delay={850} duration={800}>
          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink href="/library" variant="accent">
              Browse the library
            </ButtonLink>
            <ButtonLink href="/" variant="outline">
              Back to home
            </ButtonLink>
          </div>
        </MountSlideReveal>
      </main>

      <Footer />
    </div>
  );
}

// A sign reading "404 / OFF THE SHELF", bolted to the wall at both top
// corners. After a beat the left bolt shears off (see .board-bolt-shear in
// globals.css) and the whole board swings from the top-right bolt, settling
// crooked (.board-swing). The pivot is set to the right bolt's centre so that
// bolt appears to stay fixed while everything else swings beneath it.
function Billboard() {
  // Bolt geometry: 16px (w-4) bolts inset 14px from the top corners, so each
  // bolt centre sits 22px in from its edge. The swing pivot matches the right
  // bolt centre. Keep these in sync if the inset/size changes.
  const boltCentreInset = "22px";

  return (
    // Stationary wrapper, sized to the board. The shearing bolt lives here (not
    // on the rotating board) so when it lets go it falls straight down in
    // screen space instead of being dragged sideways by the board's swing.
    <div className="relative inline-block">
      <div
        className="board-swing relative bg-paper border border-foreground/15 shadow-card px-7 py-5 md:px-12 md:py-8"
        style={{ transformOrigin: `calc(100% - ${boltCentreInset}) ${boltCentreInset}` }}
        role="img"
        aria-label="404. Page not found."
      >
        {/* Top-right bolt: the pivot. Stays put because it sits on the
            transform-origin and rotates with the board. */}
        <Bolt className="right-[14px] top-[14px]" />

        <div className="font-black text-accent leading-[0.85] tracking-[-0.04em] text-[clamp(3.75rem,11vw,7.5rem)]">
          404
        </div>
        <div className="mt-1 md:mt-2 font-black uppercase text-foreground leading-none tracking-[-0.01em] text-[clamp(1.2rem,3.8vw,2.25rem)]">
          Page not found
        </div>
      </div>

      {/* Top-left bolt: unscrews, lifts loose, then tumbles off-screen. Sits at
          the same corner the board's top-left occupies while pinned. */}
      <Bolt className="board-bolt-shear left-[14px] top-[14px] z-20" />
    </div>
  );
}

// A drilled-in screw head: a dark disc with an inset rim, a faint highlight,
// and a slot across the face so its rotation (unscrewing, then tumbling) is
// actually visible. A plain round disc would show no spin.
function Bolt({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute w-4 h-4 rounded-full bg-foreground ${className ?? ""}`}
      style={{
        boxShadow:
          "inset 0 1px 1.5px rgba(255,255,255,0.35), inset 0 -1px 1.5px rgba(0,0,0,0.4)",
      }}
    >
      <span className="absolute inset-[3px] rounded-full ring-1 ring-background/25" />
      {/* Screw slot. */}
      <span className="absolute top-1/2 left-1/2 w-[9px] h-[1.5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-background/35" />
    </span>
  );
}
