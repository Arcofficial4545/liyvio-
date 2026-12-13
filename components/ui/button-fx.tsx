"use client";

import { useEffect } from "react";

const SELECTOR = ".btn, .live-pill, .icon-btn";
const PULL = 6; // px: how far a button drifts toward the cursor

/**
 * Pointer motion for every pill button on the site, from one set of document listeners:
 * - with a mouse, the button drifts up to 6px toward the cursor, and springs back with a small
 *   overshoot when the cursor leaves (the CSS translate transition),
 * - a press sets data-press, which CSS turns into a quick squash,
 * - --mx / --my place the pointer glow on the small pills.
 * The hover jelly and sheen are pure CSS. All motion is off when the user prefers reduced motion.
 */
export function ButtonFx() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current: HTMLElement | null = null;
    let pressed: HTMLElement | null = null;

    const find = (target: EventTarget | null) =>
      target instanceof Element ? (target.closest(SELECTOR) as HTMLElement | null) : null;

    const onMove = (e: PointerEvent) => {
      const el = find(e.target);
      if (el !== current) {
        if (current) current.style.translate = "";
        current = el;
      }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x.toFixed(0)}px`);
      el.style.setProperty("--my", `${y.toFixed(0)}px`);
      if (reduce.matches || e.pointerType !== "mouse") return;
      const dx = Math.max(-1, Math.min(1, (x / r.width - 0.5) * 2));
      const dy = Math.max(-1, Math.min(1, (y / r.height - 0.5) * 2));
      el.style.translate = `${(dx * PULL).toFixed(1)}px ${(dy * PULL).toFixed(1)}px`;
    };

    const onOut = (e: PointerEvent) => {
      if (current && !current.contains(e.relatedTarget as Node | null)) {
        current.style.translate = "";
        current = null;
      }
    };

    const onDown = (e: PointerEvent) => {
      const el = find(e.target);
      if (!el || e.button !== 0 || reduce.matches) return;
      el.setAttribute("data-press", "");
      pressed = el;
    };

    const onUp = () => {
      pressed?.removeAttribute("data-press");
      pressed = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return null;
}
