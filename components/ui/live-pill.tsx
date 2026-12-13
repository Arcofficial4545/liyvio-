"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { LIVE_SESSIONS_ENABLED } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { track } from "@/lib/analytics";
import { useReportLivePill } from "@/lib/live-pill-visibility";
import { cn } from "@/lib/utils";
import { useWaitlist } from "@/components/marketing/waitlist";

type Props = {
  /** `compact` is the nav version: 36px, "Talk live", no LIVE tag. */
  variant?: "default" | "compact";
  /** Where the pill sits, for analytics. */
  location: string;
  label?: string;
  className?: string;
  tabIndex?: number;
  "aria-hidden"?: boolean;
};

export function LiveOrb({ active, className }: { active?: boolean; className?: string }) {
  return (
    <span className={cn("live-orb", className)} data-active={active ? "true" : undefined} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

/** Signature #2: the only full pill button. Opens the waitlist while live sessions are closed. */
export function LivePill({ variant = "default", location, label, className, ...rest }: Props) {
  const t = useTranslations("common");
  const waitlist = useWaitlist();
  const ref = useRef<HTMLElement>(null);
  const compact = variant === "compact";
  useReportLivePill(ref, !compact);

  const content = (
    <>
      <LiveOrb />
      <span>{label ?? (compact ? t("talkLive") : t("talkToLiyvio"))}</span>
      {!compact && (
        <span className="live-tag">
          <span className="live-dot live-dot-sm" aria-hidden="true" />
          {t("live")}
        </span>
      )}
    </>
  );
  const cls = cn("live-pill", compact && "live-pill--compact", className);

  if (LIVE_SESSIONS_ENABLED) {
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href="/live"
        className={cls}
        onClick={() => track("cta_live_click", { location })}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      className={cls}
      aria-haspopup="dialog"
      onClick={() => {
        track("cta_live_click", { location });
        waitlist.open(location);
      }}
      {...rest}
    >
      {content}
    </button>
  );
}
