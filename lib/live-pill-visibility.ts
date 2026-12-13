"use client";

import { useEffect, useSyncExternalStore, type RefObject } from "react";

/**
 * "Use at most one Live pill per viewport" (build prompt §5.4): full-size pills report
 * whether they are on screen, and the compact nav pill hides while one is.
 */
let inView = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((fn) => fn());

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useFullLivePillInView() {
  return useSyncExternalStore(subscribe, () => inView > 0, () => false);
}

export function useReportLivePill(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || typeof IntersectionObserver === "undefined") return;
    let visible = false;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting !== visible) {
        visible = entry.isIntersecting;
        inView += visible ? 1 : -1;
        emit();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (visible) {
        inView -= 1;
        emit();
      }
    };
  }, [ref, enabled]);
}
