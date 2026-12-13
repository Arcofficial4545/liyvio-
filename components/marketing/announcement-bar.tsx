"use client";

import { ArrowRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/primitives";

/** 40px dismissible bar on the dark emphasis surface. Hidden pre-paint via <html data-announcement>. */
export function AnnouncementBar() {
  const t = useTranslations("announcement");
  const tc = useTranslations("common");
  const dismiss = () => {
    try {
      localStorage.setItem("liyvio-announcement", "dismissed");
    } catch {}
    document.documentElement.dataset.announcement = "dismissed";
  };
  return (
    <div className="announcement surface-emphasis bg-emphasis text-on-emphasis">
      <div className="container-page relative flex min-h-10 items-center justify-center gap-3 py-2 pe-10 text-sm">
        <Badge tone="new">{tc("new")}</Badge>
        <p className="min-w-0 truncate">
          <span className="hidden sm:inline">{t("text")} </span>
          <Link href="/signup?plan=pilot" className="inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline">
            <span className="sm:hidden">{t("text")} </span>
            {t("link")}
            <ArrowRight size={14} strokeWidth={1.75} className="rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label={t("dismiss")}
          className="absolute end-2 grid size-8 place-items-center rounded-full text-on-emphasis-2 hover:text-on-emphasis focus-visible:outline-2 focus-visible:outline-focus"
        >
          <X size={16} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
