import Link from 'next/link';

type ActiveKey = 'home' | 'library' | 'suggest' | null;
type Variant = 'sticky' | 'overlay';

// `sticky` is the default top-of-page bar; `overlay` floats over a hero
// (e.g. the landing page) with a lighter scrim.
const wrapperByVariant: Record<Variant, string> = {
  sticky: 'sticky top-0 bg-background/80',
  overlay: 'absolute top-0 left-0 right-0 bg-background/60',
};

/**
 * Shared top nav used by every page so the bar can never drift.
 * Always renders the Problem Bank mark on the left and a single contextual
 * destination on the right:
 *   - Home & Library routes -> "Suggest a topic"
 *   - Suggest, Terms, 404   -> "Library"
 */
export async function SiteNav({
  active = null,
  variant = 'sticky',
}: {
  active?: ActiveKey;
  variant?: Variant;
} = {}) {
  const navLink =
    active === 'home' || active === 'library'
      ? { href: '/suggest', label: 'Suggest a topic' }
      : { href: '/library', label: 'Library' };

  return (
    <header
      className={`${wrapperByVariant[variant]} z-30 border-b border-foreground/10 backdrop-blur-sm pt-[env(safe-area-inset-top)]`}
    >
      <nav
        aria-label="Primary"
        className="px-4 sm:px-6 md:px-10 py-3.5 sm:py-4 flex items-center justify-between gap-4 max-w-[1300px] mx-auto w-full"
      >
        <Link href="/" className="flex items-center gap-2 sm:gap-3 shrink-0">
          <img
            src="/brand/mark.svg"
            alt=""
            width={24}
            height={24}
            className="h-5 w-5 sm:h-6 sm:w-6"
          />
          <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.22em] font-semibold whitespace-nowrap">
            Problem Bank
          </span>
        </Link>
        <Link
          href={navLink.href}
          className="inline-flex items-center py-2.5 -my-2.5 text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.22em] whitespace-nowrap text-foreground/75 hover:text-foreground transition-soft"
        >
          {navLink.label}
        </Link>
      </nav>
    </header>
  );
}
