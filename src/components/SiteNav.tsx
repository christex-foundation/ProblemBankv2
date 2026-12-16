import Link from 'next/link';

type ActiveKey = 'library' | 'suggest' | null;
type Variant = 'sticky' | 'overlay';

// `sticky` is the default top-of-page bar; `overlay` floats over a hero
// (e.g. the landing page) with a lighter scrim.
const wrapperByVariant: Record<Variant, string> = {
  sticky: 'sticky top-0 bg-background/80',
  overlay: 'absolute top-0 left-0 right-0 bg-background/60',
};

/**
 * Shared top nav: brand, Library, and topic suggestions. Used by every page so the nav
 * can't drift. Pass `active` to mark the current tab and `variant` to pick
 * sticky vs overlay.
 */
export async function SiteNav({
  active = null,
  variant = 'sticky',
  showLibraryLink = true,
}: {
  active?: ActiveKey;
  variant?: Variant;
  showLibraryLink?: boolean;
} = {}) {
  const linkBase = 'inline-flex items-center py-2.5 -my-2.5 transition-soft';
  const inactive = 'text-foreground/70 hover:text-foreground';
  const activeCls = 'text-foreground font-semibold';

  return (
    <header
      className={`${wrapperByVariant[variant]} z-30 border-b border-foreground/10 backdrop-blur-sm pt-[env(safe-area-inset-top)]`}
    >
      <nav
        aria-label="Primary"
        className="px-4 sm:px-6 md:px-10 py-3.5 sm:py-4 flex flex-wrap gap-x-3 sm:gap-x-6 gap-y-2.5 items-center justify-between max-w-[1300px] mx-auto w-full"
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
        <div className="flex items-center gap-3.5 sm:gap-6 text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.22em] whitespace-nowrap">
          {showLibraryLink && (
            <Link
              href="/library"
              className={`${linkBase} ${active === 'library' ? activeCls : inactive}`}
              aria-current={active === 'library' ? 'page' : undefined}
            >
              Library
            </Link>
          )}
          <Link
            href="/suggest"
            className={`${linkBase} ${active === 'suggest' ? activeCls : inactive}`}
            aria-current={active === 'suggest' ? 'page' : undefined}
          >
            Suggest a topic
          </Link>
        </div>
      </nav>
    </header>
  );
}
