import type { Metadata } from "next";
import { site } from "@/config/site";
import { routing } from "@/i18n/routing";

/** Localised URL for a path: English has no prefix (as-needed routing). */
export function localizedPath(locale: string, path: string) {
  const clean = path === "/" ? "" : path;
  return locale === routing.defaultLocale ? clean || "/" : `/${locale}${clean}`;
}

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}

type PageMetaInput = {
  locale: string;
  path: string;
  title: string;
  description: string;
  /** The page H1, used on the Open Graph image. */
  ogTitle?: string;
  noindex?: boolean;
};

export function pageMetadata({ locale, path, title, description, ogTitle, noindex }: PageMetaInput): Metadata {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = localizedPath(l, path);
  languages["x-default"] = localizedPath(routing.defaultLocale, path);
  const og = `/og?title=${encodeURIComponent(ogTitle ?? title)}`;

  return {
    title,
    description,
    alternates: { canonical: localizedPath(locale, path), languages },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: localizedPath(locale, path),
      locale: locale === "en" ? "en_US" : locale === "ur" ? "ur_PK" : "ar_AE",
      images: [{ url: og, width: 1200, height: 630, alt: ogTitle ?? title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [og] },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

export function breadcrumbLd(locale: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(localizedPath(locale, item.path)),
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a.replace(/\[\[|\]\]/g, "") },
    })),
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Liyvio",
  url: site.url,
  logo: absoluteUrl("/icon.svg"),
  foundingLocation: { "@type": "Place", name: "Lahore, Pakistan" },
  description:
    "Liyvio is an AI voice agent for websites. It talks with each visitor, opens the right page and shows the answer live, in English, Urdu or Arabic.",
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Liyvio",
  url: site.url,
  inLanguage: ["en", "ur", "ar"],
};

/** No `offers` until prices are final (build prompt §13). */
export const softwareLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Liyvio",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "An AI voice agent that talks with website visitors, opens the right page and shows the answer live, in English, Urdu or Arabic (beta).",
  url: site.url,
};
