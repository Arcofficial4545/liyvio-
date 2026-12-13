import Image from "next/image";
import { Fragment } from "react";
import { pilotLogos } from "@/config/site";

/*
 * Until real pilot logos are approved, this beat is one editorial statement of what Liyvio does, set
 * large. As it scrolls up the screen its words light up one after another (a scroll-driven animation,
 * CSS only: .stmt in globals.css). It ends on the language, which rolls between the three Liyvio
 * speaks today, English, Urdu and Arabic, in the same masked roll as the hero headline.
 */
const statement =
  "Liyvio picks up the moment a visitor asks, at noon or at 3 a.m. It opens the exact page they need, answers out loud while it shows them around, and books the demo before they cool off. All in";

const languages = [
  { word: "English.", lang: "en" },
  { word: "اردو.", lang: "ur" },
  { word: "العربية.", lang: "ar" },
];

export function ProofStrip() {
  if (pilotLogos.length > 0) {
    return (
      <section aria-label="Piloting with" className="py-12">
        <div className="container-page flex flex-col items-center gap-6 md:flex-row md:justify-center md:gap-10">
          <p className="t-eyebrow">Piloting with</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {pilotLogos.map((logo) => (
              <li key={logo.name}>
                <Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} className="h-7 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  const words = statement.split(" ");
  return (
    <section aria-labelledby="stmt-title" className="stmt-section">
      <div className="container-page">
        <h2 id="stmt-title" className="sr-only">
          What Liyvio does
        </h2>
        <p className="stmt" style={{ ["--n" as string]: words.length }}>
          <span className="sr-only">{statement} English, Urdu or Arabic.</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="stmt-w" style={{ ["--w" as string]: i }}>
                  {w}
                </span>{" "}
              </Fragment>
            ))}
            <span className="stmt-lang">
              <span>
                {[...languages, languages[0]].map((l, i) => (
                  <span key={i} lang={l.lang}>
                    {l.word}
                  </span>
                ))}
              </span>
            </span>
          </span>
        </p>
      </div>
    </section>
  );
}
