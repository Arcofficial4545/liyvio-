/**
 * Site configuration: launch stage, links, pricing and proof data.
 * Values in [[double brackets]] are placeholders the team must replace with real data.
 * Proof arrays that are empty hide their component automatically (no fabricated proof).
 */

export type LaunchStage = "pilot" | "live";

/** `pilot`: "Join the pilot" CTAs and "Free during pilot" pricing. `live`: "Start free". */
export const LAUNCH_STAGE: LaunchStage = "pilot";

/** When false, "Talk to Liyvio" opens the waitlist modal instead of a session room. */
export const LIVE_SESSIONS_ENABLED: boolean = false;

export const site = {
  name: "Liyvio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://liyvio.com",
  contact: {
    email: "[[hello@liyvio.com]]",
    whatsapp: "[[+92…]]",
    security: "[[security@liyvio.com]]",
    linkedin: "[[linkedin.com/company/liyvio]]",
    bookingUrl: null as string | null, // [[Book 20 minutes]] embed URL
  },
  social: [
    { network: "LinkedIn", href: "#", icon: "linkedin" },
    { network: "X", href: "#", icon: "x" },
    { network: "YouTube", href: "#", icon: "youtube" },
    { network: "GitHub", href: "#", icon: "github" },
  ] as const,
  statusPageUrl: null as string | null, // [[status page]]
  embedSnippet: '<script src="https://cdn.liyvio.com/agent.js" data-agent="[[AGENT_ID]]" defer></script>',
} as const;

/* ---------------------------------------------------------------- Proof */

export type PilotLogo = { name: string; src: string; width: number; height: number };
export type Testimonial = { quote: string; name: string; role: string; org: string; photo?: string; logo?: string };
export type StatResult = { value: string; label: string; source: string };

/** Add real pilot partners only (with permission). Empty = the strip lists product facts instead. */
export const pilotLogos: PilotLogo[] = [];

/** Real, approved quotes only. Empty = section hidden. Quotes render in Alpino, so no digits. */
export const testimonials: Testimonial[] = [];

export const research = {
  status: "in-progress" as "in-progress" | "published",
  participants: "60+",
  domains: 3,
  measures: ["comprehension", "task completion", "satisfaction"],
  /** Up to three real results with a citation. Empty = results hidden. */
  results: [] as StatResult[],
  citation: null as string | null,
};

/* ---------------------------------------------------------------- Pricing */

export type PlanId = "pilot" | "starter" | "growth" | "enterprise";

export type Plan = {
  id: PlanId;
  name: string;
  audience: string;
  /** Monthly USD price; null = custom. Every number is a placeholder until cost per minute is validated. */
  priceUsd: number | null;
  minutes: string;
  agents: string;
  highlights: string[];
  featured?: boolean;
};

export const pricing = {
  /** Approximate PKR per USD for the currency toggle. [[confirm rate]] */
  pkrRate: 280,
  /** Annual discount shown as [[−20%]]. */
  annualDiscount: 0.2,
  overagePerMinuteUsd: 0.18,
  educationDiscount: "[[50% off]]",
  placeholder: true,
  plans: [
    {
      id: "pilot",
      name: "Pilot",
      audience: "Try Liyvio on your own website.",
      priceUsd: 0,
      minutes: "[[30]]",
      agents: "1 agent",
      highlights: ["[[30]] live minutes / mo", "1 agent", "Liyvio badge on widget", "Community support"],
    },
    {
      id: "starter",
      name: "Starter",
      audience: "For a small team with one product.",
      priceUsd: 49,
      minutes: "[[250]]",
      agents: "1 agent",
      highlights: ["[[250]] live minutes / mo", "1 agent", "Remove the Liyvio badge", "Email summaries", "Lead scoring"],
    },
    {
      id: "growth",
      name: "Growth",
      audience: "For teams that sell and support live.",
      priceUsd: 199,
      minutes: "[[1,200]]",
      agents: "3 agents",
      highlights: [
        "[[1,200]] live minutes / mo",
        "3 agents",
        "HubSpot & Salesforce sync",
        "AI coaching",
        "Arabic (beta)",
        "Priority support",
      ],
      featured: true,
    },
    {
      id: "enterprise",
      name: "Institutions & Enterprise",
      audience: "Universities, large stores and SaaS at scale.",
      priceUsd: null,
      minutes: "Volume",
      agents: "Custom",
      highlights: ["Volume minutes", "SSO", "Data-residency options", "SLA", "Onboarding help", "Invoicing in PKR"],
    },
  ] satisfies Plan[],
};

/* ---------------------------------------------------------------- Navigation */

export type NavKey =
  | "liveSessions" | "setup" | "knowledge" | "languages" | "leads" | "insights" | "security"
  | "saas" | "ecommerce" | "education"
  | "about" | "research" | "careers" | "contact" | "changelog" | "blog";

export type NavIcon =
  | "radio" | "wand" | "book" | "languages" | "target" | "lightbulb" | "shield"
  | "app" | "bag" | "school" | "users" | "flask" | "briefcase" | "mail" | "history" | "pen";

export type NavItem = { key: NavKey; href: string; icon: NavIcon };

export const navMenus: Record<"product" | "solutions" | "company", NavItem[]> = {
  product: [
    { key: "liveSessions", href: "/product#live-sessions", icon: "radio" },
    { key: "setup", href: "/product#setup", icon: "wand" },
    { key: "knowledge", href: "/product#knowledge", icon: "book" },
    { key: "languages", href: "/product#languages", icon: "languages" },
    { key: "leads", href: "/product#leads", icon: "target" },
    { key: "insights", href: "/product#insights", icon: "lightbulb" },
    { key: "security", href: "/security", icon: "shield" },
  ],
  solutions: [
    { key: "saas", href: "/solutions/saas", icon: "app" },
    { key: "ecommerce", href: "/solutions/ecommerce", icon: "bag" },
    { key: "education", href: "/solutions/education", icon: "school" },
  ],
  company: [
    { key: "about", href: "/about", icon: "users" },
    { key: "research", href: "/research", icon: "flask" },
    { key: "careers", href: "/about#careers", icon: "briefcase" },
    { key: "contact", href: "/contact", icon: "mail" },
    { key: "changelog", href: "/changelog", icon: "history" },
    { key: "blog", href: "/blog", icon: "pen" },
  ],
};

export type FooterLinkKey =
  | "liveSessions" | "setup" | "languages" | "leads" | "insights" | "pricing" | "changelog"
  | "saas" | "ecommerce" | "education"
  | "about" | "research" | "careers" | "contact" | "blog"
  | "security" | "privacy" | "terms" | "cookies" | "aiPolicy";

export const footerColumns: { key: "product" | "solutions" | "company" | "trust"; links: { key: FooterLinkKey; href: string }[] }[] = [
  {
    key: "product",
    links: [
      { key: "liveSessions", href: "/product#live-sessions" },
      { key: "setup", href: "/product#setup" },
      { key: "languages", href: "/product#languages" },
      { key: "leads", href: "/product#leads" },
      { key: "insights", href: "/product#insights" },
      { key: "pricing", href: "/pricing" },
      { key: "changelog", href: "/changelog" },
    ],
  },
  {
    key: "solutions",
    links: [
      { key: "saas", href: "/solutions/saas" },
      { key: "ecommerce", href: "/solutions/ecommerce" },
      { key: "education", href: "/solutions/education" },
    ],
  },
  {
    key: "company",
    links: [
      { key: "about", href: "/about" },
      { key: "research", href: "/research" },
      { key: "careers", href: "/about#careers" },
      { key: "contact", href: "/contact" },
      { key: "blog", href: "/blog" },
    ],
  },
  {
    key: "trust",
    links: [
      { key: "security", href: "/security" },
      { key: "privacy", href: "/legal/privacy" },
      { key: "terms", href: "/legal/terms" },
      { key: "cookies", href: "/legal/cookies" },
      { key: "aiPolicy", href: "/legal/ai-policy" },
    ],
  },
];

/** Public marketing routes, used by the sitemap. */
export const publicRoutes = [
  "/",
  "/product",
  "/solutions/saas",
  "/solutions/ecommerce",
  "/solutions/education",
  "/pricing",
  "/research",
  "/security",
  "/about",
  "/contact",
  "/blog",
  "/changelog",
  "/live",
  "/signup",
  "/login",
  "/legal/privacy",
  "/legal/terms",
  "/legal/cookies",
  "/legal/ai-policy",
] as const;
