"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky chip sub-nav that tracks the chapter in view. */
export function ChapterNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const inView = useRef(new Set<string>());

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    const seen = inView.current;
    // A chapter is "current" while it crosses a band just below the sticky navs.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target.id);
          else seen.delete(e.target.id);
        }
        const first = items.find((i) => seen.has(i.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="sticky top-[72px] z-30 border-y border-line-subtle bg-canvas">
      <div className="container-page no-scrollbar flex gap-2 overflow-x-auto py-3">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? "true" : undefined}
            className={cn(
              "chip shrink-0 transition-colors",
              active === item.id ? "border-brand bg-action-subtle text-on-action-subtle" : "hover:border-line hover:text-fg",
            )}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
