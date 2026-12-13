"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { getConsent, loadAnalytics, setConsent, subscribeConsent } from "@/lib/analytics";

/** Loads analytics on return visits once consent exists. Renders nothing. */
export function ConsentBoot() {
  useEffect(() => {
    loadAnalytics();
  }, []);
  return null;
}

/** Bottom-start card; "Reject non-essential" and "Accept" carry equal visual weight. */
export function CookieBanner() {
  const t = useTranslations("consent");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sync = () => setVisible(getConsent() === null);
    sync();
    return subscribeConsent(sync);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t("title")}
      className="fixed bottom-4 start-4 z-[var(--z-toast)] w-[min(400px,calc(100vw-32px))] rounded-[var(--radius-xl)] border border-line-subtle bg-raised p-5 elev-lg"
      style={{ animation: "toast-in var(--dur-slow) var(--ease-out)" }}
    >
      <p className="text-sm font-semibold text-fg">{t("title")}</p>
      <p className="mt-1.5 text-sm leading-[21px] text-fg-2">
        {t("text")}{" "}
        <Link href="/legal/cookies" className="text-link underline underline-offset-4">
          {t("policy")}
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" className="btn btn-secondary btn-sm px-3" onClick={() => setConsent("denied")}>
          {t("reject")}
        </button>
        <button type="button" className="btn btn-secondary btn-sm px-3" onClick={() => setConsent("granted")}>
          {t("accept")}
        </button>
      </div>
    </div>
  );
}
