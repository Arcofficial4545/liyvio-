import {

  BookCheck,
  Eye,
  Hand,
  MessageSquareText,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { CodeBlock, CopyField } from "@/components/ui/code-block";
import { FeatureCard, SolutionCard, StatCard, StepCard, VisualCard } from "@/components/ui/cards";
import { ButtonLink, GhostLink } from "@/components/ui/button";
import { Badge, CheckMark, Chip, Ph } from "@/components/ui/primitives";
import { FaqAccordion } from "@/components/ui/overlays";
import { Section, SectionHeader } from "@/components/marketing/section";
import {
  BrowserLoadingVignette,
  CoachingVignette,
  CrawlVignette,
  CrmRowVignette,
  CrmSyncVignette,
  DocsVignette,
  DropOffVignette,
  LeadScoreVignette,
  LiveButtonVignette,
  ReviewVignette,
  TopQuestionsVignette,
  WaveCursorVignette,
} from "@/components/vignettes";
import { research, site } from "@/config/site";
import { images } from "@/lib/images";
import { ProblemStory } from "./problem-story";
import { StagesTabs } from "./stages-tabs";
import { ScriptShowcase } from "./script-showcase";
import { FinalCtaForm } from "./final-cta-form";
import { LivePill } from "@/components/ui/live-pill";

/* H2 · 01 / The problem: one late-night visit, what a website hands the buyer today vs Liyvio (problem-story.tsx). */
export function ProblemSection() {
  return (
    <Section labelledBy="problem-title" wide>
      <ProblemStory />
    </Section>
  );
}

/* H3 · 02 / How a session works */
export function HowItWorksSection() {
  const steps = [
    { title: "Click \u201cTalk live\u201d", body: "A visitor starts a session from your site, a link or an email. No download, no sign-up.", v: <LiveButtonVignette /> },
    { title: "Liyvio opens your product", body: "Your real website loads in a live browser, streamed straight into the call.", v: <BrowserLoadingVignette /> },
    { title: "Speak, interrupt, ask anything", body: "Liyvio answers out loud while it clicks, scrolls and fills in, in the visitor's language.", v: <WaveCursorVignette /> },
    { title: "You get the follow-up", body: "A score, summary and recording land in your dashboard and CRM.", v: <CrmRowVignette /> },
  ];
  return (
    <Section labelledBy="how-title" tone="subtle">
      <SectionHeader id="how-title" align="split" eyebrow="02 / How a session works" title="Ask out loud. Watch it happen." />
      <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <span aria-hidden="true" className="absolute inset-x-8 top-[46px] hidden border-t border-dashed border-line lg:block" />
        {steps.map((s, i) => (
          <li key={s.title} className="relative" style={{ ["--reveal-i" as string]: i }}>
            <StepCard step={String(i + 1).padStart(2, "0")} title={s.title} vignette={s.v}>
              {s.body}
            </StepCard>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* H4 · 03 / One conversation, every stage */
export function StagesSection() {
  return (
    <Section labelledBy="stages-title">
      <SectionHeader id="stages-title" eyebrow="03 / One conversation, every stage" title="Curious, comparing or just signed up. One conversation covers it." />
      <StagesTabs />
      <p className="mt-10 text-center text-[15px] text-fg-2" data-reveal>
        No flows to build. Liyvio reads intent and switches on its own.
      </p>
    </Section>
  );
}

/* H5 · 04 / Self-serve setup */
export function SetupSection() {
  return (
    <Section labelledBy="setup-title" tone="subtle">
      <SectionHeader
        id="setup-title"
        align="split"
        eyebrow="04 / Self-serve setup"
        title="Paste a link. Review. Go live."
        lead="No developers, no scripts, no onboarding call with us."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <VisualCard media={<CrawlVignette />} mediaClassName="grid place-items-center" eyebrow="Step 1" title="Crawl">
          Liyvio reads the public text on your site (headings, feature pages, navigation) as a first draft.
        </VisualCard>
        <VisualCard media={<ReviewVignette />} mediaClassName="grid place-items-center" eyebrow="Step 2" title="Review">
          Fix what&apos;s off, remove what&apos;s irrelevant, and add use cases, FAQs, tone and talking points.
        </VisualCard>
        <VisualCard media={<DocsVignette />} mediaClassName="grid place-items-center" eyebrow="Step 3" title="Upload docs">
          Add PDFs, FAQs, help articles and pricing sheets. Liyvio answers only from what you approve.
        </VisualCard>
        <div className="card grid gap-8 lg:col-span-3 lg:grid-cols-12 lg:items-center" data-reveal>
          <div className="lg:col-span-5">
            <p className="t-eyebrow">Step 4</p>
            <h3 className="t-h3 mt-2">Publish</h3>
            <p className="mt-3 text-[15px] leading-6 text-fg-2">Add one line to your site, or share a link.</p>
          </div>
          <div className="min-w-0 space-y-3 lg:col-span-7">
            <CodeBlock code={site.embedSnippet} wrap />
            <CopyField value="liyvio.com/s/northfield" />
          </div>
        </div>
      </div>
    </Section>
  );
}

/* H6 · 05 / Languages (dark band) */
export function LanguagesSection() {
  return (
    <section aria-labelledby="lang-title" className="bp-cover section-y px-[var(--gutter)]">
      <div className="surface-emphasis mx-auto max-w-[calc(var(--container-wide))] rounded-[28px] bg-emphasis px-6 py-16 text-on-emphasis md:px-14 md:py-24">
        <div className="mx-auto max-w-[760px] text-center" data-reveal>
          <p className="t-eyebrow">05 / Languages</p>
          <h2 id="lang-title" className="t-h2 mt-4">
            Speaks their language. Finishes the job in it.
          </h2>
          <p className="t-lead mx-auto mt-5">
            A caller can start in English and switch to Urdu mid-sentence. Liyvio hears the switch, answers in Urdu and keeps
            working on your English website: comparing plans, filling forms, starting the trial. Arabic is in beta.
          </p>
        </div>
        <ScriptShowcase />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <Chip>English</Chip>
          {/* i18n-review */}
          <Chip>
            <span lang="ur" dir="rtl" className="font-arabic">اردو</span>
          </Chip>
          <Chip>
            <span lang="ar" dir="rtl" className="font-arabic">العربية</span>
            <Badge tone="beta" className="ms-1">Beta</Badge>
          </Chip>
        </div>
        <ul className="mx-auto mt-14 grid max-w-[960px] gap-6 md:grid-cols-3">
          {["Hears the language as they speak", "Completes the task in any of them", "Your site never needs translating"].map((f) => (
            <li key={f} className="border-t border-line-emphasis pt-4 font-mono text-[13px] text-on-emphasis-2">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* H7 · 06 / Built for */
export function BuiltForSection() {
  return (
    <Section labelledBy="built-title">
      <SectionHeader id="built-title" eyebrow="06 / Built for" title="One guide. Any website." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <SolutionCard
          image={images.solutionSaas}
          domain="SaaS & software"
          title="Turn trial visitors into customers."
          problem="Prospects see their own use case on your real product, before they lose interest."
          outcome="Discovery tours, deep-dives and onboarding in one guide."
          href="/solutions/saas"
          linkLabel="See SaaS"
        />
        <SolutionCard
          image={images.solutionEcommerce}
          domain="Online stores"
          title="Guide every shopper to the right product."
          problem="Liyvio filters, compares and adds to cart while answering questions, like your best salesperson."
          outcome="Checkout always stays with the customer."
          href="/solutions/ecommerce"
          linkLabel="See online stores"
        />
        <SolutionCard
          image={images.solutionEducation}
          domain="Universities & LMS"
          title="Help every student find their way."
          problem="Enrolment, fee vouchers, course pages: Liyvio walks students through the portal step by step, in Urdu or English."
          outcome="Fewer helpdesk queues at semester start."
          href="/solutions/education"
          linkLabel="See universities"
        />
      </div>
    </Section>
  );
}

/* H8 · 07 / Leads & insights */
export function InsightsSection() {
  return (
    <Section labelledBy="insights-title" tone="subtle">
      <SectionHeader id="insights-title" align="split" eyebrow="07 / Leads & insights" title="Every conversation leaves you smarter." />
      <div className="grid gap-6 lg:grid-cols-12">
        <VisualCard className="lg:col-span-7" media={<LeadScoreVignette />} mediaClassName="grid place-items-center" eyebrow="Lead scoring" title="Know who's ready.">
          Every session is scored from what the visitor asked and explored, with a short summary.
        </VisualCard>
        <VisualCard className="lg:col-span-5" media={<CrmSyncVignette />} mediaClassName="grid place-items-center" eyebrow="CRM sync" title="Already in your CRM.">
          Contacts, summaries and scores sync to HubSpot or Salesforce.
        </VisualCard>
        <VisualCard className="lg:col-span-5" media={<CoachingVignette />} mediaClassName="grid place-items-center" eyebrow="AI coaching" title="See where people get stuck.">
          Liyvio suggests fixes to your knowledge base from real questions.
        </VisualCard>
        <VisualCard className="lg:col-span-4" media={<TopQuestionsVignette />} mediaClassName="grid place-items-center" eyebrow="Top questions" title="What visitors ask most.">
          Ranked, so you know what to explain better.
        </VisualCard>
        <VisualCard className="lg:col-span-3" media={<DropOffVignette />} mediaClassName="grid place-items-center" eyebrow="Drop-off" title="Where sessions end.">
          Spot the step that loses people.
        </VisualCard>
      </div>
      <p className="mt-6 text-xs text-fg-3">Sample data shown.</p>
    </Section>
  );
}

/* H9 · 08 / Why Liyvio */
type Cell = true | false | string;
const compareCols = ["Liyvio", "Recorded demo tools", "Website chatbots", "Booked sales calls"];
const compareRows: { label: string; cells: [Cell, Cell, Cell, Cell] }[] = [
  { label: "Talks back out loud", cells: [true, false, "Text only", true] },
  { label: "Uses your real, live product", cells: [true, false, false, true] },
  { label: "Available instantly, 24/7", cells: [true, true, true, false] },
  { label: "Self-serve setup", cells: [true, true, true, false] },
  { label: "Works on any website (SaaS, store, portal)", cells: [true, "Partly", "Partly", true] },
  { label: "Urdu & Arabic", cells: ["Yes (Arabic beta)", false, "Partly", "Partly"] },
  { label: "Scores leads and syncs your CRM", cells: [true, "Partly", "Partly", "Manual"] },
];

function CellView({ value }: { value: Cell }) {
  if (value === true) return <CheckMark ok label="Yes" />;
  if (value === false) return <CheckMark ok={false} label="No" />;
  return <span className="text-sm text-fg-2">{value}</span>;
}

export function WhySection() {
  return (
    <Section labelledBy="why-title">
      <SectionHeader id="why-title" eyebrow="08 / Why Liyvio" title="Not a chatbot. Not a recording." />
      {/* Desktop table */}
      <div className="card card-flush hidden overflow-hidden md:block" data-reveal>
        <table className="w-full border-collapse text-[15px]">
          <caption className="sr-only">How Liyvio compares with other ways to show a product</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[34%] p-5 text-start font-medium text-fg-3">
                <span className="sr-only">Capability</span>
              </th>
              {compareCols.map((c, i) => (
                <th key={c} scope="col" className={i === 0 ? "bg-action-subtle p-5 text-center font-semibold text-on-action-subtle" : "p-5 text-center font-medium text-fg-2"}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compareRows.map((row) => (
              <tr key={row.label} className="border-t border-line-subtle">
                <th scope="row" className="p-5 text-start font-normal text-fg">
                  {row.label}
                </th>
                {row.cells.map((cell, i) => (
                  <td key={i} className={i === 0 ? "bg-action-subtle p-5 text-center" : "p-5 text-center"}>
                    <span className="inline-flex justify-center">
                      <CellView value={cell} />
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile cards */}
      <ul className="space-y-4 md:hidden">
        {compareRows.map((row) => (
          <li key={row.label} className="card">
            <p className="t-card-title">{row.label}</p>
            <dl className="mt-4 space-y-2">
              {compareCols.map((c, i) => (
                <div key={c} className={i === 0 ? "-mx-2 flex items-center justify-between rounded-md bg-action-subtle px-2 py-1.5" : "flex items-center justify-between py-1"}>
                  <dt className={i === 0 ? "text-sm font-semibold text-on-action-subtle" : "text-sm text-fg-2"}>{c}</dt>
                  <dd>
                    <CellView value={row.cells[i]} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* H10 · 09 / Safe by design */
export const guardrails = [
  { icon: Eye, title: "Reads only public pages", body: "The crawler reads text already visible on your site. Nothing behind a login." },
  { icon: BookCheck, title: "Answers from your approved knowledge", body: "Replies come from the knowledge base you reviewed, not from guesswork." },
  { icon: Hand, title: "Only the actions you allow", body: "You choose what Liyvio may click. It never enters payment details or passwords." },
  { icon: MessageSquareText, title: "Always says it's an AI", body: "Every session opens with Liyvio introducing itself as an AI guide." },
  { icon: UserRound, title: "Hands off to a human", body: "If someone asks for a person, Liyvio passes the conversation to your team." },
  { icon: ShieldCheck, title: "Consent and control", body: "Recording happens only with consent. Data is encrypted, and you can delete any session." },
];

export function SafetySection() {
  return (
    <Section labelledBy="safe-title" tone="subtle">
      <SectionHeader
        id="safe-title"
        align="split"
        eyebrow="09 / Safe by design"
        title="Guardrails, not guesswork."
        action={<GhostLink href="/security">Read how we handle data</GhostLink>}
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {guardrails.map((g, i) => (
          <div key={g.title} style={{ ["--reveal-i" as string]: i % 3 }}>
            <FeatureCard icon={<g.icon size={18} strokeWidth={1.75} />} title={g.title}>
              {g.body}
            </FeatureCard>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* H11 · 10 / Research */
export function ResearchSection() {
  return (
    <Section labelledBy="research-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6" data-reveal>
          <p className="t-eyebrow">10 / Research</p>
          <h2 id="research-title" className="t-h2 mt-4">
            Measured against video demos.
          </h2>
          <p className="t-lead mt-5">
            We&apos;re running a controlled study that compares live Liyvio sessions with static video demos across SaaS, e-commerce and
            university platforms. It measures comprehension, task completion and satisfaction with {research.participants} participants, and
            the results go to an IEEE-indexed conference.
          </p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="card" data-reveal>
            <div className="flex items-center justify-between">
              <p className="t-card-title">Study card</p>
              {research.results.length > 0 ? (
                <Badge tone="positive">
                  <Ph>[[Results published]]</Ph>
                </Badge>
              ) : (
                <Chip live>In progress</Chip>
              )}
            </div>
            <dl className="mt-6 divide-y divide-line-subtle border-y border-line-subtle">
              {[
                ["Domains", String(research.domains)],
                ["Participants", research.participants],
                ["Measures", "comprehension, task completion, satisfaction"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 py-3 text-[15px]">
                  <dt className="text-fg-3">{k}</dt>
                  <dd className="text-end text-fg">{v}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/research" variant="secondary" className="mt-6">
              See the study plan
            </ButtonLink>
          </div>
        </div>
      </div>
      {research.results.length > 0 && (
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {research.results.slice(0, 3).map((r) => (
            <StatCard key={r.label} {...r} />
          ))}
        </div>
      )}
      {research.results.length > 0 && research.citation && <p className="mt-4 text-xs text-fg-3">{research.citation}</p>}
    </Section>
  );
}

/* H12 · FAQ */
export function FaqSection() {
  const t = useTranslations("faq");
  const items = t.raw("items") as { id: string; q: string; a: string }[];
  return (
    <Section labelledBy="faq-title">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="t-eyebrow">{t("eyebrow")}</p>
          <h2 id="faq-title" className="t-h2 mt-4">
            {t("title")}
          </h2>
        </div>
        <FaqAccordion className="lg:col-span-8" items={items.map((i) => ({ id: i.id, q: i.q, a: <Ph>{i.a}</Ph> }))} />
      </div>
    </Section>
  );
}

/* H13 · Final CTA */
export function FinalCtaSection() {
  const t = useTranslations("cta");
  return (
    <section aria-labelledby="cta-title" className="bp-cover section-y px-[var(--gutter)]">
      <div className="surface-emphasis mx-auto max-w-[var(--container-wide)] rounded-[28px] bg-emphasis px-6 py-16 text-center text-on-emphasis md:px-14 md:py-24">
        <h2 id="cta-title" className="t-h2 mx-auto max-w-[18ch]">
          {t("title")}
        </h2>
        <p className="t-lead mx-auto mt-5">
          {t("lead")} <Ph>{t("leadPilot")}</Ph>
        </p>
        <FinalCtaForm className="mx-auto mt-10 max-w-[560px]" />
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <LivePill location="final-cta" />
          <GhostLink href="/contact" className="text-on-emphasis">
            {t("orTalk")}
          </GhostLink>
        </div>
      </div>
    </section>
  );
}

