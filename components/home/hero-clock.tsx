"use client";

import { useEffect } from "react";

const RUN = 3800; // one turn: how long each audience's line stays up (long enough to read 9 words)
const SPEAK_AT = 1500; // when line two "speaks" within a turn (its 1.5s wave ends before the next swap)

/**
 * The hero headline's clock (renders nothing). Every turn it swaps line one to the next audience
 * (buyers, shoppers, students, customers: data-on on the line coming in, data-out on the one leaving).
 * Mid-turn it makes line two "speak": a green wave runs through its words.
 * Pauses while the headline is off screen; does nothing for reduced motion.
 */
export function HeroClock() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const title = document.getElementById("hero-title");
    const pain = title?.querySelector<HTMLElement>(".hero-pain");
    if (!title || !pain) return;
    const lines = Array.from(pain.querySelectorAll<HTMLElement>(":scope > [aria-hidden]"));
    if (!lines.length) return;

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(title);

    let t = -1200; // let the entrance finish first
    let current = 0;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(now - last, 200);
      last = now;
      if (!visible || document.hidden) return;
      const before = t;
      t += dt;
      if (before < SPEAK_AT && t >= SPEAK_AT) {
        title.removeAttribute("data-speak");
        title.getBoundingClientRect(); // restart the speak animation
        title.setAttribute("data-speak", "");
      }
      if (t >= RUN) {
        t = 0;
        current = (current + 1) % lines.length;
        const leaving = (current + lines.length - 1) % lines.length;
        lines.forEach((line, i) => {
          line.toggleAttribute("data-on", i === current);
          line.toggleAttribute("data-out", i === leaving);
        });
      }
    }, 100);

    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, []);

  return null;
}
