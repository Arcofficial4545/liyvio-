"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// i18n-review: Urdu and Arabic lines need a native-speaker review before launch.
const lines = [
  { lang: "en", dir: "ltr", text: "Show me how to enrol in a course.", cls: "font-display font-medium tracking-[-0.02em]" },
  { lang: "ur", dir: "rtl", text: "مجھے دکھائیں کہ کورس میں داخلہ کیسے لیتے ہیں۔", cls: "font-urdu leading-[2.1]" },
  { lang: "ar", dir: "rtl", text: "أرني كيف أسجّل في دورة.", cls: "font-arabic" },
] as const;

/** One request shown three ways, crossfading every 3.5s; static and stacked under reduced motion. */
export function ScriptShowcase() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAnimate(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!animate) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % lines.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [animate]);

  if (!animate) {
    return (
      <ul className="mx-auto mt-12 max-w-[900px] space-y-4 text-center text-[clamp(26px,4vw,40px)] text-on-emphasis">
        {lines.map((l) => (
          <li key={l.lang} lang={l.lang} dir={l.dir} className={l.cls}>
            {l.text}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="relative mx-auto mt-12 grid min-h-[120px] max-w-[900px] place-items-center text-center text-[clamp(26px,4vw,40px)] text-on-emphasis" aria-live="off">
      {lines.map((l, i) => (
        <p
          key={l.lang}
          lang={l.lang}
          dir={l.dir}
          aria-hidden={i !== index}
          className={cn("col-start-1 row-start-1 transition-opacity duration-[420ms]", l.cls, i === index ? "opacity-100" : "opacity-0")}
        >
          {l.text}
        </p>
      ))}
    </div>
  );
}
