"use client";

import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UrlField } from "@/components/ui/form";
import { useRouter } from "@/i18n/navigation";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Accepts "yourwebsite.com" or a full URL. Returns a normalised https URL or null. */
export function normaliseUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(url.hostname)) return null;
    return url.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

export function FinalCtaForm({ className }: { className?: string }) {
  const t = useTranslations("cta");
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const url = normaliseUrl(value);
    if (!url) {
      setError(true);
      return;
    }
    track("signup_url_submit");
    router.push(`/signup?url=${encodeURIComponent(url)}`);
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("text-start", className)}>
      <label htmlFor="cta-url" className="sr-only">
        {t("urlLabel")}
      </label>
      <UrlField
        invalid={error}
        inputProps={{
          id: "cta-url",
          name: "url",
          placeholder: t("urlPlaceholder"),
          value,
          onChange: (e) => {
            setValue(e.target.value);
            if (error) setError(false);
          },
          "aria-invalid": error || undefined,
          "aria-describedby": error ? "cta-url-error" : undefined,
        }}
        button={
          <Button type="submit" size="sm">
            {t("build")}
          </Button>
        }
      />
      {error && (
        <p id="cta-url-error" className="field-help field-error mt-2" role="alert">
          <AlertCircle size={14} strokeWidth={1.75} aria-hidden="true" />
          {t("urlInvalid")}
        </p>
      )}
    </form>
  );
}
