import { getTranslations } from "next-intl/server";
import { Wordmark } from "@/components/brand/wordmark";
import { Ph } from "@/components/ui/primitives";
import { footerColumns, site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { SocialIcon } from "./nav-icons";
import { LocaleSwitcher, ThemeToggle } from "./preferences";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  return (
    <footer className="border-t border-line-subtle bg-subtle" aria-label={t("label")}>
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="Liyvio home" className="inline-block rounded-md">
            <Wordmark size={24} />
          </Link>
          <p className="mt-4 font-brand text-xl font-medium text-fg-2">{t("tagline")}</p>
          <div className="mt-6 flex items-center gap-2">
            <LocaleSwitcher align="start" />
            <ThemeToggle />
          </div>
          <ul className="mt-6 flex gap-1">
            {site.social.map((s) => (
              <li key={s.network}>
                <a href={s.href} className="icon-btn border-transparent bg-transparent" aria-label={t("social", { network: s.network })}>
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8" aria-label={t("label")}>
          {footerColumns.map((col) => (
            <div key={col.key}>
              <h2 className="t-eyebrow">{t(`columns.${col.key}`)}</h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.key}>
                    <Link href={l.href} className="text-[15px] text-fg-2 transition-colors hover:text-fg">
                      {t(`links.${l.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-line-subtle">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-fg-3 md:flex-row md:items-center md:justify-between">
          <p>{t("copyright")}</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {site.statusPageUrl ? (
              <a href={site.statusPageUrl} className="hover:text-fg">{t("status")}</a>
            ) : (
              <span>
                {t("status")}: <Ph>[[status page]]</Ph>
              </span>
            )}
            <span>{t("care")}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
