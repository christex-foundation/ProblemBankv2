"use client";

import { useEffect, useRef, useState } from "react";

type Brick = {
  id: string;
  label: string;
  width: number;
  studs: number;
  variant?: "accent";
  /** Section scroll progress (0..1) at which this brick snaps in. */
  threshold: number;
};

// Bricks are listed in visual order (index 0 = top of the visual stack).
// Higher-index bricks have LOWER thresholds so they appear first and the
// tower grows upward like a real lego build: foundation step at the
// bottom, climax brick on top.

const COMMUNITY_BRICKS: Brick[] = [
  {
    id: "c1",
    label: "Raised in fieldwork",
    width: 280,
    studs: 5,
    threshold: 0.12,
  },
  {
    id: "c2",
    label: "Priority confirmed",
    width: 280,
    studs: 5,
    threshold: 0.24,
  },
];

// Christex-originated entries skip the fieldwork stages and enter the
// shared pipeline directly, so this column has a single input brick.
const CHRISTEX_BRICKS: Brick[] = [
  { id: "x1", label: "Scoped in-house", width: 280, studs: 5, threshold: 0.24 },
];

// Published studies from public and partner institutions (e.g. government
// ministries, World Bank) enter the same review and documentation pipeline.
const INSTITUTIONAL_BRICKS: Brick[] = [
  { id: "i1", label: "Published report", width: 280, studs: 5, threshold: 0.24 },
];

const CHUTES_THRESHOLD = 0.36;

const MERGED_BRICKS: Brick[] = [
  { id: "m1", label: "Research & review", width: 360, studs: 6, threshold: 0.46 },
  {
    id: "m2",
    label: "Checked & documented",
    width: 360,
    studs: 6,
    variant: "accent",
    threshold: 0.6,
  },
];

const ALL_THRESHOLDS = [0.12, 0.24, 0.36, 0.46, 0.6];

export default function LegoBuild() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [reduced, setReduced] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduced = () => setReduced(mq.matches);
    syncReduced();
    mq.addEventListener("change", syncReduced);
    return () => mq.removeEventListener("change", syncReduced);
  }, []);

  useEffect(() => {
    if (reduced) {
      setStage(ALL_THRESHOLDS.length);
      return;
    }
    const update = () => {
      rafRef.current = null;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const totalTravel = vh + rect.height;
      const traveled = vh - rect.top;
      const raw = Math.min(1, Math.max(0, traveled / totalTravel));
      let s = 0;
      for (const t of ALL_THRESHOLDS) if (raw >= t) s++;
      setStage((prev) => (prev !== s ? s : prev));
    };
    const schedule = () => {
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(update);
      }
    };
    // Defer initial update one frame so the first paint shows the empty
    // tower; the bricks then transition in as scroll updates fire.
    rafRef.current = requestAnimationFrame(update);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [reduced]);

  const crossedMax = stage > 0 ? ALL_THRESHOLDS[stage - 1] : -1;
  const passed = (t: number) => reduced || t <= crossedMax;

  return (
    <div
      ref={ref}
      className="w-full max-w-[1100px] mx-auto flex flex-col items-stretch"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
        <InputColumn
          title="Community Research"
          subtitle="Raised in the field"
          bricks={COMMUNITY_BRICKS}
          passed={passed}
          reduced={reduced}
        />
        <InputColumn
          title="Christex Foundation"
          subtitle="Researched in-house"
          bricks={CHRISTEX_BRICKS}
          passed={passed}
          reduced={reduced}
        />
        <InputColumn
          title="Institutional Reports"
          subtitle="Public & partner bodies"
          bricks={INSTITUTIONAL_BRICKS}
          passed={passed}
          reduced={reduced}
        />
      </div>

      <ConvergeChutes visible={passed(CHUTES_THRESHOLD)} reduced={reduced} />

      <div className="flex flex-col items-center -mt-1">
        <BrickStack bricks={MERGED_BRICKS} passed={passed} reduced={reduced} />
        <div className="mt-6 text-[11px] uppercase tracking-[0.22em] text-muted font-semibold">
          One library entry
        </div>
      </div>
    </div>
  );
}

function InputColumn({
  title,
  subtitle,
  bricks,
  passed,
  reduced,
}: {
  title: string;
  subtitle: string;
  bricks: Brick[];
  passed: (t: number) => boolean;
  reduced: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-5 h-full">
      <div className="text-center">
        <div className="text-[10px] uppercase tracking-[0.22em] text-accent font-semibold">
          {title}
        </div>
        <div className="mt-1 text-[12px] font-serif italic text-muted">
          {subtitle}
        </div>
      </div>
      <div className="flex-1 min-h-2 md:min-h-4" />
      <BrickStack bricks={bricks} passed={passed} reduced={reduced} />
    </div>
  );
}

function BrickStack({
  bricks,
  passed,
  reduced,
}: {
  bricks: Brick[];
  passed: (t: number) => boolean;
  reduced: boolean;
}) {
  // bricks[0] is the visual top of the stack. The topmost CURRENTLY VISIBLE
  // brick gets studs (the ones below are covered).
  const topmostVisibleIdx = bricks.findIndex((b) => passed(b.threshold));
  return (
    <div className="w-full flex flex-col items-center pt-3">
      {bricks.map((brick, i) => (
        <BrickEl
          key={brick.id}
          brick={brick}
          showStuds={i === topmostVisibleIdx}
          visible={passed(brick.threshold)}
          reduced={reduced}
        />
      ))}
    </div>
  );
}

function BrickEl({
  brick,
  showStuds,
  visible,
  reduced,
}: {
  brick: Brick;
  showStuds: boolean;
  visible: boolean;
  reduced: boolean;
}) {
  const accent = brick.variant === "accent";
  const studCount = brick.studs;
  const bodyBg = accent ? "var(--accent)" : "var(--foreground)";
  const bodyColor = "var(--background)";
  const studBg = accent ? "var(--accent)" : "var(--foreground)";

  return (
    <div
      className="relative"
      style={{
        width: "100%",
        maxWidth: brick.width,
        transform: visible ? "translateY(0)" : "translateY(-44px)",
        opacity: visible ? 1 : 0,
        transition: reduced
          ? "none"
          : "transform 460ms cubic-bezier(.2,.85,.25,1.05), opacity 260ms cubic-bezier(0.23, 1, 0.32, 1)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 right-0 bottom-full flex justify-around"
        style={{
          paddingLeft: 18,
          paddingRight: 18,
          marginBottom: -3,
          opacity: showStuds ? 1 : 0,
          transition: reduced
            ? "none"
            : "opacity 180ms cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        {Array.from({ length: studCount }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: studBg,
              boxShadow:
                "inset 0 -2px 0 rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.18)",
            }}
          />
        ))}
      </div>
      <div
        className="font-semibold uppercase text-center relative"
        style={{
          background: bodyBg,
          color: bodyColor,
          padding: "18px 22px",
          letterSpacing: "0.18em",
          fontSize: 13,
          boxShadow:
            "0 2px 0 rgba(0,0,0,0.22), inset 0 -3px 0 rgba(0,0,0,0.18)",
        }}
      >
        <span
          aria-hidden
          className="absolute left-0 right-0 top-[6px] h-[1px]"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />
        {brick.label}
      </div>
    </div>
  );
}

function ConvergeChutes({ visible, reduced }: { visible: boolean; reduced: boolean }) {
  return (
    <>
      <svg
        viewBox="0 0 1100 140"
        className="hidden md:block w-full my-3"
        preserveAspectRatio="none"
        style={{ height: 140 }}
        aria-hidden
      >
        <defs>
          <marker
            id="lego-arrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--foreground)" />
          </marker>
        </defs>
        <path
          d="M 173 4 C 173 78, 550 76, 550 134"
          fill="none"
          stroke="var(--foreground)"
          strokeWidth="1.5"
          strokeDasharray="5 6"
          markerEnd="url(#lego-arrow)"
          style={{
            opacity: visible ? 0.55 : 0,
            transition: reduced ? "none" : "opacity 360ms cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        />
        <path
          d="M 550 4 L 550 134"
          fill="none"
          stroke="var(--foreground)"
          strokeWidth="1.5"
          strokeDasharray="5 6"
          markerEnd="url(#lego-arrow)"
          style={{
            opacity: visible ? 0.55 : 0,
            transition: reduced ? "none" : "opacity 360ms cubic-bezier(0.23, 1, 0.32, 1) 40ms",
          }}
        />
        <path
          d="M 927 4 C 927 78, 550 76, 550 134"
          fill="none"
          stroke="var(--foreground)"
          strokeWidth="1.5"
          strokeDasharray="5 6"
          markerEnd="url(#lego-arrow)"
          style={{
            opacity: visible ? 0.55 : 0,
            transition: reduced ? "none" : "opacity 360ms cubic-bezier(0.23, 1, 0.32, 1) 80ms",
          }}
        />
      </svg>
      <div
        className="md:hidden flex justify-center my-6"
        style={{
          opacity: visible ? 0.55 : 0,
          transition: reduced ? "none" : "opacity 360ms cubic-bezier(0.23, 1, 0.32, 1)",
        }}
        aria-hidden
      >
        <svg width="20" height="34" viewBox="0 0 20 34">
          <line
            x1="10"
            y1="0"
            x2="10"
            y2="28"
            stroke="var(--foreground)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <path
            d="M 4 24 L 10 32 L 16 24"
            fill="none"
            stroke="var(--foreground)"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </>
  );
}
