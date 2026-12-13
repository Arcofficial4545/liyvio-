"use client";

import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { track, type AnalyticsEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "danger";
type Size = "sm" | "md" | "lg";

type Common = {
  variant?: Variant;
  size?: Size;
  /** Primary buttons show the inset arrow tile (signature split button). Set false for a plain primary. */
  tile?: boolean;
  /** Icon shown in the tile instead of the arrow. */
  tileIcon?: ReactNode;
  trackEvent?: AnalyticsEvent;
  trackProps?: Record<string, string>;
  className?: string;
  children: ReactNode;
};

function classes({ variant = "primary", size = "md", tile = true, className }: Pick<Common, "variant" | "size" | "tile" | "className">) {
  return cn(
    "btn",
    size === "sm" && "btn-sm",
    size === "lg" && "btn-lg",
    variant === "primary" && "btn-primary",
    variant === "primary" && !tile && "btn-plain",
    variant === "secondary" && "btn-secondary",
    variant === "danger" && "btn-danger",
    className,
  );
}

function Inner({ variant = "primary", tile = true, tileIcon, children }: Pick<Common, "variant" | "tile" | "tileIcon" | "children">) {
  if (variant !== "primary" || !tile) return <>{children}</>;
  return (
    <>
      <span>{children}</span>
      <span className="btn-tile" aria-hidden="true">
        {tileIcon ?? <ArrowRight size={16} strokeWidth={1.75} className="rtl:-scale-x-100" />}
      </span>
    </>
  );
}

export function Button({
  variant,
  size,
  tile,
  tileIcon,
  trackEvent,
  trackProps,
  className,
  children,
  onClick,
  type = "button",
  ...props
}: Common & Omit<ComponentProps<"button">, "children" | "className">) {
  return (
    <button
      type={type}
      className={classes({ variant, size, tile, className })}
      onClick={(e) => {
        if (trackEvent) track(trackEvent, trackProps);
        onClick?.(e);
      }}
      {...props}
    >
      <Inner variant={variant} tile={tile} tileIcon={tileIcon}>
        {children}
      </Inner>
    </button>
  );
}

export function ButtonLink({
  href,
  variant,
  size,
  tile,
  tileIcon,
  trackEvent,
  trackProps,
  className,
  children,
  external,
  ...props
}: Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "children" | "className" | "href">) {
  const onClick = () => {
    if (trackEvent) track(trackEvent, trackProps);
  };
  const cls = classes({ variant, size, tile, className });
  if (external) {
    return (
      <a href={href} className={cls} onClick={onClick} target="_blank" rel="noreferrer" {...props}>
        <Inner variant={variant} tile={tile} tileIcon={tileIcon}>
          {children}
        </Inner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onClick} {...props}>
      <Inner variant={variant} tile={tile} tileIcon={tileIcon}>
        {children}
      </Inner>
    </Link>
  );
}

/** Ghost / text link with a trailing arrow that nudges on hover. */
export function GhostLink({
  href,
  children,
  className,
  external,
  ...props
}: { href: string; children: ReactNode; className?: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "children" | "className">) {
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight size={16} strokeWidth={1.75} className="arrow" aria-hidden="true" />
    </>
  );
  if (external) {
    return (
      <a href={href} className={cn("link-ghost", className)} target="_blank" rel="noreferrer" {...props}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cn("link-ghost", className)} {...props}>
      {inner}
    </Link>
  );
}
