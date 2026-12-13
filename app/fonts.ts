import localFont from "next/font/local";
import { Google_Sans, Google_Sans_Code, Noto_Nastaliq_Urdu, Noto_Sans_Arabic } from "next/font/google";

/**
 * Type roles (build prompt §5.2):
 * - Author: display (H1–H3, numbers, prices). Preloaded.
 * - Google Sans: text and UI. Latin subset only, so Arabic-script glyphs fall through to Noto Sans Arabic.
 * - Alpino: wordmark, pull quotes, one manifesto line per page. Never digits.
 * - Google Sans Code: eyebrows, timestamps, logs, code.
 * - Noto Nastaliq Urdu / Noto Sans Arabic: Urdu and Arabic. Loaded lazily via unicode-range.
 */
export const author = localFont({
  src: "../public/fonts/Author-Variable.woff2",
  variable: "--font-author",
  weight: "200 700",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

export const alpino = localFont({
  src: "../public/fonts/Alpino-Variable.woff2",
  variable: "--font-alpino",
  weight: "100 900",
  display: "swap",
  preload: false,
});

export const googleSans = Google_Sans({
  subsets: ["latin"],
  variable: "--font-gsans",
  display: "swap",
  preload: true,
});

export const sansCode = Google_Sans_Code({
  subsets: ["latin"],
  variable: "--font-gs-code",
  display: "swap",
  preload: false,
});

export const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-nastaliq",
  display: "swap",
  preload: false,
});

export const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-ar",
  display: "swap",
  preload: false,
});

export const fontVariables = [
  author.variable,
  alpino.variable,
  googleSans.variable,
  sansCode.variable,
  nastaliq.variable,
  notoArabic.variable,
].join(" ");
