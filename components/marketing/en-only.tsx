import { useLocale } from "next-intl";
import type { ReactNode } from "react";

/**
 * Wraps body copy that is still English-only. On ur/ar pages it marks the block lang="en" dir="ltr"
 * so screen readers and text layout treat it correctly; on English pages it adds nothing.
 */
export function EnOnly({ children, as: Tag = "div", className }: { children: ReactNode; as?: "div" | "section"; className?: string }) {
  const locale = useLocale();
  if (locale === "en") return className ? <Tag className={className}>{children}</Tag> : <>{children}</>;
  return (
    <Tag lang="en" dir="ltr" className={className}>
      {children}
    </Tag>
  );
}
