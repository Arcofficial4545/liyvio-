"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { VisualCard } from "@/components/ui/cards";
import { DiscoverVignette, EvaluateVignette, GetStartedVignette } from "@/components/vignettes";

const stages = {
  discover: {
    label: "Discover",
    quote: "I just want to know what this is, and whether it\u2019s for me.",
    does: "Liyvio gives a short tour of the features that match what they said, in plain words, then asks what they\u2019d like to see next.",
    card: "A tour that fits what they said",
    Vignette: DiscoverVignette,
  },
  evaluate: {
    label: "Evaluate",
    quote: "Okay, but will it fit how my team works?",
    does: "Liyvio jumps straight to the relevant feature, runs it with their scenario, handles objections and compares plans.",
    card: "Their scenario, on your real product",
    Vignette: EvaluateVignette,
  },
  start: {
    label: "Get started",
    quote: "I\u2019ve signed up. Where do I even begin?",
    does: "Liyvio walks them through their first steps on the real platform, clicking, filling and configuring, until it\u2019s done.",
    card: "First steps, done together",
    Vignette: GetStartedVignette,
  },
} as const;
type Stage = keyof typeof stages;

export function StagesTabs() {
  const [stage, setStage] = useState<Stage>("discover");
  const s = stages[stage];
  return (
    <div>
      <div className="mb-10 flex justify-center">
        <SegmentedControl<Stage>
          label="Visitor stage"
          value={stage}
          onChange={setStage}
          items={(Object.keys(stages) as Stage[]).map((k) => ({ value: k, label: stages[k].label, controls: "stage-panel" }))}
        />
      </div>
      <div id="stage-panel" role="tabpanel" aria-label={s.label} className="min-h-[440px]">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={stage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5">
              <blockquote className="t-quote text-fg">&ldquo;{s.quote}&rdquo;</blockquote>
              <p className="t-eyebrow mt-8">What Liyvio does</p>
              <p className="mt-3 text-[17px] leading-7 text-fg-2">{s.does}</p>
            </div>
            <div className="lg:col-span-7">
              <VisualCard media={<s.Vignette />} mediaClassName="min-h-[280px]" title={s.card} />
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
