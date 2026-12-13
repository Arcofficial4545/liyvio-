"use client";

import { useEffect } from "react";

/**
 * One shared observer for scroll reveals: elements with `data-reveal` fade in with a 12px rise
 * (420ms, 60ms stagger) once, when 30% visible. CSS makes this instant for reduced motion.
 */
export function RevealObserver() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => el.setAttribute("data-revealed", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        let batch = 0;
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const tallEnough = entry.intersectionRect.height >= window.innerHeight * 0.3;
          if (entry.isIntersecting && (entry.intersectionRatio >= 0.3 || tallEnough)) {
            el.style.setProperty("--reveal-i", String(Math.min(batch++, 5)));
            el.setAttribute("data-revealed", "");
            io.unobserve(el);
          }
        }
      },
      { threshold: [0, 0.3] },
    );
    const observeAll = () =>
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])").forEach((el) => io.observe(el));
    observeAll();
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
