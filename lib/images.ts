/**
 * Image registry, mirroring prompts/02-liyvio-image-prompts.md and design/image-assets.json.
 * Generated people are illustrative only: never label them as customers, testimonials or team.
 */
export type ImageAsset = { src: string; alt: string; width: number; height: number };

export const images = {
  visitorUniversity: { src: "/images/hero/visitor-university.webp", alt: "", width: 1280, height: 800 },
  visitorSaas: { src: "/images/hero/visitor-saas.webp", alt: "", width: 1280, height: 800 },
  visitorStore: { src: "/images/hero/visitor-store.webp", alt: "", width: 1280, height: 800 },
  headphonesCharcoal: { src: "/images/demo/store/headphones-charcoal.webp", alt: "Wireless sport earbuds in charcoal", width: 1200, height: 1200 },
  headphonesWhite: { src: "/images/demo/store/headphones-white.webp", alt: "Wireless sport earbuds in white", width: 1200, height: 1200 },
  headphonesTeal: { src: "/images/demo/store/headphones-teal.webp", alt: "Wireless sport earbuds in teal", width: 1200, height: 1200 },
  campusBanner: { src: "/images/demo/university/campus-banner.webp", alt: "", width: 2400, height: 800 },
  solutionSaas: { src: "/images/solutions/saas.webp", alt: "A product team discussing their software at a laptop", width: 2400, height: 1500 },
  solutionEcommerce: { src: "/images/solutions/ecommerce.webp", alt: "An online store owner packing an order in her studio", width: 2400, height: 1500 },
  solutionEducation: { src: "/images/solutions/education.webp", alt: "Two university students working through their student portal together", width: 2400, height: 1500 },
  lostCursor: { src: "/images/illustrations/404-lost-cursor.svg", alt: "A cursor that took a wrong turn", width: 960, height: 720 },
  emptySessions: { src: "/images/illustrations/empty-sessions.svg", alt: "No sessions yet", width: 640, height: 480 },
  emptyLeads: { src: "/images/illustrations/empty-leads.svg", alt: "No leads yet", width: 640, height: 480 },
  emptyInsights: { src: "/images/illustrations/empty-insights.svg", alt: "Insights will appear after your first sessions", width: 640, height: 480 },
  blogCoverA: { src: "/images/blog/cover-template-a.webp", alt: "", width: 2400, height: 1260 },
  blogCoverB: { src: "/images/blog/cover-template-b.webp", alt: "", width: 2400, height: 1260 },
  blogCoverC: { src: "/images/blog/cover-template-c.webp", alt: "", width: 2400, height: 1260 },
  lahore: { src: "/images/about/lahore-illustrative.webp", alt: "Red brick facade with a geometric lattice window and a teal door", width: 2400, height: 800 },
  studySession: { src: "/images/research/study-illustrative.webp", alt: "A study participant wearing headphones at a laptop while a researcher takes notes", width: 2400, height: 1500 },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
