"use client";

import { Accordion as A, Dialog as D, Tooltip as T } from "radix-ui";
import { Plus, X } from "lucide-react";
import type { ReactNode } from "react";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/* ---------------- Tooltip ---------------- */
export function Tooltip({ content, children, side = "top" }: { content: ReactNode; children: ReactNode; side?: "top" | "bottom" | "left" | "right" }) {
  return (
    <T.Root delayDuration={200}>
      <T.Trigger asChild>{children}</T.Trigger>
      <T.Portal>
        <T.Content side={side} sideOffset={6} className="tooltip">
          {content}
        </T.Content>
      </T.Portal>
    </T.Root>
  );
}
export const TooltipProvider = T.Provider;

/* ---------------- Dialog ---------------- */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  closeLabel = "Close",
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  closeLabel?: string;
  className?: string;
}) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Overlay className="overlay" />
        <D.Content className={cn("dialog", className)}>
          <D.Title className="t-h3 pe-10 text-fg">{title}</D.Title>
          {description ? (
            <D.Description className="mt-2 text-[15px] leading-6 text-fg-2">{description}</D.Description>
          ) : (
            <D.Description className="sr-only">{title}</D.Description>
          )}
          <div className="mt-6">{children}</div>
          <D.Close className="icon-btn icon-btn-ghost absolute end-4 top-4" aria-label={closeLabel}>
            <X size={20} strokeWidth={1.75} />
          </D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

/* ---------------- Accordion (FAQ) ---------------- */
export function FaqAccordion({ items, className }: { items: { id: string; q: string; a: ReactNode }[]; className?: string }) {
  return (
    <A.Root
      type="single"
      collapsible
      className={cn("border-t border-line-subtle", className)}
      onValueChange={(value) => {
        if (value) track("faq_open", { id: value });
      }}
    >
      {items.map((item) => (
        <A.Item key={item.id} value={item.id} className="border-b border-line-subtle">
          <A.Header asChild>
            <h3>
              <A.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-start text-lg font-medium leading-7 text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                <span>{item.q}</span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-fg-2 transition-colors group-hover:border-line-strong">
                  <Plus size={16} strokeWidth={1.75} className="acc-icon" aria-hidden="true" />
                </span>
              </A.Trigger>
            </h3>
          </A.Header>
          <A.Content className="acc-content">
            <div className="max-w-[62ch] pb-6 pe-14 text-base leading-[26px] text-fg-2">{item.a}</div>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
