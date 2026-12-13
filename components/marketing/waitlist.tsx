"use client";

import { useLocale, useTranslations } from "next-intl";
import { createContext, useCallback, useContext, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/form";
import { Dialog } from "@/components/ui/overlays";

type Ctx = { open: (source: string) => void };
const WaitlistContext = createContext<Ctx>({ open: () => {} });

export function useWaitlist() {
  return useContext(WaitlistContext);
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** "Live sessions open soon" modal, used while LIVE_SESSIONS_ENABLED is false (build prompt §2.3). */
export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [source, setSource] = useState("unknown");
  const open = useCallback((from: string) => {
    setSource(from);
    setOpen(true);
  }, []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <WaitlistContext.Provider value={value}>
      {children}
      <WaitlistDialog open={isOpen} onOpenChange={setOpen} source={source} />
    </WaitlistContext.Provider>
  );
}

function WaitlistDialog({ open, onOpenChange, source }: { open: boolean; onOpenChange: (v: boolean) => void; source: string }) {
  const t = useTranslations("waitlist");
  const tc = useTranslations("common");
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [invalid, setInvalid] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    setState("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source, locale }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v && state === "done") {
          setState("idle");
          setEmail("");
        }
      }}
      title={t("title")}
      description={t("body")}
      closeLabel={tc("close")}
    >
      {state === "done" ? (
        <p className="flex items-start gap-3 rounded-md bg-positive-wash p-4 text-[15px] leading-6 text-fg" role="status">
          <CheckCircle2 size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-positive" aria-hidden="true" />
          {t("success")}
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-4">
          <Field id="waitlist-email" label={t("email")} error={invalid ? t("invalid") : undefined}>
            <Input
              id="waitlist-email"
              type="email"
              autoComplete="email"
              placeholder={t("placeholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={invalid || undefined}
              aria-describedby={invalid ? "waitlist-email-error" : undefined}
              dir="ltr"
              required
            />
          </Field>
          {state === "error" && (
            <p className="text-sm text-negative" role="alert">
              {t("error")}
            </p>
          )}
          <Button type="submit" className="w-full justify-between" disabled={state === "sending"}>
            {state === "sending" ? t("sending") : t("submit")}
          </Button>
          <p className="text-center text-[13px] leading-5 text-fg-3">{t("ai")}</p>
        </form>
      )}
    </Dialog>
  );
}
