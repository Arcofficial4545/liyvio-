import type { ReactNode } from "react";

export type SceneId = "saas" | "store" | "university";
export type Lang = "en" | "ur" | "ar";

/** A spoken line. Non-English lines carry their language and an English translation (`tr`). */
export type Line = { who: "agent" | "caller"; at: number; end: number; text: string; lang?: Lang; tr?: string };

/** What the customer's website needs to draw one moment of the call. */
export type SiteFrame = {
  t: number;
  page: string;
  /** The element Liyvio is pointing at, outlined in teal. */
  hl: string | null;
  /** True once a scene flag (toggle on, item in cart…) has happened. */
  on: (flag: string) => boolean;
};

/**
 * One live call, as data. Times are seconds from the start of the loop.
 * Cursor moves take 0.7s to arrive; a click lands 0.1s after arrival.
 */
export type Scene = {
  id: SceneId;
  domain: string;
  caller: { name: string; place: string; image: string };
  /** The language the caller switches to mid-call, and when Liyvio picks it up. */
  second: Exclude<Lang, "en">;
  switchAt: number;
  loop: number;
  /** The still frame shown when the visitor prefers reduced motion. */
  rest: number;
  lines: Line[];
  moves: { at: number; target: string; click?: boolean }[];
  highlights: { from: number; to: number; target: string }[];
  actions: { at: number; text: string; positive?: boolean }[];
  chapters: { at: number; label: string; desc: string }[];
  /** Page changes; the first starts at 0. */
  pages: { at: number; id: string; path: string }[];
  /** Flag name → the time it switches on. */
  flags: Record<string, number>;
  Site: (props: { f: SiteFrame }) => ReactNode;
};

export const languageNames: Record<Exclude<Lang, "en">, { native: string; english: string }> = {
  ur: { native: "اردو", english: "Urdu" },
  ar: { native: "العربية", english: "Arabic" },
};
