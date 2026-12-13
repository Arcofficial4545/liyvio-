"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { toast } from "./toast";

/** Code block with a copy button that confirms with a "Copied" toast. */
export function CodeBlock({
  code,
  label = "Copy",
  copiedLabel = "Copied",
  className,
  wrap,
}: {
  code: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  wrap?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast(copiedLabel);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the text stays selectable */
    }
  }
  return (
    <div className={cn("code-block", className)}>
      <pre className={cn(wrap && "!whitespace-pre-wrap break-all")}>
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        className="icon-btn absolute end-2 top-2 size-9"
        aria-label={copied ? copiedLabel : label}
      >
        {copied ? <Check size={16} strokeWidth={1.75} /> : <Copy size={16} strokeWidth={1.75} />}
      </button>
    </div>
  );
}

/** Inline copyable value (e.g. a share link). */
export function CopyField({ value, label = "Copy", copiedLabel = "Copied" }: { value: string; label?: string; copiedLabel?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex h-12 items-center gap-2 rounded-md border border-line bg-surface ps-4 pe-1.5">
      <span className="t-mono min-w-0 flex-1 truncate text-[13px] text-fg" dir="ltr">
        {value}
      </span>
      <button
        type="button"
        className="icon-btn icon-btn-ghost size-9"
        aria-label={copied ? copiedLabel : label}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            toast(copiedLabel);
            window.setTimeout(() => setCopied(false), 1800);
          } catch {
            /* ignore */
          }
        }}
      >
        {copied ? <Check size={16} strokeWidth={1.75} /> : <Copy size={16} strokeWidth={1.75} />}
      </button>
    </div>
  );
}
