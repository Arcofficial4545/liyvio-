import { Check } from "lucide-react";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Scene, SiteFrame } from "./types";

/*
 * SaaS: Hamza asks "Ledgerline" (a made-up invoicing app) about late payers. Liyvio opens Reminders,
 * switches them on, then he moves to Urdu and Liyvio follows, through pricing to a started trial.
 */
export const saasScene: Scene = {
  id: "saas",
  domain: "ledgerline.app",
  caller: { name: "Hamza", place: "Lahore", image: images.visitorSaas.src },
  second: "ur",
  switchAt: 12.2,
  loop: 25.5,
  rest: 18.4,
  lines: [
    { who: "agent", at: 1.0, end: 3.4, text: "Hi, I'm Liyvio, Ledgerline's AI guide. What would you like to see?" },
    { who: "caller", at: 3.7, end: 5.5, text: "Can it chase clients who pay late?" },
    { who: "agent", at: 5.8, end: 8.2, text: "It can. Let me open Reminders and switch them on." },
    { who: "agent", at: 8.8, end: 10.9, text: "Now every client gets a nudge three days before the due date." },
    { who: "caller", at: 11.4, end: 13.2, lang: "ur", text: "اچھا، اس کی قیمت کتنی ہے؟", tr: "Okay, how much does it cost?" },
    { who: "agent", at: 13.8, end: 15.4, lang: "ur", text: "آئیے قیمتیں دیکھتے ہیں۔", tr: "Let's look at pricing." },
    { who: "agent", at: 15.8, end: 18.2, lang: "ur", text: "ریمائنڈرز گروتھ پلان میں شامل ہیں۔", tr: "Reminders are included in the Growth plan." },
    { who: "caller", at: 18.7, end: 20.2, lang: "ur", text: "ٹھیک ہے، ٹرائل شروع کر دیں۔", tr: "Great, start my trial." },
    { who: "agent", at: 21.6, end: 23.4, lang: "ur", text: "ہو گیا! آپ کا ٹرائل شروع ہو گیا ہے۔", tr: "Done! Your trial has started." },
  ],
  moves: [
    { at: 6.4, target: "nav-features", click: true },
    { at: 7.7, target: "toggle", click: true },
    { at: 9.2, target: "preview" },
    { at: 14.2, target: "nav-pricing", click: true },
    { at: 15.9, target: "plan-growth" },
    { at: 20.4, target: "growth-cta", click: true },
  ],
  highlights: [
    { from: 8.5, to: 9.3, target: "toggle" },
    { from: 9.9, to: 11.4, target: "preview" },
    { from: 16.6, to: 20.6, target: "plan-growth" },
  ],
  actions: [
    { at: 0.6, text: "Call answered" },
    { at: 7.3, text: "Opened Features › Reminders" },
    { at: 8.5, text: "Turned on auto-reminders" },
    { at: 12.2, text: "Heard Urdu, switched language" },
    { at: 15.1, text: "Opened Pricing" },
    { at: 21.3, text: "Started the free trial" },
    { at: 22.4, text: "Lead scored 88 · sent to HubSpot", positive: true },
  ],
  chapters: [
    { at: 0, label: "Answers instantly", desc: "Picks up the moment a buyer asks." },
    { at: 5.8, label: "Shows the real product", desc: "Opens Reminders and turns them on." },
    { at: 11.4, label: "Switches to Urdu", desc: "Hears Urdu, carries on in Urdu." },
    { at: 18.7, label: "Moves the deal", desc: "Starts the trial, scores the lead." },
  ],
  pages: [
    { at: 0, id: "home", path: "/" },
    { at: 7.3, id: "features", path: "/features/reminders" },
    { at: 15.1, id: "pricing", path: "/pricing" },
  ],
  flags: { toggle: 8.5, trial: 21.3 },
  Site,
};

/* ---------- Ledgerline: the customer's website the agent navigates ---------- */

function Site({ f }: { f: SiteFrame }) {
  const navLink = (label: string, target?: string, active?: boolean) => (
    <span data-target={target} className={cn("hl-target rounded-md px-2 py-1", active ? "font-medium text-fg" : "text-fg-2")}>
      {label}
    </span>
  );
  return (
    <div className="flex h-full flex-col text-[13px]">
      <div className="flex h-14 shrink-0 items-center gap-6 border-b border-line-subtle px-7">
        <span className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.01em]">
          <span className="grid size-6 place-items-center rounded-md bg-info text-[12px] font-bold text-on-action">L</span>
          Ledgerline
        </span>
        <span className="flex items-center gap-1">
          {navLink("Product")}
          {navLink("Features", "nav-features", f.page === "features")}
          {navLink("Pricing", "nav-pricing", f.page === "pricing")}
          {navLink("Customers")}
        </span>
        <span className="ms-auto flex items-center gap-4">
          <span className="text-fg-2">Log in</span>
          <span className="rounded-lg bg-info px-3 py-1.5 text-[12px] font-semibold text-on-action">Start free trial</span>
        </span>
      </div>
      <div key={f.page} className="call-page-in relative min-h-0 flex-1">
        {f.page === "home" && <HomePage />}
        {f.page === "features" && <FeaturesPage f={f} />}
        {f.page === "pricing" && <PricingPage f={f} />}
      </div>
    </div>
  );
}

const invoices = [
  { id: "#1041", who: "Noor Textiles", amount: "PKR 120,000", status: "Paid", tone: "bg-positive-wash text-positive" },
  { id: "#1042", who: "Ali Traders", amount: "PKR 48,000", status: "Due Fri", tone: "bg-warning-wash text-warning" },
  { id: "#1043", who: "Zara Foods", amount: "PKR 86,500", status: "Overdue", tone: "bg-negative-wash text-negative" },
  { id: "#1044", who: "Rehan & Co", amount: "PKR 32,000", status: "Paid", tone: "bg-positive-wash text-positive" },
];

function HomePage() {
  return (
    <div className="grid h-full grid-cols-[1fr_330px] items-center gap-10 px-10">
      <div>
        <span className="inline-flex rounded-full bg-info-wash px-2.5 py-1 text-[11.5px] font-medium text-info">New · Auto-reminders</span>
        <p className="mt-4 text-[34px] font-semibold leading-[1.08] tracking-[-0.025em]">Get paid on time, every time.</p>
        <p className="mt-3 text-[14px] leading-6 text-fg-2">Send invoices, track payments and let reminders chase late clients for you.</p>
        <div className="mt-6 flex gap-2.5">
          <span className="rounded-lg bg-info px-4 py-2 text-[13px] font-semibold text-on-action">Start free trial</span>
          <span className="rounded-lg border border-line px-4 py-2 text-[13px] font-medium">Book a demo</span>
        </div>
      </div>
      <div className="rounded-2xl border border-line bg-canvas p-4 shadow-md">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-semibold">Invoices</span>
          <span className="text-[11.5px] text-fg-3">This month</span>
        </div>
        <ul className="mt-3 divide-y divide-line-subtle">
          {invoices.map((i) => (
            <li key={i.id} className="flex items-center gap-3 py-2.5 text-[12px]">
              <span className="t-mono w-10 text-fg-3">{i.id}</span>
              <span className="flex-1 truncate">{i.who}</span>
              <span className="tabular-nums text-fg-2">{i.amount}</span>
              <span className={cn("w-[58px] rounded-full py-0.5 text-center text-[11px] font-medium", i.tone)}>{i.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function FeaturesPage({ f }: { f: SiteFrame }) {
  return (
    <div className="px-10 pt-8">
      <p className="text-[12px] text-fg-3">Features / Reminders</p>
      <p className="mt-2 text-[26px] font-semibold tracking-[-0.02em]">Automatic payment reminders</p>
      <p className="mt-1.5 text-[14px] text-fg-2">Ledgerline follows up on every unpaid invoice, so you don&apos;t have to.</p>
      <div className="mt-6 grid grid-cols-2 gap-5">
        <div className="rounded-2xl border border-line p-5">
          <div className="flex items-center justify-between">
            <span>
              <span className="block font-semibold">Auto-reminders</span>
              <span className="block text-[12px] text-fg-3">Chase late invoices for you</span>
            </span>
            <span data-target="toggle" data-hl={f.hl === "toggle"} className={cn("hl-target relative h-6 w-11 rounded-full transition-colors duration-300", f.on("toggle") ? "bg-info" : "bg-line")}>
              <span className={cn("absolute top-0.5 size-5 rounded-full bg-canvas shadow-sm transition-[left] duration-300", f.on("toggle") ? "left-[22px]" : "left-0.5")} />
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-line-subtle pt-4">
            <span className="text-fg-2">Send</span>
            <span className="rounded-lg border border-line px-2.5 py-1 text-[12px]">3 days before due</span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-line-subtle pt-4">
            <span className="text-fg-2">Channels</span>
            <span className="flex gap-1.5 text-[11.5px]">
              <span className="rounded-full bg-info-wash px-2 py-0.5 text-info">Email</span>
              <span className="rounded-full bg-info-wash px-2 py-0.5 text-info">WhatsApp</span>
              <span className="rounded-full border border-line px-2 py-0.5 text-fg-3">SMS</span>
            </span>
          </div>
        </div>
        <div data-target="preview" data-hl={f.hl === "preview"} className={cn("hl-target rounded-2xl border border-line bg-subtle p-5 transition-opacity duration-500", f.on("toggle") ? "opacity-100" : "opacity-50")}>
          <p className="text-[11.5px] font-medium text-fg-3">Reminder preview · WhatsApp</p>
          <p className="mt-3 rounded-xl rounded-tl-sm bg-canvas p-3.5 text-[12.5px] leading-5 shadow-sm">
            Hi Ali, a friendly reminder: invoice #1042 for PKR 48,000 is due on Friday.
          </p>
          <span className="mt-3 inline-flex rounded-lg bg-info px-3 py-1.5 text-[12px] font-semibold text-on-action">Pay now</span>
        </div>
      </div>
    </div>
  );
}

const plans = [
  { name: "Starter", price: "$12", items: ["Unlimited invoices", "1 user", "Email support"] },
  { name: "Growth", price: "$29", items: ["Everything in Starter", "Auto-reminders", "5 users"], featured: true },
  { name: "Scale", price: "$79", items: ["Multi-currency", "Unlimited users", "Priority support"] },
];

function PricingPage({ f }: { f: SiteFrame }) {
  return (
    <div className="px-10 pt-7 text-center">
      <p className="text-[26px] font-semibold tracking-[-0.02em]">Simple pricing for every team</p>
      <p className="mt-1 text-[14px] text-fg-2">14-day free trial. No card needed.</p>
      <div className="mt-6 grid grid-cols-3 gap-4 text-start">
        {plans.map((p) => (
          <div
            key={p.name}
            data-target={p.featured ? "plan-growth" : undefined}
            data-hl={p.featured && f.hl === "plan-growth"}
            className={cn("hl-target rounded-2xl border p-5", p.featured ? "border-info" : "border-line")}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold">{p.name}</span>
              {p.featured && <span className="rounded-full bg-info-wash px-2 py-0.5 text-[10.5px] font-medium text-info">Most popular</span>}
            </div>
            <p className="mt-2">
              <span className="text-[28px] font-semibold tracking-[-0.02em]">{p.price}</span>
              <span className="text-fg-3"> /mo</span>
            </p>
            <ul className="mt-3 space-y-1.5 text-[12.5px] text-fg-2">
              {p.items.map((i) => (
                <li key={i} className={cn("flex items-center gap-1.5", i === "Auto-reminders" && "font-medium text-fg")}>
                  <Check size={13} strokeWidth={2.25} className="text-info" />
                  {i}
                </li>
              ))}
            </ul>
            <span
              data-target={p.featured ? "growth-cta" : undefined}
              className={cn(
                "mt-4 block rounded-lg py-2 text-center text-[12.5px] font-semibold",
                p.featured ? "bg-info text-on-action" : "border border-line text-fg",
              )}
            >
              Start free trial
            </span>
          </div>
        ))}
      </div>
      {f.on("trial") && (
        <div className="call-page-in absolute inset-0 grid place-items-center call-scrim">
          <div className="call-pop w-[300px] rounded-2xl border border-line bg-canvas p-6 text-center shadow-lg">
            <span className="mx-auto grid size-10 place-items-center rounded-full bg-positive-wash text-positive">
              <Check size={20} strokeWidth={2.25} />
            </span>
            <p className="mt-3 text-[16px] font-semibold">Your trial has started</p>
            <p className="mt-1 text-[12.5px] text-fg-2">Welcome to Ledgerline, Hamza.</p>
            <span className="mt-4 inline-flex rounded-lg bg-info px-4 py-2 text-[12.5px] font-semibold text-on-action">Go to dashboard</span>
          </div>
        </div>
      )}
    </div>
  );
}
