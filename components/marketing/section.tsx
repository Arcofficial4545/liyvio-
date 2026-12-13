import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/primitives";

/** A page section with the standard vertical rhythm and an optional blueprint hairline on top. */
export function Section({
  id,
  children,
  className,
  wide,
  hairline = true,
  labelledBy,
  tone = "canvas",
  ...rest
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  wide?: boolean;
  hairline?: boolean;
  labelledBy?: string;
  /** Page rhythm: alternate canvas and subtle panels. */
  tone?: "canvas" | "subtle";
} & { "aria-label"?: string }) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative section-y scroll-mt-[132px]", tone === "subtle" && "bg-subtle", className)}
      {...rest}
    >
      {hairline && <Hairline />}
      <div className={wide ? "container-wide" : "container-page"}>{children}</div>
    </section>
  );
}

/** Full-width hairline between sections (≥1280px only). */
export function Hairline() {
  return <span className="bp-h" aria-hidden="true" />;
}

/** Section header: centred (eyebrow, H2, lead) or split (H2 left, lead + CTA right). */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  align = "center",
  action,
  className,
  as: H = "h2",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  align?: "center" | "split" | "start";
  action?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  const titleCls = H === "h1" ? "t-display" : "t-h2";
  if (align === "split") {
    return (
      <div className={cn("mb-10 grid gap-6 md:mb-14 lg:grid-cols-12 lg:items-end", className)} data-reveal>
        <div className="lg:col-span-6">
          {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
          <H id={id} className={titleCls}>
            {title}
          </H>
        </div>
        {(lead || action) && (
          <div className="lg:col-span-5 lg:col-start-8">
            {lead && <p className="t-lead">{lead}</p>}
            {action && <div className="mt-6">{action}</div>}
          </div>
        )}
      </div>
    );
  }
  return (
    <div
      className={cn("mb-10 md:mb-14", align === "center" ? "mx-auto max-w-[760px] text-center" : "max-w-[760px]", className)}
      data-reveal
    >
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <H id={id} className={titleCls}>
        {title}
      </H>
      {lead && <p className={cn("t-lead mt-5", align === "center" && "mx-auto")}>{lead}</p>}
      {action && <div className={cn("mt-6 flex flex-wrap gap-3", align === "center" && "justify-center")}>{action}</div>}
    </div>
  );
}

/** Shown on ur/ar pages whose body copy is still English. */
export function PartialTranslationNotice({ text }: { text: string }) {
  return (
    <div className="container-page pt-4">
      <p className="rounded-xl border border-line-subtle bg-subtle px-4 py-2 text-sm text-fg-2">{text}</p>
    </div>
  );
}
