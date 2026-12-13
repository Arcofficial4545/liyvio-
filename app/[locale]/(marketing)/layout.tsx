import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/marketing/announcement-bar";
import { CookieBanner } from "@/components/marketing/cookie-banner";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteNav } from "@/components/marketing/site-nav";

export default async function MarketingLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");
  return (
    <>
      <a href="#main" className="skip-link btn btn-secondary btn-sm">
        {t("skip")}
      </a>
      <AnnouncementBar />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none">
        {children}
      </main>
      <SiteFooter />
      <CookieBanner />
    </>
  );
}
