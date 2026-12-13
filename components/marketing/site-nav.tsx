"use client";

import { Accordion as A, Dialog as D, NavigationMenu as NM } from "radix-ui";
import { ChevronDown, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/brand/wordmark";
import { LiveOrb, LivePill } from "@/components/ui/live-pill";
import { LAUNCH_STAGE, navMenus, type NavItem } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";
import { useFullLivePillInView } from "@/lib/live-pill-visibility";
import { cn } from "@/lib/utils";
import { navIcons } from "./nav-icons";
import { LocaleSwitcher, ThemeToggle } from "./preferences";
import { PrimaryCta } from "./primary-cta";
import { useWaitlist } from "./waitlist";

type MenuKey = keyof typeof navMenus;
const PANEL: Record<MenuKey, { width: string; cols: string }> = {
  product: { width: "w-[720px]", cols: "grid-cols-2" },
  solutions: { width: "w-[680px]", cols: "grid-cols-3" },
  company: { width: "w-[640px]", cols: "grid-cols-2" },
};

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function MenuTile({ item, onSelect }: { item: NavItem; onSelect?: () => void }) {
  const t = useTranslations("nav.items");
  const Icon = navIcons[item.icon];
  return (
    <Link
      href={item.href}
      onClick={onSelect}
      className="group flex gap-3 rounded-[14px] p-3 transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-focus"
    >
      <span className="icon-tile">
        <Icon size={18} strokeWidth={1.75} />
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold leading-5 text-fg">{t(`${item.key}.title`)}</span>
        <span className="mt-1 block text-[13px] leading-[18px] text-fg-3">{t(`${item.key}.desc`)}</span>
      </span>
    </Link>
  );
}

function PanelFooter({ onOpen }: { onOpen: () => void }) {
  const t = useTranslations("nav.panelCta");
  const tc = useTranslations("common");
  return (
    <button
      type="button"
      onClick={onOpen}
      className="mt-2 flex w-full items-center gap-3 rounded-full border border-line-subtle bg-subtle p-2 pe-5 text-start transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-focus"
    >
      <LiveOrb />
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold leading-5 text-fg">{t("title")}</span>
        <span className="block text-[13px] leading-[18px] text-fg-3">{t("desc")}</span>
      </span>
      <span className="live-tag">
        <span className="live-dot live-dot-sm" aria-hidden="true" />
        {tc("live")}
      </span>
    </button>
  );
}

/** Which top-level menu the current page belongs to, for the active state. */
function useActiveSection() {
  const path = usePathname();
  if (path.startsWith("/product")) return "product";
  if (path.startsWith("/solutions")) return "solutions";
  if (path.startsWith("/pricing")) return "pricing";
  if (path.startsWith("/research")) return "research";
  if (/^\/(about|contact|security|blog|changelog)/.test(path)) return "company";
  return "";
}

const linkBase =
  "group relative inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-[15px] font-medium text-fg-2 transition-colors duration-200 hover:text-fg data-[state=open]:text-fg data-[active=true]:text-fg focus-visible:outline-2 focus-visible:outline-focus";

/**
 * One liquid pill behind the top-level links: it springs to whatever is hovered, focused or open,
 * and settles back on the current section (or fades out when there is none).
 */
function useNavIndicator(deps: unknown[]) {
  const rootRef = useRef<HTMLElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);

  const moveTo = useCallback((el: Element | null) => {
    const root = rootRef.current;
    const ind = indRef.current;
    if (!root || !ind) return;
    if (!el) {
      ind.dataset.on = "false";
      return;
    }
    const r = el.getBoundingClientRect();
    const p = root.getBoundingClientRect();
    // First appearance: jump into place, then animate from there.
    if (ind.dataset.on !== "true") ind.dataset.snap = "true";
    ind.style.setProperty("--x", `${(r.left - p.left).toFixed(1)}px`);
    ind.style.setProperty("--w", `${r.width.toFixed(1)}px`);
    ind.dataset.on = "true";
    requestAnimationFrame(() => delete ind.dataset.snap);
  }, []);

  const settle = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    moveTo(root.querySelector('[data-nav-link][data-state="open"]') ?? root.querySelector('[data-nav-link][data-active="true"]'));
  }, [moveTo]);

  useEffect(() => {
    settle();
    document.fonts?.ready.then(settle);
    window.addEventListener("resize", settle);
    return () => window.removeEventListener("resize", settle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settle, ...deps]);

  return { rootRef, indRef, moveTo, settle };
}

/**
 * Transparent over the page at the top; once scrolled it settles into a floating glass bar
 * (backdrop blur, hairline border, soft shadow). The transition lives in globals.css (.nav-shell).
 */
export function SiteNav() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const scrolled = useScrolled(8);
  const pillInView = useFullLivePillInView();
  const waitlist = useWaitlist();
  const active = useActiveSection();
  const [menu, setMenu] = useState("");
  const { rootRef, indRef, moveTo, settle } = useNavIndicator([menu, active]);

  const openWaitlist = () => {
    setMenu("");
    waitlist.open("nav-menu");
  };

  const chevron = (
    <ChevronDown size={15} strokeWidth={1.75} className="text-fg-3 transition-transform duration-200 group-hover:text-fg group-data-[state=open]:rotate-180" aria-hidden="true" />
  );

  return (
    <header className="sticky top-0 z-[var(--z-nav)] h-[var(--nav-h)]" data-scrolled={scrolled}>
      <div className="nav-shell flex items-center gap-3">
        <span className="nav-progress" aria-hidden="true" />
        <Link href="/" className="nav-enter me-3 rounded-md py-2" aria-label="Liyvio home">
          <Wordmark size={22} />
        </Link>

        <NM.Root
          ref={rootRef}
          value={menu}
          onValueChange={setMenu}
          delayDuration={60}
          className="relative hidden nav:block"
          aria-label={t("label")}
          onPointerOver={(e) => moveTo((e.target as Element).closest("[data-nav-link]"))}
          onFocus={(e) => moveTo((e.target as Element).closest("[data-nav-link]"))}
          onPointerLeave={settle}
          onBlur={settle}
        >
          <span ref={indRef} className="nav-indicator" aria-hidden="true" />
          <NM.List className="nav-list flex items-center gap-0.5">
            {(["product", "solutions"] as const).map((key) => (
              <NM.Item key={key} value={key}>
                <NM.Trigger className={linkBase} data-nav-link="" data-active={active === key}>
                  {t(key)}
                  {chevron}
                </NM.Trigger>
                <NM.Content className="nav-content">
                  <div className={cn("p-3", PANEL[key].width)}>
                    <ul className={cn("grid gap-1", PANEL[key].cols)}>
                      {navMenus[key].map((item, i) => (
                        <li key={item.key} className="menu-in" style={{ animationDelay: `${60 + i * 35}ms` }}>
                          <NM.Link asChild>
                            <MenuTile item={item} />
                          </NM.Link>
                        </li>
                      ))}
                    </ul>
                    <PanelFooter onOpen={openWaitlist} />
                  </div>
                </NM.Content>
              </NM.Item>
            ))}
            {(["pricing", "research"] as const).map((key) => (
              <NM.Item key={key}>
                <NM.Link asChild active={active === key}>
                  <Link href={`/${key}`} className={linkBase} data-nav-link="" data-active={active === key} aria-current={active === key ? "page" : undefined}>
                    {t(key)}
                  </Link>
                </NM.Link>
              </NM.Item>
            ))}
            <NM.Item value="company">
              <NM.Trigger className={linkBase} data-nav-link="" data-active={active === "company"}>
                {t("company")}
                {chevron}
              </NM.Trigger>
              <NM.Content className="nav-content">
                <div className={cn("p-3", PANEL.company.width)}>
                  <ul className={cn("grid gap-1", PANEL.company.cols)}>
                    {navMenus.company.map((item, i) => (
                      <li key={item.key} className="menu-in" style={{ animationDelay: `${60 + i * 35}ms` }}>
                        <NM.Link asChild>
                          <MenuTile item={item} />
                        </NM.Link>
                      </li>
                    ))}
                  </ul>
                  <PanelFooter onOpen={openWaitlist} />
                </div>
              </NM.Content>
            </NM.Item>
          </NM.List>
          <div className="nav-viewport-wrap">
            <NM.Viewport className="nav-viewport" />
          </div>
        </NM.Root>

        <div className="nav-enter ms-auto flex items-center gap-1.5" style={{ animationDelay: "240ms" }}>
          <LocaleSwitcher className="hidden nav:inline-flex" />
          <ThemeToggle className="icon-btn-ghost" />
          {/* No accounts exist during the pilot, so there is nothing to sign in to yet. */}
          {LAUNCH_STAGE !== "pilot" && (
            <Link
              href="/login"
              className="hidden h-9 items-center rounded-full px-3.5 text-[15px] font-medium text-fg-2 transition-colors hover:bg-fg/[0.06] hover:text-fg nav:inline-flex"
            >
              {tc("signIn")}
            </Link>
          )}
          {/* Folds away (no empty slot) while a full Live pill is on screen; inert so it can't take focus then. */}
          <span className="nav-live hidden xl:grid" data-hidden={pillInView || undefined} inert={pillInView || undefined}>
            <span>
              <LivePill variant="compact" location="nav" className="ms-1" />
            </span>
          </span>
          <PrimaryCta size="sm" location="nav" className="ms-1 hidden sm:inline-flex" />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

function MobileNav() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <D.Root open={open} onOpenChange={setOpen}>
      <D.Trigger className="icon-btn icon-btn-ghost nav:hidden" aria-label={tc("openMenu")}>
        <Menu size={20} strokeWidth={1.75} />
      </D.Trigger>
      <D.Portal>
        <D.Content className="mobile-sheet fixed inset-0 z-[var(--z-modal)] flex flex-col bg-canvas" aria-describedby={undefined}>
          <D.Title className="sr-only">{tc("openMenu")}</D.Title>
          <div className="container-page flex h-[var(--nav-h)] shrink-0 items-center justify-between border-b border-line-subtle">
            <Link href="/" onClick={close} aria-label="Liyvio home">
              <Wordmark size={22} />
            </Link>
            <div className="flex items-center gap-1.5">
              <ThemeToggle className="icon-btn-ghost" />
              <D.Close className="icon-btn icon-btn-ghost" aria-label={tc("closeMenu")}>
                <X size={20} strokeWidth={1.75} />
              </D.Close>
            </div>
          </div>
          <nav className="mobile-sheet-body container-page flex-1 overflow-y-auto py-2" aria-label={t("label")}>
            <A.Root type="multiple" className="divide-y divide-line-subtle">
              {(["product", "solutions", "company"] as const).map((key, n) => (
                <A.Item key={key} value={key} className="m-item" style={{ ["--i" as string]: n }}>
                  <A.Header>
                    <A.Trigger className="group flex w-full items-center justify-between py-4 text-lg font-medium text-fg">
                      {t(key)}
                      <ChevronDown size={20} strokeWidth={1.75} className="text-fg-3 transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden="true" />
                    </A.Trigger>
                  </A.Header>
                  <A.Content className="acc-content">
                    <ul className="grid gap-1 pb-3 sm:grid-cols-2">
                      {navMenus[key].map((item) => (
                        <li key={item.key}>
                          <MenuTile item={item} onSelect={close} />
                        </li>
                      ))}
                    </ul>
                  </A.Content>
                </A.Item>
              ))}
              <Link href="/pricing" onClick={close} className="m-item block py-4 text-lg font-medium text-fg" style={{ ["--i" as string]: 3 }}>
                {t("pricing")}
              </Link>
              <Link href="/research" onClick={close} className="m-item block py-4 text-lg font-medium text-fg" style={{ ["--i" as string]: 4 }}>
                {t("research")}
              </Link>
              {LAUNCH_STAGE !== "pilot" && (
                <Link href="/login" onClick={close} className="m-item block py-4 text-lg font-medium text-fg" style={{ ["--i" as string]: 5 }}>
                  {tc("signIn")}
                </Link>
              )}
            </A.Root>
            <div className="m-item mt-4 flex items-center gap-2" style={{ ["--i" as string]: 6 }}>
              <LocaleSwitcher align="start" />
            </div>
          </nav>
          <div className="m-item container-page grid shrink-0 gap-3 border-t border-line-subtle py-4 sm:grid-cols-2" style={{ ["--i" as string]: 7 }}>
            <PrimaryCta location="mobile-nav" className="w-full justify-between" />
            <LivePill location="mobile-nav" className="w-full justify-center" />
          </div>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
