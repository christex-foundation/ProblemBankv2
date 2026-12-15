'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';

export interface FilterOption {
  /** Empty string represents the "any/all" default. */
  value: string;
  label: string;
  href: string;
}

interface Props {
  label: string;
  /** Empty string when no filter is applied. */
  active: string;
  options: FilterOption[];
}

/**
 * Editorial filter dropdown. Renders a small caps button that reveals a
 * paper-surface panel of options. Hrefs are precomputed by the server-side
 * parent so this component stays presentational (only owns open/close state).
 */
export function FilterDropdown({ label, active, options }: Props) {
  const menuId = useId();
  const [open, setOpen] = useState(false);
  // When the trigger sits near the right edge (e.g. a right-hand filter column
  // on a phone), a left-anchored panel would overflow the viewport and force
  // horizontal scroll. Flip it to right-anchored in that case.
  const [alignRight, setAlignRight] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open || !ref.current) return;
    const PANEL_WIDTH = 220;
    const MARGIN = 12;
    const left = ref.current.getBoundingClientRect().left;
    setAlignRight(left + PANEL_WIDTH > window.innerWidth - MARGIN);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const activeOption =
    options.find((o) => o.value === active) ?? options[0];
  const isFiltered = Boolean(active);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={menuId}
        className="flex items-baseline gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold py-3 cursor-pointer transition-soft hover:text-accent active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent focus-visible:text-accent"
      >
        <span className="text-muted">{label}</span>
        <span className={isFiltered ? 'text-accent' : 'text-foreground'}>
          {activeOption.label}
        </span>
        <span
          aria-hidden
          className={`inline-block text-[8px] text-muted transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        >
          ▼
        </span>
      </button>

      {open && (
        <ul
          id={menuId}
          aria-label={label}
          className={`popover-enter absolute ${alignRight ? 'right-0 origin-top-right' : 'left-0 origin-top-left'} top-full mt-2 min-w-[220px] max-w-[calc(100vw-1.5rem)] max-h-[60vh] overflow-y-auto overscroll-contain bg-paper border border-foreground/20 shadow-sm z-20`}
        >
          {options.map((opt) => {
            const isActive = opt.value === active;
            return (
              <li key={opt.value || '__default__'}>
                <Link
                  href={opt.href}
                  scroll={false}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 text-[11px] uppercase tracking-[0.22em] font-semibold transition-soft border-b border-foreground/10 last:border-b-0 ${
                    isActive
                      ? 'text-accent bg-accent/[0.06]'
                      : 'text-foreground/75 hover:text-foreground hover:bg-foreground/[0.04]'
                  }`}
                >
                  {opt.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
