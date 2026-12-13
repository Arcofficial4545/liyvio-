import type { ComponentType } from "react";
import type { ImageAsset } from "@/lib/images";

export type SceneId = "saas" | "store" | "university";
export type DemoLang = "en" | "ur" | "ar";

/** A spoken line. `en` is the English translation shown under Urdu/Arabic lines. */
export type Line = { at: number; who: "visitor" | "liyvio"; text: string; en?: string; dur: number };

/**
 * A cursor move that arrives on `target` (a data-target id inside the product stage) at `at`.
 * The cursor leaves 0.75s earlier on a slight arc. `click` adds the ripple; `chip` labels the target;
 * `log` adds an action-log row (ticked 0.3s later).
 */
export type Move = { at: number; target: string; click?: boolean; chip?: string; log?: string };

export type Outcome =
  | { kind: "score"; title: string; score: number; label: string; chips?: string[] }
  | { kind: "check"; title: string; value: string }
  | { kind: "value"; title: string; value: string }
  | { kind: "insight"; text: string };

export type Scene<S = unknown> = {
  id: SceneId;
  language: DemoLang;
  /** Tab label parts: product kind and the language as written in its own script. */
  kind: string;
  langLabel: string;
  beta?: boolean;
  visitor: { name: string; photo: ImageAsset };
  /** One sentence for screen readers. */
  description: string;
  duration: number;
  lines: Line[];
  thinks: [at: number, dur: number][];
  moves: Move[];
  /** Extra log rows that are not cursor moves (e.g. the checkout guardrail). */
  notes?: { at: number; text: string; guard?: boolean }[];
  outcomesAt: number;
  outcomes: Outcome[];
  /** Pure: product state at time t (seconds since scene start). */
  product: (t: number) => S;
  url: (s: S) => string;
  Product: ComponentType<{ s: S }>;
};

/** Design size of the product stage; it is scaled to fit its column. */
export const STAGE_W = 840;
export const STAGE_H = 560;
