'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Cap a single step at ~24% of the runway so clicks near either end still advance promptly. */
const MAX_STEP_FRACTION = 0.24;

interface ClickAnchor {
  /** Scroll offset inside the pinned runway when the step was chosen. */
  offsetPx: number;
  /** Step index the reader chose. */
  index: number;
}

/**
 * Syncs an active step index with a pinned scroll runway while honoring manual
 * clicks. Clicking step N re-anchors the mapping at the current scroll offset,
 * so the next scroll continues from N — forward toward the last step, backward
 * toward the first — instead of snapping back to the top of the runway. The
 * anchor is dropped once the section leaves the viewport so re-entering starts
 * a fresh pass.
 */
export function useAnchoredScrollIndex({
  trackRef,
  count,
  reduced,
  initialIndex = 0,
}: {
  trackRef: RefObject<HTMLDivElement | null>;
  count: number;
  reduced: boolean;
  initialIndex?: number;
}) {
  const [activeIdx, setActiveIdx] = useState(initialIndex);
  const anchorRef = useRef<ClickAnchor | null>(null);
  const safeCount = Math.max(1, count);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduced || count <= 0) return;

    const setIdx = (next: number) =>
      setActiveIdx((prev) => (prev === next ? prev : next));

    const sync = () => {
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const span = Math.max(1, rect.height - vh);
      const offsetPx = clamp(-rect.top, 0, span);

      // Once the section is fully off-screen, forget the manual anchor so the
      // next visit behaves like a normal top-to-bottom scroll.
      if (rect.top > vh || rect.bottom < 0) {
        anchorRef.current = null;
      }

      const anchor = anchorRef.current;
      if (!anchor) {
        setIdx(Math.min(count - 1, Math.floor((offsetPx / span) * count)));
        return;
      }

      // The click is a hard pivot: scrolling down only advances from it and
      // scrolling up only retreats from it.
      if (offsetPx <= anchor.offsetPx) {
        const remainingUp = anchor.index;
        if (remainingUp <= 0) {
          setIdx(0);
          return;
        }
        const stepPx = Math.min(
          anchor.offsetPx / remainingUp,
          span * MAX_STEP_FRACTION,
        );
        const stepsBack = Math.floor(
          (anchor.offsetPx - offsetPx) / Math.max(1, stepPx),
        );
        setIdx(Math.max(0, anchor.index - stepsBack));
        return;
      }

      const remainingDown = count - 1 - anchor.index;
      if (remainingDown <= 0) {
        setIdx(count - 1);
        return;
      }
      const stepPx = Math.min(
        (span - anchor.offsetPx) / remainingDown,
        span * MAX_STEP_FRACTION,
      );
      const stepsForward = Math.floor(
        (offsetPx - anchor.offsetPx) / Math.max(1, stepPx),
      );
      setIdx(Math.min(count - 1, anchor.index + stepsForward));
    };

    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [trackRef, count, reduced]);

  const selectIndex = useCallback(
    (idx: number) => {
      const targetIdx = clamp(idx, 0, safeCount - 1);
      const track = trackRef.current;
      if (track) {
        const rect = track.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const span = Math.max(1, rect.height - vh);
        anchorRef.current = {
          offsetPx: clamp(-rect.top, 0, span),
          index: targetIdx,
        };
      }
      setActiveIdx(targetIdx);
    },
    [trackRef, safeCount],
  );

  return [activeIdx, selectIndex] as const;
}
