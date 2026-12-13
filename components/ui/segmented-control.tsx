"use client";

import * as m from "motion/react-m";
import { useId, useRef, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { cn } from "@/lib/utils";

export type SegmentItem<T extends string> = { value: T; label: ReactNode; controls?: string };

type Props<T extends string> = {
  items: SegmentItem<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Accessible name of the tablist. */
  label: string;
  size?: "sm" | "md";
  /** When set, the active item shows a 2px progress bar; the caller drives its scaleX. */
  progressRef?: Ref<HTMLSpanElement>;
  className?: string;
  itemClassName?: string;
};

/**
 * Segmented control (build prompt §5.4): sunken track, sliding surface indicator (Motion layoutId),
 * tablist/tab roles with roving focus and arrow keys (mirrored in RTL).
 */
export function SegmentedControl<T extends string>({
  items,
  value,
  onChange,
  label,
  size = "md",
  progressRef,
  className,
  itemClassName,
}: Props<T>) {
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const index = items.findIndex((item) => item.value === value);
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    let next = -1;
    if (e.key === "ArrowRight") next = rtl ? index - 1 : index + 1;
    else if (e.key === "ArrowLeft") next = rtl ? index + 1 : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else return;
    e.preventDefault();
    next = (next + items.length) % items.length;
    onChange(items[next].value);
    refs.current[next]?.focus();
  }

  return (
    <div role="tablist" aria-label={label} className={cn("seg", size === "sm" && "seg-sm", className)} onKeyDown={onKeyDown}>
      {items.map((item, i) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-${item.value}`}
            aria-selected={active}
            aria-controls={item.controls}
            tabIndex={active ? 0 : -1}
            className={cn("seg-item", itemClassName)}
            onClick={() => onChange(item.value)}
          >
            {active && (
              <m.span
                layoutId={`${id}-indicator`}
                className="seg-indicator"
                transition={{ type: "spring", bounce: 0.12, duration: 0.38 }}
                aria-hidden="true"
              />
            )}
            <span className="relative z-[1] inline-flex items-center gap-2">{item.label}</span>
            {active && progressRef && (
              <span className="seg-progress z-[1]" aria-hidden="true">
                <span ref={progressRef} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
