"use client";

/**
 * Consent-gated, privacy-friendly analytics (build prompt §14).
 * Nothing loads and no event is sent until the visitor accepts non-essential cookies.
 * Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN to enable Plausible after consent.
 */

export type AnalyticsEvent =
  | "cta_primary_click"
  | "cta_live_click"
  | "hero_scene_change"
  | "hero_pause"
  | "pricing_toggle"
  | "signup_url_submit"
  | "contact_submit"
  | "study_signup_submit"
  | "faq_open"
  | "theme_toggle"
  | "locale_change";

type Props = Record<string, string | number | boolean>;
type Consent = "granted" | "denied" | null;

const CONSENT_KEY = "liyvio-consent";
const listeners = new Set<() => void>();

declare global {
  interface Window {
    plausible?: ((event: string, options?: { props?: Props }) => void) & { q?: unknown[] };
  }
}

export function getConsent(): Consent {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Exclude<Consent, null>) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage unavailable: treat as this-visit only */
  }
  if (value === "granted") loadAnalytics();
  listeners.forEach((fn) => fn());
}

export function subscribeConsent(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

let loaded = false;
export function loadAnalytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (loaded || !domain || getConsent() !== "granted") return;
  loaded = true;
  window.plausible =
    window.plausible ||
    Object.assign((...args: unknown[]) => {
      (window.plausible!.q = window.plausible!.q || []).push(args);
    }, {});
  const script = document.createElement("script");
  script.defer = true;
  script.dataset.domain = domain;
  script.src = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC ?? "https://plausible.io/js/script.js";
  document.head.appendChild(script);
}

export function track(event: AnalyticsEvent, props?: Props) {
  if (typeof window === "undefined") return;
  const allowed = getConsent() === "granted";
  if (process.env.NODE_ENV === "development") {
    console.debug(`[analytics${allowed ? "" : " · blocked, no consent"}]`, event, props ?? {});
  }
  if (!allowed) return;
  window.plausible?.(event, props ? { props } : undefined);
}
