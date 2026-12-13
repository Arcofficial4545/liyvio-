"use client";

import { useTranslations } from "next-intl";
import { LAUNCH_STAGE } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";

/** "Join the pilot" (pilot) or "Start free" (live) → /signup. */
export function PrimaryCta({ location, size, className, href = "/signup" }: { location: string; size?: "sm" | "md" | "lg"; className?: string; href?: string }) {
  const t = useTranslations("common");
  return (
    <ButtonLink href={href} size={size} className={className} trackEvent="cta_primary_click" trackProps={{ location }}>
      {LAUNCH_STAGE === "pilot" ? t("joinPilot") : t("startFree")}
    </ButtonLink>
  );
}
