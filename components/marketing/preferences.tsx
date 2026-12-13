"use client";

import { DropdownMenu as DM } from "radix-ui";
import { Check, Globe, Moon, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSyncExternalStore, useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const CODES: Record<Locale, string> = { en: "EN", ur: "UR", ar: "AR" };

/** The theme lives on <html data-theme>; every toggle on the page reads it from there, so they stay in sync. */
function subscribeTheme(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const readTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/** Theme toggle: data-theme on <html>, saved in localStorage (no-flash script in the root layout). Dark is the default. */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("common");
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "dark");

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
    };
    try {
      localStorage.setItem("liyvio-theme", next);
    } catch {
      /* private mode: the choice lasts for this page only */
    }
    track("theme_toggle", { theme: next });

    // The new theme spreads out in a circle from the toggle, where View Transitions exist.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      apply();
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      className={cn("icon-btn relative overflow-hidden", className)}
      aria-label={dark ? t("themeToLight") : t("themeToDark")}
      title={dark ? t("themeToLight") : t("themeToDark")}
    >
      <Sun size={18} strokeWidth={1.75} aria-hidden="true" className={cn("theme-icon", dark ? "theme-icon-on" : "theme-icon-off")} />
      <Moon size={18} strokeWidth={1.75} aria-hidden="true" className={cn("theme-icon absolute", dark ? "theme-icon-off" : "theme-icon-on")} />
    </button>
  );
}

/** Language switcher that keeps the current page. */
export function LocaleSwitcher({ className, align = "end" }: { className?: string; align?: "start" | "end" }) {
  const t = useTranslations("common");
  const tl = useTranslations("languages");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  function change(next: Locale) {
    if (next === locale) return;
    track("locale_change", { from: locale, to: next });
    // Without a `pathnames` config, `pathname` is the concrete path, so the page is kept.
    startTransition(() => router.replace(pathname, { locale: next }));
  }

  return (
    <DM.Root modal={false}>
      <DM.Trigger
        className={cn(
          "inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-fg-2 transition-colors hover:bg-fg/[0.06] hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
          className,
        )}
        aria-label={`${t("language")}: ${tl(locale)}`}
      >
        <Globe size={18} strokeWidth={1.75} aria-hidden="true" />
        <span className="t-mono text-[13px]">{CODES[locale]}</span>
      </DM.Trigger>
      <DM.Portal>
        <DM.Content align={align} sideOffset={8} className="menu-panel">
          {routing.locales.map((l) => (
            <DM.Item key={l} className="menu-item justify-between" onSelect={() => change(l)}>
              <span className="flex items-center gap-2" lang={l} dir={l === "en" ? "ltr" : "rtl"}>
                <span className={cn(l !== "en" && "font-arabic")}>{tl(l)}</span>
                {l === "ar" && <span className="badge badge-beta">{t("beta")}</span>}
              </span>
              {l === locale && <Check size={16} strokeWidth={1.75} className="text-accent" aria-hidden="true" />}
            </DM.Item>
          ))}
        </DM.Content>
      </DM.Portal>
    </DM.Root>
  );
}
