import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/hero";
import { ProofStrip } from "@/components/home/proof-strip";
import {
  BuiltForSection,
  FaqSection,
  FinalCtaSection,
  HowItWorksSection,
  InsightsSection,
  LanguagesSection,
  ProblemSection,
  ResearchSection,
  SafetySection,
  SetupSection,
  StagesSection,
  WhySection,
} from "@/components/home/sections";
import { EnOnly } from "@/components/marketing/en-only";
import { JsonLd } from "@/components/marketing/json-ld";
import { PartialTranslationNotice } from "@/components/marketing/section";
import { faqLd, organizationLd, pageMetadata, softwareLd, websiteLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const hero = await getTranslations({ locale, namespace: "hero" });
  return {
    ...pageMetadata({
      locale,
      path: "/",
      title: t("homeTitle"),
      description: t("homeDescription"),
      ogTitle: `${hero("titleProblem")} ${hero("titleSolution")}`,
    }),
    title: { absolute: t("homeTitle") },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const faq = await getTranslations("faq");
  const common = await getTranslations("common");

  return (
    <>
      <JsonLd data={[organizationLd, websiteLd, softwareLd, faqLd(faq.raw("items") as { q: string; a: string }[])]} />
      {locale !== "en" && <PartialTranslationNotice text={common("partial")} />}
      <Hero />
      <EnOnly>
        <ProofStrip />
        <ProblemSection />
        <HowItWorksSection />
        <StagesSection />
        <SetupSection />
        <LanguagesSection />
        <BuiltForSection />
        <InsightsSection />
        <WhySection />
        <SafetySection />
        <ResearchSection />
      </EnOnly>
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
