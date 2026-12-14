/**
 * Single source of truth for the visual language.
 *
 * Colors live in CSS as custom properties (see globals.css) so they can be
 * themed and referenced from Tailwind utilities. Anything that needs a
 * literal value at build time (gradients in JS, SVG strings, motion math)
 * imports from here.
 */

export const color = {
  background: "var(--background)",
  paper: "var(--paper)",
  shelf: "var(--shelf)",
  foreground: "var(--foreground)",
  muted: "var(--muted)",
  rule: "var(--rule)",
  accent: "var(--accent)",
  /** Accent substitute on ink/navy grounds (oxblood is 2.1:1 there). */
  accentOnDark: "var(--accent-on-dark)",
  /** Support colours: hairlines, graphic rules/numerals, verified status. */
  line: "var(--line)",
  brass: "var(--brass)",
  sage: "var(--sage)",
  /** Inverse panels, covers and spines only. Never behind body copy. */
  navy: "var(--navy)",
  /** Warm off-white for text/icons on dark surfaces (mirrors --background). */
  onDark: "var(--on-dark)",
  /** Dark canvas surfaces used by the Matrix views. Ink family, not navy. */
  surface: {
    dark: "var(--surface-dark)",
    darkRaised: "var(--surface-dark-raised)",
    darkSunken: "var(--surface-dark-sunken)",
  },
  category: {
    economy: "var(--cat-economy)",
    infrastructure: "var(--cat-infrastructure)",
    social: "var(--cat-social)",
    safety: "var(--cat-safety)",
  },
} as const;

/**
 * Raw category hex values. The CSS custom properties (--cat-*) are the
 * canonical theme tokens, but SVG fills, canvas, and other build-time
 * contexts need a literal. This is the single source for those literals;
 * keep it in sync with --cat-* in globals.css.
 */
export const categoryHex = {
  economy: "#8E2F22",
  infrastructure: "#2f5e3e",
  social: "#3b5b9a",
  safety: "#8a6d3b",
} as const;

/** Accent oxblood as a build-time literal (mirrors --accent). */
export const accentHex = "#8E2F22";

/** Foreground ink as a build-time literal (mirrors --foreground). */
export const foregroundHex = "#16130E";

/** Support literals for SVG fills and canvas that cannot read CSS vars. */
export const paletteHex = {
  paper: "#F4EDE0",
  raised: "#FAF6EE",
  ink: "#16130E",
  oxblood: "#8E2F22",
  brass: "#B08A4F",
  sage: "#77806B",
  navy: "#0A1F2B",
  line: "#D9CEBE",
  muted: "#6E6A62",
} as const;

/**
 * Text emphasis ramp. Use as `text-foreground/55` style or via the
 * primitives. Captured as discrete steps to keep the palette consistent.
 */
export const emphasis = {
  primary: 100,
  body: 90,
  secondary: 75,
  muted: 55,
  faint: 45,
  whisper: 30,
} as const;

/**
 * Type ramp. Sizes are px and meant to be used inside the typography
 * primitives. Tracking values are em (Tailwind syntax).
 */
export const type = {
  family: {
    sans: "var(--font-inter), system-ui, sans-serif",
    serif: 'ui-serif, Georgia, "Times New Roman", serif',
    mono: 'var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  },
  size: {
    micro: 10,
    eyebrow: 11,
    caption: 12,
    body: 14,
    bodyLg: 16,
    lede: 20,
    ledeLg: 24,
    h3: 28,
    h2: 40,
    h1: 64,
    display: 128,
  },
  tracking: {
    tight: "-0.025em",
    snug: "-0.005em",
    normal: "0",
    wide: "0.02em",
    label: "0.18em",
    /** Canonical all-caps eyebrow/label tracking used across the UI. */
    eyebrow: "0.22em",
    eyebrowLoose: "0.32em",
  },
  leading: {
    none: 1,
    tight: 1.05,
    snug: 1.2,
    body: 1.5,
    loose: 1.6,
  },
  weight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    black: 900,
  },
} as const;

/**
 * Vertical rhythm for sections. Used by the Section primitive; values are
 * percent of viewport height so they scale across breakpoints.
 */
export const space = {
  sectionPadX: { base: "1.5rem", md: "2.5rem" },
  sectionPadY: {
    sm: { base: "6vh", md: "10vh" },
    md: { base: "10vh", md: "16vh" },
    lg: { base: "14vh", md: "20vh" },
  },
  container: {
    narrow: 760,
    base: 1100,
    wide: 1200,
    full: 1440,
  },
} as const;

/**
 * Motion constants for the whisper system.
 *
 * The look is editorial: short distances, low opacity deltas, slow easings.
 * Values here are the source of truth; globals.css mirrors them as CSS
 * custom properties so both JS and Tailwind utilities resolve the same
 * timing. When you change a value, update both places.
 */
export const motion = {
  duration: {
    fast: 180,
    base: 260,
    slow: 460,
    deliberate: 900,
  },
  ease: {
    standard: "cubic-bezier(.2,.85,.25,1)",
    overshoot: "cubic-bezier(.2,.85,.25,1.05)",
    inOut: "cubic-bezier(.65,0,.35,1)",
  },
  /** Travel distance for whisper-style reveals. Keep small (px). */
  distance: {
    whisper: 6,
    soft: 12,
  },
  /** Stagger between successive children in a Reveal group. */
  stagger: {
    tight: 60,
    base: 90,
    loose: 140,
  },
  /** Default reveal viewport thresholds for IntersectionObserver. */
  reveal: {
    threshold: 0.12,
    rootMargin: "0px 0px -8% 0px",
  },
} as const;

/** Border + rule treatments. */
export const border = {
  rule: "1px solid var(--foreground)",
  hairline: "1px solid color-mix(in srgb, var(--foreground) 15%, transparent)",
  card: "1px solid color-mix(in srgb, var(--foreground) 15%, transparent)",
} as const;

/**
 * Corner radii. The editorial system is square by default; radius is reserved
 * for control affordances (toggles, tooltips) and pills/avatars. Values match
 * the Tailwind v4 radius scale so the `rounded-*` utilities resolve the same.
 */
export const radius = {
  none: "0",
  sm: "0.25rem", // 4px — small control affordances, viz tiles
  md: "0.375rem", // 6px — toggles, tooltips, popovers
  lg: "0.5rem",
  xl: "0.75rem",
  full: "9999px", // pills, avatars
} as const;

/**
 * Elevation. `card` is the standard floating-panel shadow (menus, popovers);
 * `sm` is the hairline lift on resting cards. Mirrors --shadow-* in
 * globals.css so the `shadow-*` utilities resolve the same.
 */
export const shadow = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  card: "0 8px 24px rgba(0, 0, 0, 0.08)",
} as const;

/**
 * Surface treatments that ship via globals.css. These constants are the
 * source-of-truth values; the CSS rules in globals.css MUST match. When you
 * settle on a new value in design review, update both places (or refactor
 * globals.css to read these via PostCSS).
 */
export const effect = {
  /** Page background hex (mirrors --background in globals.css). */
  background: "#F4EDE0",

  /** Text selection treatment. Mirrors ::selection in globals.css. */
  selection: {
    background: "rgba(142, 47, 34, 0.45)",
    description:
      "Translucent oxblood tint so highlighted text stays readable on light and dark surfaces.",
  },
} as const;
