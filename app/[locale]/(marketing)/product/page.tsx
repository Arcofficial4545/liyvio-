import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  BarChart3,
  BookOpenCheck,
  CircleHelp,
  FileUp,
  Globe,

  Languages,
  Link2,
  ListChecks,
  MessageSquareText,
  Mic,
  MousePointerClick,
  PencilLine,

  RefreshCcw,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Target,
  TestTube2,
  UserRound,
  Video,
  Zap,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CallDemo } from "@/components/demo/call-demo";
import { ArchitectureDiagram } from "@/components/marketing/architecture-diagram";
import { ChapterNav } from "@/components/marketing/chapter-nav";
import { EnOnly } from "@/components/marketing/en-only";
import { JsonLd } from "@/components/marketing/json-ld";
import { PrimaryCta } from "@/components/marketing/primary-cta";
import { PartialTranslationNotice, Section, SectionHeader } from "@/components/marketing/section";
import { GhostLink } from "@/components/ui/button";
import { FeatureCard, VisualCard } from "@/components/ui/cards";
import { LivePill } from "@/components/ui/live-pill";
import { Eyebrow } from "@/components/ui/primitives";
import {
  BrowserLoadingVignette,
  CoachingVignette,
  CrawlVignette,
  CrmSyncVignette,
  DocsVignette,

  LeadScoreVignette,
  ReviewVignette,
  TopQuestionsVignette,
} from "@/components/vignettes";
import {
  AllowListVignette,
  HandoffVignette,
  LanguagesVignette,
  SiteStaysVignette,
  SourcedAnswerVignette,
  TranscriptVignette,
} from "@/components/vignettes/more";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { FinalCtaSection } from "@/components/home/sections";

type Props = { params: Promise<{ locale: string }> };

const TITLE = "Everything a live product guide needs.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({
    locale,
    path: "/product",
    title: "Product",
    description: "Voice, a real browser, your approved knowledge and the follow-up, working as one. See how Liyvio sessions, setup, languages, lead scoring and guardrails work.",
    ogTitle: TITLE,
  });
}

type Chapter = {
  id: string;
  nav: string;
  eyebrow: string;
  title: string;
  lead: string;
  bento: [{ title: string; body: string; media: ReactNode }, { title: string; body: string; media: ReactNode }];
  features: { icon: ReactNode; title: string; body: string }[];
  link?: { href: string; label: string };
};

const i = (Icon: typeof Mic) => <Icon size={18} strokeWidth={1.75} />;

const chapters: Chapter[] = [
  {
    id: "live-sessions",
    nav: "Live sessions",
    eyebrow: "Live sessions",
    title: "A real conversation, on your real product.",
    lead: "Voice and a live browser in one call. Visitors speak, interrupt and ask anything, and Liyvio answers out loud while it clicks, scrolls and types on your actual site.",
    bento: [
      { title: "It listens, then shows", body: "Every answer comes with the matching screen, so visitors see what Liyvio means.", media: <TranscriptVignette /> },
      { title: "Your site, streamed live", body: "Liyvio opens your real website in a secure cloud browser and streams it into the call.", media: <BrowserLoadingVignette /> },
    ],
    features: [
      { icon: i(Mic), title: "Interrupt any time", body: "Liyvio stops mid-sentence, listens and changes course." },
      { icon: i(Zap), title: "Starts in seconds", body: "No download and no sign-up for your visitors." },
      { icon: i(Link2), title: "A button, a link or an email", body: "Start sessions from your site or a shared link." },
      { icon: i(MessageSquareText), title: "Always says it's an AI", body: "Every session opens with Liyvio introducing itself." },
    ],
  },
  {
    id: "setup",
    nav: "Setup",
    eyebrow: "Smart setup",
    title: "From your URL to a live guide, without a developer.",
    lead: "Liyvio drafts your agent from your public pages. You correct it in a clean editor, then publish with one line of code or a link.",
    bento: [
      { title: "Crawl: a first draft in minutes", body: "Titles, headings, feature copy and navigation, read from public pages only.", media: <CrawlVignette /> },
      { title: "Review: you have the last word", body: "Keep, edit or remove anything, then add use cases, FAQs, tone and talking points.", media: <ReviewVignette /> },
    ],
    features: [
      { icon: i(Globe), title: "Public pages only", body: "Nothing behind a login is ever read." },
      { icon: i(PencilLine), title: "Your tone, your talking points", body: "Tell Liyvio how to speak and what to stress." },
      { icon: i(TestTube2), title: "Test before you publish", body: "Run a private session against your draft." },
      { icon: i(ScrollText), title: "One line or a link", body: "Embed the snippet or share a session link." },
    ],
  },
  {
    id: "knowledge",
    nav: "Knowledge",
    eyebrow: "Knowledge base",
    title: "Answers only from what you approve.",
    lead: "Crawled pages, your edits and your documents merge into one knowledge base. Liyvio answers from it, and says so when it doesn't know.",
    bento: [
      { title: "Upload your documents", body: "PDFs, FAQs, help articles and pricing sheets, indexed in the background.", media: <DocsVignette /> },
      { title: "Every answer has a source", body: "See which page or document an answer came from.", media: <SourcedAnswerVignette /> },
    ],
    features: [
      { icon: i(FileUp), title: "Drag-and-drop upload", body: "Files are indexed and ready in minutes." },
      { icon: i(BookOpenCheck), title: "One approved source", body: "Crawl, edits and documents merge into one base." },
      { icon: i(CircleHelp), title: "Honest when unsure", body: "If it doesn't know, it says so and offers a human." },
      { icon: i(RefreshCcw), title: "Always up to date", body: "Re-crawl or replace a file whenever things change." },
    ],
  },
  {
    id: "languages",
    nav: "Languages",
    eyebrow: "Languages",
    title: "English and Urdu, with Arabic in beta.",
    lead: "Your site stays in English. Liyvio explains it in the language the visitor speaks, and replies in the language it hears.",
    bento: [
      { title: "One request, three languages", body: "Visitors simply speak. No language menus, no extra agents.", media: <LanguagesVignette /> },
      { title: "Your site never needs translating", body: "The page stays as it is, and the explanation follows the visitor.", media: <SiteStaysVignette /> },
    ],
    features: [
      { icon: i(Languages), title: "Same agent, no extra setup", body: "One knowledge base serves every language." },
      { icon: i(Mic), title: "Replies in the language it hears", body: "Liyvio follows the visitor, not a setting." },
      { icon: i(ScrollText), title: "Transcripts in the right script", body: "Urdu and Arabic render right to left, with translations." },
      { icon: i(Sparkles), title: "Arabic in beta", body: "Full voice sessions, labelled Beta while we test." },
    ],
  },
  {
    id: "leads",
    nav: "Leads & CRM",
    eyebrow: "Leads & CRM",
    title: "Every session becomes a qualified lead.",
    lead: "Each session is scored High, Medium or Low from engagement, questions asked, features explored and stated interest, then synced to your CRM.",
    bento: [
      { title: "Scores with reasons", body: "See the signals behind every score, plus a short summary.", media: <LeadScoreVignette /> },
      { title: "Synced after every call", body: "HubSpot first, Salesforce next: contact, summary and score.", media: <CrmSyncVignette /> },
    ],
    features: [
      { icon: i(Target), title: "Scored automatically", body: "High, Medium or Low, with the signals shown." },
      { icon: i(ListChecks), title: "Summaries in seconds", body: "What they asked, what they saw, what they want." },
      { icon: i(RefreshCcw), title: "CRM sync", body: "Contacts and notes appear without copy-paste." },
      { icon: i(Video), title: "Recordings, with consent", body: "Replay any session the visitor agreed to record." },
    ],
  },
  {
    id: "insights",
    nav: "Insights",
    eyebrow: "Insights & coaching",
    title: "See where visitors get stuck, and fix it.",
    lead: "Liyvio groups recurring questions, confusing pages and drop-off points, and suggests fixes for your knowledge base.",
    bento: [
      { title: "Suggested fixes", body: "Apply a suggested answer to your knowledge base in one click.", media: <CoachingVignette /> },
      { title: "Top questions", body: "Ranked by how often visitors ask them.", media: <TopQuestionsVignette /> },
    ],
    features: [
      { icon: i(CircleHelp), title: "Recurring questions", body: "Know what to explain better on your site." },
      { icon: i(MousePointerClick), title: "Confusing areas", body: "Pages where visitors ask for help most." },
      { icon: i(BarChart3), title: "Drop-off points", body: "The step where sessions end.", },
      { icon: i(Sparkles), title: "Weekly top insight", body: "One clear change to make each week." },
    ],
  },
  {
    id: "guardrails",
    nav: "Guardrails",
    eyebrow: "Guardrails",
    title: "Guardrails, not guesswork.",
    lead: "You decide what Liyvio may do. It never enters payment details or passwords, and it always says it's an AI.",
    bento: [
      { title: "An allow-list of actions", body: "Choose what Liyvio may click. Sensitive actions are blocked.", media: <AllowListVignette /> },
      { title: "Hands off to a human", body: "When someone asks for a person, your team gets the conversation.", media: <HandoffVignette /> },
    ],
    features: [
      { icon: i(Globe), title: "Reads only public pages", body: "Nothing behind a login, ever." },
      { icon: i(BookOpenCheck), title: "Approved knowledge only", body: "Replies come from what you reviewed." },
      { icon: i(UserRound), title: "Human handoff", body: "A person is always one sentence away." },
      { icon: i(ShieldCheck), title: "Consent and control", body: "Recording needs consent; delete any session." },
    ],
    link: { href: "/security", label: "Read how we handle data" },
  },
];

const layers = [
  ["Voice", "Real-time listening, turn-taking, interruption handling and natural voice output"],
  ["Brain", "Decides in one step what to say and which browser action to take, using the knowledge base, the conversation and the current page"],
  ["Hands", "Clicks, types, scrolls and navigates on the live site"],
  ["Eyes", "Streams the agent's browser into the visitor's session"],
  ["Data", "Knowledge bases, sessions, lead scores and analytics"],
];

export default async function ProductPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const common = await getTranslations("common");
  const nav = [...chapters.map((c) => ({ id: c.id, label: c.nav })), { id: "how-it-works", label: "How it works" }];

  return (
    <>
      <JsonLd data={breadcrumbLd(locale, [{ name: "Home", path: "/" }, { name: "Product", path: "/product" }])} />
      {locale !== "en" && <PartialTranslationNotice text={common("partial")} />}
      <EnOnly>
      <section aria-labelledby="product-title" className="bp-cover pb-16 pt-12 md:pt-20">
        <div className="container-page">
          <div className="mx-auto max-w-[880px] text-center">
            <Eyebrow>Product</Eyebrow>
            <h1 id="product-title" className="t-display mx-auto mt-5 max-w-[20ch]">
              {TITLE}
            </h1>
            <p className="t-lead mx-auto mt-6 max-w-[56ch]">Voice, a real browser, your approved knowledge and the follow-up, working as one.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <PrimaryCta size="lg" location="product-hero" />
              <LivePill location="product-hero" />
            </div>
          </div>
        </div>
        <div className="container-wide mt-14">
          <div className="md:px-6 xl:px-10">
            <CallDemo scene="saas" />
          </div>
        </div>
      </section>

      <ChapterNav items={nav} label="Product chapters" />

      {chapters.map((c, idx) => (
        <Section key={c.id} id={c.id} labelledBy={`${c.id}-title`} tone={idx % 2 === 1 ? "subtle" : "canvas"}>
          <SectionHeader
            id={`${c.id}-title`}
            align="split"
            eyebrow={c.eyebrow}
            title={c.title}
            lead={c.lead}
            action={c.link ? <GhostLink href={c.link.href}>{c.link.label}</GhostLink> : undefined}
          />
          <div className="grid gap-6 lg:grid-cols-12">
            <VisualCard className="lg:col-span-7" media={c.bento[0].media} mediaClassName="grid place-items-center min-h-[260px]" title={c.bento[0].title}>
              {c.bento[0].body}
            </VisualCard>
            <VisualCard className="lg:col-span-5" media={c.bento[1].media} mediaClassName="grid place-items-center min-h-[260px]" title={c.bento[1].title}>
              {c.bento[1].body}
            </VisualCard>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.features.map((f) => (
              <FeatureCard key={f.title} icon={f.icon} title={f.title}>
                {f.body}
              </FeatureCard>
            ))}
          </div>
        </Section>
      ))}

      <Section id="how-it-works" labelledBy="hood-title" tone="subtle">
        <SectionHeader
          id="hood-title"
          align="split"
          eyebrow="How it works"
          title="Hear, think, act, show, speak."
          lead="Five specialised layers work in one loop. The design target is under 1.5 seconds from the end of a visitor's sentence to Liyvio's reply."
        />
        <ArchitectureDiagram />
        <div className="card card-flush mt-6 overflow-x-auto" data-reveal>
          <table className="w-full min-w-[520px] border-collapse text-[15px]">
            <caption className="sr-only">Each layer of Liyvio and its job</caption>
            <thead>
              <tr className="text-start">
                {["Layer", "Job"].map((h) => (
                  <th key={h} scope="col" className="px-6 py-4 text-start text-sm font-medium text-fg-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {layers.map(([layer, job]) => (
                <tr key={layer} className="border-t border-line-subtle">
                  <th scope="row" className="px-6 py-4 text-start font-semibold text-fg">
                    {layer}
                  </th>
                  <td className="px-6 py-4 text-fg-2">{job}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-fg-3">The 1.5-second figure is a design target, not a measured guarantee.</p>
      </Section>

      </EnOnly>
      <FinalCtaSection />
    </>
  );
}

