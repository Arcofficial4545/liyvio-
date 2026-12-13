import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "ur", "ar"],
  defaultLocale: "en",
  // English lives at "/", Urdu at "/ur/…", Arabic at "/ar/…".
  localePrefix: "as-needed",
  // Urdu and Arabic are partial translations for now, so visitors choose them explicitly.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

export function isRtl(locale: string) {
  return locale === "ur" || locale === "ar";
}

export function dirFor(locale: string): "rtl" | "ltr" {
  return isRtl(locale) ? "rtl" : "ltr";
}
