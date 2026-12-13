import { BarChart3, ChevronDown, CreditCard, FileText, LayoutDashboard, Settings, Users } from "lucide-react";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Scene } from "../types";

/* Fictional "Ledgerline" invoicing app. */

type S = {
  page: "dashboard" | "settings" | "pricing";
  tab: "general" | "reminders";
  on: boolean;
  selectOpen: boolean;
  when: string;
};

function product(t: number): S {
  return {
    page: t >= 11.2 ? "pricing" : t >= 3.4 ? "settings" : "dashboard",
    tab: t >= 4.4 ? "reminders" : "general",
    on: t >= 5.2,
    selectOpen: t >= 6.0 && t < 6.75,
    when: t >= 6.5 ? "3 days after due date" : "On the due date",
  };
}

const nav = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "invoices", label: "Invoices", Icon: FileText },
  { id: "clients", label: "Clients", Icon: Users },
  { id: "settings", label: "Settings", Icon: Settings, target: "nav-settings" },
  { id: "pricing", label: "Pricing", Icon: CreditCard, target: "nav-pricing" },
] as const;

function App({ s }: { s: S }) {
  return (
    <div className="flex h-full bg-canvas text-[13px] text-fg">
      <aside className="flex w-[180px] shrink-0 flex-col gap-1 border-e border-line-subtle bg-subtle p-3">
        <p className="mb-3 flex items-center gap-2 px-2 pt-1 font-semibold">
          <span className="grid size-6 place-items-center rounded-md bg-action text-[11px] font-bold text-on-action">L</span>
          Ledgerline
        </p>
        {nav.map(({ id, label, Icon, ...rest }) => (
          <span
            key={id}
            data-target={"target" in rest ? rest.target : undefined}
            className={cn("flex items-center gap-2 rounded-md px-2 py-1.5", s.page === id ? "bg-surface font-medium shadow-[var(--shadow-xs)]" : "text-fg-2")}
          >
            <Icon size={15} strokeWidth={1.75} />
            {label}
          </span>
        ))}
      </aside>

      <div className="relative min-w-0 flex-1 p-6">
        {s.page === "dashboard" && (
          <div>
            <h3 className="text-lg font-semibold">Good morning, Hamza</h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                ["Outstanding", "$12,480"],
                ["Overdue", "$3,120"],
                ["Paid this month", "$28,900"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line-subtle bg-surface p-4">
                  <p className="text-[12px] text-fg-3">{k}</p>
                  <p className="mt-1 font-display text-xl font-semibold tabular-nums">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-line-subtle bg-surface p-4">
              <p className="flex items-center gap-2 font-semibold">
                <BarChart3 size={15} strokeWidth={1.75} /> Recent invoices
              </p>
              {["INV-1042 · Arcadia Studio · Overdue", "INV-1041 · Bluefin Labs · Paid", "INV-1040 · Kite & Co · Sent"].map((r) => (
                <p key={r} className="mt-2 border-t border-line-subtle pt-2 text-fg-2">
                  {r}
                </p>
              ))}
            </div>
          </div>
        )}

        {s.page === "settings" && (
          <div>
            <h3 className="text-lg font-semibold">Settings</h3>
            <div className="mt-3 flex gap-4 border-b border-line-subtle">
              {["General", "Reminders", "Team"].map((tab) => {
                const active = (tab === "Reminders" && s.tab === "reminders") || (tab === "General" && s.tab === "general");
                return (
                  <span
                    key={tab}
                    data-target={tab === "Reminders" ? "tab-reminders" : undefined}
                    className={cn("-mb-px border-b-2 px-1 pb-2", active ? "border-brand font-medium" : "border-transparent text-fg-3")}
                  >
                    {tab}
                  </span>
                );
              })}
            </div>
            {s.tab === "general" ? (
              <div className="mt-5 space-y-3">
                {["Company name · Ledgerline Demo Co.", "Currency · USD", "Invoice prefix · INV-"].map((r) => (
                  <p key={r} className="rounded-lg border border-line-subtle bg-surface px-4 py-3 text-fg-2">
                    {r}
                  </p>
                ))}
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-[1fr_260px] gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-line-subtle bg-surface px-4 py-3">
                    <span>
                      <span className="block font-medium">Automatic reminders</span>
                      <span className="text-[12px] text-fg-3">Email clients about overdue invoices</span>
                    </span>
                    <span
                      data-target="toggle"
                      className={cn("relative h-5 w-9 rounded-full transition-colors duration-200", s.on ? "bg-brand" : "bg-line-strong")}
                    >
                      <span
                        className="absolute top-0.5 size-4 rounded-full bg-white transition-transform duration-200"
                        style={{ transform: `translateX(${s.on ? 18 : 2}px)` }}
                      />
                    </span>
                  </div>
                  <div className="relative rounded-lg border border-line-subtle bg-surface px-4 py-3">
                    <span className="block text-[12px] text-fg-3">Send the first reminder</span>
                    <span data-target="when" className="mt-1.5 flex h-8 items-center justify-between rounded-md border border-line px-2.5">
                      {s.when}
                      <ChevronDown size={14} strokeWidth={1.75} />
                    </span>
                    {s.selectOpen && (
                      <div className="absolute inset-x-4 top-[72px] z-10 rounded-lg border border-line-subtle bg-raised p-1 shadow-[var(--shadow-lg)]">
                        {["On the due date", "1 day after due date", "3 days after due date", "7 days after due date"].map((o) => (
                          <p key={o} data-target={o.startsWith("3") ? "when-3" : undefined} className="rounded px-2 py-1.5 text-fg-2">
                            {o}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div data-target="preview" className={cn("rounded-lg border border-line-subtle bg-surface p-3 transition-opacity", s.on ? "opacity-100" : "opacity-40")}>
                  <p className="t-eyebrow text-[10px]">Email preview</p>
                  <p className="mt-2 font-medium">Friendly reminder: INV-1042</p>
                  <p className="mt-1 text-[12px] leading-5 text-fg-2">
                    Hi Arcadia Studio, invoice INV-1042 for $3,120 was due 3 days ago. You can pay it here whenever suits.
                  </p>
                  <span className="mt-3 inline-block rounded-md bg-action px-2.5 py-1 text-[11px] text-on-action">Pay invoice</span>
                </div>
              </div>
            )}
          </div>
        )}

        {s.page === "pricing" && (
          <div>
            <h3 className="text-lg font-semibold">Plans</h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                ["Solo", "$9", "1 person"],
                ["Team", "$29", "Up to 10 people"],
                ["Business", "$79", "Unlimited people"],
              ].map(([name, price, who]) => (
                <div
                  key={name}
                  data-target={name === "Team" ? "plan-team" : undefined}
                  className={cn("rounded-xl border bg-surface p-4", name === "Team" ? "border-brand" : "border-line-subtle")}
                >
                  <p className="font-semibold">{name}</p>
                  <p className="mt-2 font-display text-2xl font-semibold tabular-nums">
                    {price}
                    <span className="text-[12px] font-normal text-fg-3">/mo</span>
                  </p>
                  <p className="mt-1 text-[12px] text-fg-3">{who}</p>
                  <p className="mt-3 text-[12px] text-fg-2">Automatic reminders · Reports</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export const saasScene: Scene<S> = {
  id: "saas",
  language: "en",
  kind: "SaaS app",
  langLabel: "English",
  visitor: { name: "Hamza", photo: images.visitorSaas },
  description:
    "A trial visitor asks whether the app chases late payments. Liyvio opens Settings, turns on automatic reminders, shows the email, then opens Pricing for a team of five.",
  duration: 17,
  lines: [
    { at: 0.8, who: "visitor", dur: 1.4, text: "Can it chase late payments automatically?" },
    { at: 2.4, who: "liyvio", dur: 1.8, text: "Yes, let me show you. Opening Settings, then Reminders." },
    { at: 7.0, who: "liyvio", dur: 1.8, text: "Now every overdue invoice gets a polite reminder, like this one." },
    { at: 9.0, who: "visitor", dur: 1.2, text: "Does it work for a team of five?" },
    { at: 10.4, who: "liyvio", dur: 2.0, text: "It does. The Team plan covers up to 10 people. Here it is." },
  ],
  thinks: [
    [2.0, 0.4],
    [10.0, 0.4],
  ],
  moves: [
    { at: 3.4, target: "nav-settings", click: true, chip: "click · Settings", log: "click · Settings" },
    { at: 4.4, target: "tab-reminders", click: true, chip: "click · Reminders", log: "click · Reminders" },
    { at: 5.2, target: "toggle", click: true, chip: "toggle · Automatic reminders", log: "toggle · Automatic reminders" },
    { at: 6.0, target: "when", click: true, chip: "open · First reminder" },
    { at: 6.5, target: "when-3", click: true, chip: 'select · "3 days after"', log: 'select · "3 days after due date"' },
    { at: 7.4, target: "preview", chip: "show · Reminder email" },
    { at: 11.2, target: "nav-pricing", click: true, chip: "click · Pricing", log: "click · Pricing" },
    { at: 12.0, target: "plan-team", chip: "show · Team plan" },
  ],
  outcomesAt: 13.6,
  outcomes: [
    { kind: "score", title: "Lead score", score: 88, label: "High intent", chips: ["Asked about reminders", "Viewed pricing", "Team of 5"] },
    { kind: "check", title: "Synced to HubSpot", value: "4s after call" },
    { kind: "insight", text: "31% of visitors ask about reminders → feature it on your homepage" },
  ],
  product,
  url: (s) => `app.ledgerline.io/${s.page === "dashboard" ? "dashboard" : s.page === "settings" ? `settings/${s.tab}` : "pricing"}`,
  Product: App,
};
