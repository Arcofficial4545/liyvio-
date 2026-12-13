import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CircleAlert, Info } from "lucide-react";
import { CallDemo } from "@/components/demo/call-demo";
import { scenes } from "@/components/demo/call";
import { languageNames } from "@/components/demo/call/types";
import { FinalCtaSection } from "@/components/home/sections";
import { EnOnly } from "@/components/marketing/en-only";
import { JsonLd } from "@/components/marketing/json-ld";
import { PrimaryCta } from "@/components/marketing/primary-cta";
import { PartialTranslationNotice, Section, SectionHeader } from "@/components/marketing/section";
import { domains, solutions, type Domain } from "@/components/solutions/data";
import { VisualCard } from "@/components/ui/cards";
import { LivePill } from "@/components/ui/live-pill";
import { FaqAccordion } from "@/components/ui/overlays";
import { Badge, Chip, Ph } from "@/components/ui/primitives";
import { routing } from "@/i18n/routing";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ locale: string; domain: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => domains.map((domain) => ({ locale, domain })));
}

function get(domain: string) {
  return (domains as string[]).includes(domain) ? solutions[domain as Domain] : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, domain } = await params;
  const s = get(domain);
  if (!s) return {};
  return pageMetadata({ locale, path: `/solutions/${domain}`, title: s.metaTitle, description: s.description, ogTitle: s.title });
}

export default async function SolutionPage({ params }: Props) {
  const { locale, domain } = await params;
  const s = get(domain);
  if (!s) notFound();
  setRequestLocale(locale);
  const common = await getTranslations("common");
  const second = scenes[s.scene].second;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(locale, [
            { name: "Home", path: "/" },
            { name: s.chip, path: `/solutions/${domain}` },
          ]),
          faqLd(s.faq),
        ]}
      />
      {locale !== "en" && <PartialTranslationNotice text={common("partial")} />}
      <EnOnly>
        <section aria-labelledby="solution-title" className="bp-cover pb-16 pt-12 md:pt-20">
          <div className="container-page">
            <div className="mx-auto max-w-[880px] text-center">
              <Chip className="mx-auto">{s.chip}</Chip>
              <h1 id="solution-title" className="t-display mx-auto mt-6 max-w-[20ch]">
                {s.title}
              </h1>
              <p className="t-lead mx-auto mt-6 max-w-[58ch]">{s.lead}</p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <PrimaryCta size="lg" location={`solution-${domain}`} />
                <LivePill location={`solution-${domain}`} />
              </div>
            </div>
          </div>
          <div className="container-wide mt-14">
            <div className="md:px-6 xl:px-10">
              <CallDemo scene={s.scene} />
            </div>
          </div>
        </section>

        <Section labelledBy="pains-title" tone="subtle">
          <SectionHeader id="pains-title" eyebrow="The problem" title="What goes wrong today" />
          <div className="grid gap-6 md:grid-cols-3">
            {s.pains.map((p) => (
              <div key={p.title} className="card h-full" data-reveal>
                <span className="icon-tile bg-negative-wash text-negative" aria-hidden="true">
                  <CircleAlert size={18} strokeWidth={1.75} />
                </span>
                <h3 className="t-card-title mt-5">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-fg-2">{p.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section labelledBy="jobs-title">
          <SectionHeader id="jobs-title" align="split" eyebrow="What Liyvio does" title="What Liyvio does here" lead={s.note} />
          <div className="grid gap-6 md:grid-cols-2">
            {s.jobs.map((j) => (
              <VisualCard key={j.title} media={j.media} mediaClassName="grid place-items-center min-h-[240px]" title={j.title}>
                {j.body}
              </VisualCard>
            ))}
          </div>
        </Section>

        <Section labelledBy="convo-title" tone="subtle">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4" data-reveal>
              <p className="t-eyebrow">A real conversation</p>
              <h2 id="convo-title" className="t-h2 mt-4">
                One session, start to finish.
              </h2>
              <p className="t-lead mt-5">
                The call the demo above plays. It starts in English; halfway through, {s.conversation.visitor} switches to{" "}
                {languageNames[second].english} and Liyvio switches with them, still working on the English website. Translations are
                shown under each line.
              </p>
            </div>
            <figure className="card lg:col-span-8" data-reveal>
              <figcaption className="flex items-center justify-between border-b border-line-subtle pb-4">
                <span className="t-card-title">Transcript</span>
                <span className="flex items-center gap-2">
                  <Chip>English</Chip>
                  <Chip>
                    <span lang={second} dir="rtl" className="font-arabic">
                      {languageNames[second].native}
                    </span>
                  </Chip>
                  {second === "ar" && <Badge tone="beta">Beta</Badge>}
                </span>
              </figcaption>
              <ol className="mt-5 space-y-5">
                {s.conversation.lines.map((l, idx) => (
                  <li key={idx} className={cn("flex gap-4", l.who === "liyvio" && "rounded-xl bg-subtle p-3 -mx-3")}>
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-semibold",
                        l.who === "visitor" ? "bg-sunken text-fg-2" : "bg-action text-on-action",
                      )}
                      aria-hidden="true"
                    >
                      {l.who === "visitor" ? s.conversation.visitor[0] : "L"}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-medium text-fg-3">{l.who === "visitor" ? s.conversation.visitor : "Liyvio"}</p>
                      {/* i18n-review */}
                      <p
                        lang={l.lang}
                        dir={l.lang === "en" ? "ltr" : "rtl"}
                        className={cn("mt-1 text-fg", l.lang === "ur" ? "font-urdu text-[18px] leading-[2]" : l.lang === "ar" ? "font-arabic text-[17px] leading-8" : "text-[16px] leading-7")}
                      >
                        {l.text}
                      </p>
                      {l.en && <p className="mt-1 text-[13px] leading-5 text-fg-3">{l.en}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </figure>
          </div>
        </Section>

        <Section labelledBy="kpi-title">
          <SectionHeader
            id="kpi-title"
            align="split"
            eyebrow="What to measure"
            title="The numbers that show it's working."
            lead="Track these from your first pilot week. We publish results only when pilots produce them."
          />
          <div className={cn("grid gap-6 sm:grid-cols-2", s.kpis.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
            {s.kpis.map((k) => (
              <div key={k.title} className="card h-full" data-reveal>
                <p className="t-card-title">{k.title}</p>
                <p className="mt-2 text-[15px] leading-6 text-fg-2">{k.body}</p>
                <p className="mt-auto flex items-center gap-1.5 pt-5 text-xs text-fg-3">
                  <Info size={12} strokeWidth={1.75} aria-hidden="true" /> Measured in your dashboard
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section labelledBy="steps-title" tone="subtle">
          <SectionHeader id="steps-title" eyebrow="Setup" title="Live in three steps." />
          <ol className="relative grid gap-6 md:grid-cols-3">
            <span aria-hidden="true" className="absolute inset-x-10 top-[46px] hidden border-t border-dashed border-line md:block" />
            {s.setup.map((step, idx) => (
              <li key={step.title} className="card relative h-full" data-reveal>
                <p className="t-mono text-[13px] font-medium tracking-[0.08em] text-accent">{String(idx + 1).padStart(2, "0")}</p>
                <h3 className="t-card-title mt-3">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-fg-2">{step.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section labelledBy="sfaq-title">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="t-eyebrow">FAQ</p>
              <h2 id="sfaq-title" className="t-h2 mt-4">
                Questions from teams like yours.
              </h2>
            </div>
            <FaqAccordion className="lg:col-span-8" items={s.faq.map((f) => ({ id: f.id, q: f.q, a: <Ph>{f.a}</Ph> }))} />
          </div>
        </Section>
      </EnOnly>
      <FinalCtaSection />
    </>
  );
}
