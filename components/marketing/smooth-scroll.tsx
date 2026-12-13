"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/*
 * Smooth, eased scrolling for the whole site (mouse wheel and trackpad; touch stays native).
 * Lenis moves the real window scroll, so sticky elements, scroll-driven CSS animations, keyboard
 * scrolling and the browser's own scroll position all keep working. It re-measures the page itself
 * when its height changes (including route changes).
 *
 * - Off for visitors who prefer reduced motion: they get plain native scrolling.
 * - Paused while a dialog or the mobile menu is open: Radix locks scrolling by marking <body> with
 *   data-scroll-locked, and Lenis must not scroll the page behind it.
 * - Same-page links (#chapter, the skip link) glide to their target. Lenis's own `anchors` option is
 *   not used: it lets the browser's instant jump happen too, so the page flashes at the target and
 *   glides back. Here the jump is cancelled and focus still moves for the skip link. Lenis's scrollTo
 *   already honours the page's scroll-padding-top and the target's scroll-margin-top, so the glide stops
 *   exactly where a native jump would (no offset of our own, or the nav clearance counts twice).
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let lockWatch: MutationObserver | null = null;

    const onClick = (e: MouseEvent) => {
      if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      if (url.hash !== location.hash) history.pushState(null, "", url.hash);
      lenis.scrollTo(target, {
        // Like a native fragment jump: focus moves only to targets that can take it (e.g. <main tabIndex={-1}>).
        onComplete: () => {
          if (target.tabIndex >= 0 || target.hasAttribute("tabindex")) target.focus({ preventScroll: true });
        },
      });
    };

    const teardown = () => {
      document.removeEventListener("click", onClick);
      lockWatch?.disconnect();
      lockWatch = null;
      lenis?.destroy();
      lenis = null;
    };

    const setup = () => {
      teardown();
      if (reduce.matches) return;
      const instance = new Lenis({ autoRaf: true, lerp: 0.1, allowNestedScroll: true, stopInertiaOnNavigate: true });
      lenis = instance;
      const syncLock = () => (document.body.hasAttribute("data-scroll-locked") ? instance.stop() : instance.start());
      lockWatch = new MutationObserver(syncLock);
      lockWatch.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] });
      syncLock();
      document.addEventListener("click", onClick);
    };

    setup();
    reduce.addEventListener("change", setup);
    return () => {
      reduce.removeEventListener("change", setup);
      teardown();
    };
  }, []);

  return null;
}
