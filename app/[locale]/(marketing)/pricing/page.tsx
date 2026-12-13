import type { Metadata } from "next";
import { Clock, GraduationCap } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FinalCtaSection } from "@/components/home/sections";
import { EnOnly } from "@/components/marketing/en-only";
import { JsonLd } from "@/components/marketing/json-ld";
import { PartialTranslationNotice, Section, SectionHeader } from "@/components/marketing/section";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { ButtonLink } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/overlays";
import { CheckMark, Chip, Ph } from "@/components/ui/primitives";
import { LAUNCH_STAGE, pricing } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
const TITLE = "Pay for live minutes, not seats.";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({
    locale,
    path: "/pricing",
    title: "Pricing",
    description: "Liyvio pricing: pay for live minutes, not seats. Every plan includes English and Urdu, the knowledge editor and lead scoring.",
    ogTitle: TITLE,
  });
}

type Cell = boolean | string;
const planNames = ["Pilot", "Starter", "Growth", "Enterprise"];
const compare: { group: string; rows: [string, Cell, Cell, Cell, Cell][] }[] = [
  {
    group: "Usage",
    rows: [
      ["Live minutes per month", "[[30]]", "[[250]]", "[[1,200]]", "Volume"],
      ["Agents", "1", "1", "3", "Custom"],
      ["Overage per extra minute", false, "[[$0.18]]", "[[$0.18]]", "Custom"],
    ],
  },
  {
    group: "Sessions",
    rows: [
      ["English and Urdu", true, true, true, true],
      ["Arabic (beta)", false, false, true, true],
      ["Recordings with consent", true, true, true, true],
      ["Remove the Liyvio badge", false, true, true, true],
    ],
  },
  {
    group: "Knowledge & setup",
    rows: [
      ["Crawl and knowledge editor", true, true, true, true],
      ["Document uploads", true, true, true, true],
      ["Action allow-list", true, true, true, true],
    ],
  },
  {
    group: "Leads & insights",
    rows: [
      ["Lead scoring", true, true, true, true],
      ["Email summaries", false, true, true, true],
      ["HubSpot & Salesforce sync", false, false, true, true],
      ["AI coaching", false, false, true, true],
    ],
  },
  {
    group: "Security & support",
    rows: [
      ["SSO", false, false, false, true],
      ["Data-residency options", false, false, false, true],
      ["SLA", false, false, false, true],
      ["Support", "Community", "Email", "Priority", "Onboarding help"],
      ["Invoicing in PKR", false, false, false, true],
    ],
  },
];

const faq = [
  { id: "minute", q: "What counts as a live minute?", a: "A minute in which a visitor is connected to a live session. Setup, crawling and dashboards are free." },
  { id: "overage", q: "What happens if we go over?", a: `Extra minutes cost [[$${pricing.overagePerMinuteUsd}]] each, and we notify you when you reach 80% of your plan.` },
  { id: "change", q: "Can we change plans later?", a: "Yes. Upgrade or downgrade at any time; changes apply from your next billing cycle." },
  { id: "seats", q: "Do you charge per seat?", a: "No. Invite your whole team. You pay for live minutes only." },
  { id: "pkr", q: "Can we pay in PKR?", a: "Institutions and Enterprise plans can be invoiced in PKR. PKR prices on this page are approximate." },
  { id: "discount", q: "Is there a discount for education and non-profits?", a: `Yes: ${pricing.educationDiscount} for accredited institutions and registered non-profits.` },
];

function CellView({ value }: { value: Cell }) {
  if (value === true) return <CheckMark ok label="Included" />;
  if (value === false) return <span className="text-fg-3" aria-label="Not included">—</span>;
  return (
    <span className="text-sm text-fg-2">
      <Ph>{value}</Ph>
    </span>
  );
}

export default async function PricingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const common = await getTranslations("common");

  return (
    <>
      <JsonLd data={[breadcrumbLd(locale, [{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]), faqLd(faq)]} />
      {locale !== "en" && <PartialTranslationNotice text={common("partial")} />}
      <EnOnly>
        <section aria-labelledby="pricing-title" className="pb-10 pt-12 md:pt-20">
          <div className="container-page">
            <div className="mx-auto max-w-[760px] text-center">
              <p className="t-eyebrow">Pricing</p>
              <h1 id="pricing-title" className="t-display mx-auto mt-5 max-w-[16ch]">
                {TITLE}
              </h1>
              <p className="t-lead mx-auto mt-6">Every plan includes English and Urdu, the knowledge editor and lead scoring.</p>
              {LAUNCH_STAGE === "pilot" && (
                <p className="mx-auto mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-brand bg-action-subtle px-4 py-2.5 text-sm text-on-action-subtle">
                  <Chip live className="h-6 border-transparent bg-surface">Pilot</Chip>
                  Free for pilot partners.
                  <Link href="/signup?plan=pilot" className="font-medium underline underline-offset-4">
                    <Ph>[[Apply]]</Ph>
                  </Link>
                </p>
              )}
            </div>
          </div>
        </section>

        <section aria-label="Plans" className="pb-16">
          <div className="container-wide">
            <PricingPlans />
          </div>
        </section>

        <Section labelledBy="minute-title" tone="subtle">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card h-full" data-reveal>
              <span className="icon-tile" aria-hidden="true">
                <Clock size={18} strokeWidth={1.75} />
              </span>
              <h2 id="minute-title" className="t-h3 mt-5">
                What&apos;s a live minute?
              </h2>
              <p className="mt-3 text-[15px] leading-6 text-fg-2">
                A minute in which a visitor is connected to a live session. Setup, crawling, the knowledge editor and dashboards are free.
              </p>
              <p className="mt-5 border-t border-line-subtle pt-4 text-sm text-fg-2">
                Overage: <Ph>{`[[$${pricing.overagePerMinuteUsd}]]`}</Ph> per extra minute. We notify you at 80% of your plan.
              </p>
            </div>
            <div className="card h-full" data-reveal>
              <span className="icon-tile" aria-hidden="true">
                <GraduationCap size={18} strokeWidth={1.75} />
              </span>
              <h2 className="t-h3 mt-5">Education and non-profits</h2>
              <p className="mt-3 text-[15px] leading-6 text-fg-2">
                <Ph>{pricing.educationDiscount}</Ph> for accredited universities, schools and registered non-profits, with invoicing in PKR.
              </p>
              <ButtonLink href="/contact?topic=education" variant="secondary" className="mt-6 self-start">
                Ask about discounts
              </ButtonLink>
            </div>
          </div>
        </Section>

        <Section labelledBy="compare-title">
          <SectionHeader id="compare-title" eyebrow="Compare plans" title="Everything in each plan." />
          <div className="card card-flush overflow-x-auto md:overflow-visible" data-reveal>
            <table className="w-full min-w-[720px] border-collapse text-[15px]">
              <caption className="sr-only">Feature comparison across plans</caption>
              <thead>
                <tr>
                  <th scope="col" className="sticky top-[72px] z-10 w-[34%] rounded-ss-[20px] bg-surface px-6 py-4 text-start text-sm font-medium text-fg-3">
                    Feature
                  </th>
                  {planNames.map((p, i) => (
                    <th
                      key={p}
                      scope="col"
                      className={`sticky top-[72px] z-10 px-4 py-4 text-center font-semibold ${i === 2 ? "bg-action-subtle text-on-action-subtle" : "bg-surface text-fg"} ${i === 3 ? "rounded-se-[20px]" : ""}`}
                    >
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              {compare.map((g) => (
                <tbody key={g.group}>
                  <tr>
                    <th scope="colgroup" colSpan={5} className="border-t border-line-subtle bg-subtle px-6 py-2.5 text-start t-eyebrow">
                      {g.group}
                    </th>
                  </tr>
                  {g.rows.map(([label, ...cells]) => (
                    <tr key={label} className="border-t border-line-subtle">
                      <th scope="row" className="px-6 py-3.5 text-start font-normal text-fg">
                        {label}
                      </th>
                      {cells.map((c, i) => (
                        <td key={i} className={`px-4 py-3.5 text-center ${i === 2 ? "bg-action-subtle/60" : ""}`}>
                          <span className="inline-flex justify-center">
                            <CellView value={c} />
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="mt-4 text-xs text-fg-3">All prices and limits are placeholders until the team validates cost per minute.</p>
        </Section>

        <Section labelledBy="pfaq-title" tone="subtle">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="t-eyebrow">FAQ</p>
              <h2 id="pfaq-title" className="t-h2 mt-4">
                Pricing questions.
              </h2>
            </div>
            <FaqAccordion className="lg:col-span-8" items={faq.map((f) => ({ id: f.id, q: f.q, a: <Ph>{f.a}</Ph> }))} />
          </div>
        </Section>
      </EnOnly>
      <FinalCtaSection />
    </>
  );
}
