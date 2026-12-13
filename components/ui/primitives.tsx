import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Chip: small pill label. Pass `dot` for a leading 6px dot (live dot when `live`). */
export function Chip({
  children,
  dot,
  live,
  className,
  ...props
}: { children: ReactNode; dot?: boolean; live?: boolean; className?: string } & Omit<ComponentProps<"span">, "children" | "className">) {
  return (
    <span className={cn("chip", className)} {...props}>
      {live ? <span className="live-dot live-dot-sm" aria-hidden="true" /> : dot ? <span className="chip-dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export type BadgeTone = "neutral" | "beta" | "new" | "positive" | "negative" | "warning" | "info";

export function Badge({ children, tone = "neutral", className }: { children: ReactNode; tone?: BadgeTone; className?: string }) {
  return <span className={cn("badge", tone !== "neutral" && `badge-${tone}`, className)}>{children}</span>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("t-eyebrow", className)}>{children}</p>;
}

/** Renders text, marking [[placeholders]] so they stay obvious until the team fills them. */
export function Ph({ children }: { children: string }) {
  const parts = children.split(/(\[\[.*?\]\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        /^\[\[.*\]\]$/.test(part) ? (
          <span key={i} className="ph" title="Placeholder: replace with real data">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/** Urdu text: Nastaliq at display sizes (≥16px), Noto Sans Arabic in dense UI. */
export function Urdu({ children, display, className }: { children: ReactNode; display?: boolean; className?: string }) {
  // i18n-review: every Urdu string passed here needs a native-speaker review before launch.
  return (
    <span lang="ur" dir="rtl" className={cn(display ? "font-urdu" : "font-arabic", className)}>
      {children}
    </span>
  );
}

export function Arabic({ children, className }: { children: ReactNode; className?: string }) {
  // i18n-review: every Arabic string passed here needs a native-speaker review before launch.
  return (
    <span lang="ar" dir="rtl" className={cn("font-arabic", className)}>
      {children}
    </span>
  );
}

export function VisuallyHidden({ children, ...props }: { children: ReactNode } & ComponentProps<"span">) {
  return (
    <span className="sr-only" {...props}>
      {children}
    </span>
  );
}

/** Teal check / red cross used in comparison rows: icon plus text, never colour alone. */
export function CheckMark({ ok, label, className }: { ok: boolean; label?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center", ok ? "text-positive" : "text-negative", className)}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {ok ? <path d="M20 6 9 17l-5-5" /> : <path d="M18 6 6 18M6 6l12 12" />}
      </svg>
      <span className="sr-only">{label ?? (ok ? "Yes" : "No")}</span>
    </span>
  );
}
