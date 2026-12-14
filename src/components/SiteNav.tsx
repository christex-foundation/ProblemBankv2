import Link from 'next/link';

type ActiveKey = 'library' | null;
type Variant = 'sticky' | 'overlay';

// `sticky` is the default top-of-page bar; `overlay` floats over a hero
// (e.g. the landing page) with a lighter scrim.
const wrapperByVariant: Record<Variant, string> = {
  sticky: 'sticky top-0 bg-background/80',
  overlay: 'absolute top-0 left-0 right-0 bg-background/60',
};

/**
 * Shared top nav: brand and the Library link. Used by every page so the nav
 * can't drift. Pass `active` to mark the current tab and `variant` to pick
 * sticky vs overlay.
 */
export async function SiteNav({
  active = null,
  variant = 'sticky',
}: { active?: ActiveKey; variant?: Variant } = {}) {
  const linkBase = 'transition-soft';
  const inactive = 'text-foreground/55 hover:text-foreground';
  const activeCls = 'text-foreground font-semibold';

  return (
    <nav
      className={`${wrapperByVariant[variant]} z-30 border-b border-foreground/10 backdrop-blur-sm`}
    >
      <div className="px-6 md:px-10 py-4 flex items-center justify-between max-w-[1300px] mx-auto w-full">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/brand/mark.svg"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6"
          />
          <span className="text-[11px] uppercase tracking-[0.22em] font-semibold">
            Problem Bank
          </span>
        </Link>
        <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.22em]">
          <Link
            href="/library"
            className={`${linkBase} ${active === 'library' ? activeCls : inactive}`}
            aria-current={active === 'library' ? 'page' : undefined}
          >
            Library
          </Link>
        </div>
      </div>
    </nav>
  );
}
