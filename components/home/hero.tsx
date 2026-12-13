import { useTranslations } from "next-intl";
import { Fragment, type CSSProperties } from "react";
import { CallDemo } from "@/components/demo/call-demo";
import { PrimaryCta } from "@/components/marketing/primary-cta";
import { LivePill } from "@/components/ui/live-pill";
import { HeroClock } from "./hero-clock";

/**
 * Splits a line into words that rise out of a blur one after another.
 * With `speak`, each word carries the green "speaking" wave, which hero-clock.tsx starts once per turn.
 */
function Words({ text, delay, step, speak }: { text: string; delay: number; step: number; speak?: boolean }) {
  const words = text.split(" ").filter(Boolean);
  return words.map((w, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="hero-word" style={{ animationDelay: `${delay + i * step}ms` }}>
        {speak ? (
          <span className="hero-say" style={{ animationDelay: `${i * 110}ms` }}>
            {w}
          </span>
        ) : (
          w
        )}
      </span>
    </Fragment>
  ));
}

/**
 * "**Students** find your software confusing.": the part between ** is who it is about, set brighter.
 * Each word sits in its own clipped slot so the swap can roll words up and out, one after another (globals.css).
 */
function Pain({ text }: { text: string }) {
  const words = text
    .split(/\*\*(.+?)\*\*/u)
    .flatMap((part, i) => part.split(/\s+/u).filter(Boolean).map((w) => ({ w, bold: i % 2 === 1 })));
  return words.map(({ w, bold }, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="hero-pw">
        <span style={{ "--i": i } as CSSProperties}>{bold ? <b>{w}</b> : w}</span>
      </span>
    </Fragment>
  ));
}

/**
 * Line one: who gets stuck and why, one audience per turn (buyers, shoppers, students, customers).
 * The sentences share one grid cell, so the headline never reflows when they change; hero-clock.tsx
 * marks the one showing data-on. Screen readers get the first.
 */
function Pains({ items, delay }: { items: string[]; delay: number }) {
  return (
    <span className="hero-in hero-blur hero-pain text-fg-3" style={{ animationDelay: `${delay}ms` }}>
      <span className="sr-only">{items[0].replaceAll("**", "")}</span>
      {items.map((text, i) => (
        <span key={i} aria-hidden="true" data-on={i === 0 || undefined}>
          <Pain text={text} />
        </span>
      ))}
    </span>
  );
}

/**
 * The hook is the pain, then the product: "Students find your software confusing. Liyvio answers them instantly."
 * Copy on the left, the product animation on the right (stacked and centred below xl): the supplied animated
 * SVGs in public/images/hero/feature-demo, picked by theme and width in CSS (.liyvio-product).
 * hero-clock.tsx swaps the audience and makes line two "speak".
 * Background: drifting glow shapes (blurred solid colour) with a fine film grain. The live demo sits below.
 * Everything ambient stops for prefers-reduced-motion.
 */
export function Hero() {
  const t = useTranslations("hero");
  return (
    <section aria-labelledby="hero-title" className="hero relative isolate overflow-clip pb-16 pt-[calc(var(--nav-h)+40px)] md:pb-24 md:pt-[calc(var(--nav-h)+64px)]">
      <div className="hero-aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <HeroClock />

      {/* The copy and the art drift back and fade as the demo scrolls up over them (scroll-driven, globals.css). */}
      <div className="hero-top container-page relative">
        <div className="grid grid-cols-1 items-center gap-14 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] xl:gap-16">
          <div className="hero-copy mx-auto max-w-[760px] text-center xl:mx-0 xl:max-w-none xl:text-start">
            <h1 id="hero-title" className="t-display hero-title">
              <Pains items={t.raw("pains") as string[]} delay={120} />
              <span className="block">
                <Words text={t("titleSolution")} delay={420} step={70} speak />
              </span>
            </h1>

            <p className="hero-in hero-blur t-lead mx-auto mt-6 max-w-[54ch] xl:mx-0" style={{ animationDelay: "800ms" }}>
              {t("lead")}
            </p>

            <div className="hero-in mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row xl:justify-start" style={{ animationDelay: "920ms" }}>
              <PrimaryCta size="lg" location="hero" />
              <LivePill location="hero" className="live-pill--lg" />
            </div>
          </div>

          <div
            className="hero-in liyvio-product"
            role="img"
            lang="en"
            aria-label="Hamza asks how lead routing works. Liyvio shows a rule that assigns Dubai leads to Sara. Omar chooses Dubai on a sample form and the software assigns his inquiry to Sara automatically."
            style={{ animationDelay: "700ms" }}
          >
            <span className="liyvio-product-art" />
          </div>
        </div>
      </div>

      <div className="hero-in container-wide relative mt-16 md:mt-24" style={{ animationDelay: "1000ms" }}>
        <div className="hero-tilt">
          <div className="hero-tilt-inner">
            <CallDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
