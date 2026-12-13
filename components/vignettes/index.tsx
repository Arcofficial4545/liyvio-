/**
 * Coded UI vignettes: small, static mock UIs shown inside cards. Clearly fictional sample data only.
 * They are decorative (cards mark their media panel aria-hidden) and always LTR, like the customer's site.
 */
import { Check, FileText, Globe, Lock, MousePointer2, Search, Upload } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ---------- small shared pieces ---------- */

export function ScoreRing({ value, size = 64, stroke = 6, label }: { value: number; size?: number; stroke?: number; label?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border-subtle)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(value / 100) * c} ${c}`}
        />
      </svg>
      <span className="absolute font-display text-[length:inherit] font-semibold tabular-nums text-fg" style={{ fontSize: size * 0.3 }}>
        {value}
      </span>
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}

function Frame({ children, className, url }: { children: ReactNode; className?: string; url?: string }) {
  return (
    <div className={cn("w-full overflow-hidden rounded-[10px] border border-line-subtle bg-surface text-left", className)} dir="ltr">
      {url !== undefined && (
        <div className="flex h-7 items-center gap-1.5 border-b border-line-subtle px-2.5">
          <span className="size-1.5 rounded-full bg-line-strong" />
          <span className="size-1.5 rounded-full bg-line-strong" />
          <span className="size-1.5 rounded-full bg-line-strong" />
          <span className="ms-2 flex h-4 flex-1 items-center gap-1 rounded bg-sunken px-1.5 font-mono text-[9px] text-fg-3">
            <Lock size={8} strokeWidth={2} />
            {url}
          </span>
        </div>
      )}
      {children}
    </div>
  );
}

function Tick({ className }: { className?: string }) {
  return <Check size={12} strokeWidth={2.5} className={cn("shrink-0 text-positive", className)} aria-hidden="true" />;
}

/* ---------- Step vignettes (home H3) ---------- */

export function LiveButtonVignette() {
  return (
    <span className="live-pill live-pill--compact pointer-events-none" aria-hidden="true">
      <span className="live-orb">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>Talk live</span>
      <span className="live-dot live-dot-sm" />
    </span>
  );
}

export function BrowserLoadingVignette() {
  return (
    <Frame url="ledgerline.app" className="max-w-[220px]">
      <div className="space-y-1.5 p-2.5">
        <div className="h-2 w-2/3 rounded bg-line-subtle" />
        <div className="h-2 w-1/2 rounded bg-line-subtle" />
        <div className="mt-2 h-1 overflow-hidden rounded bg-sunken">
          <div className="h-full w-3/5 bg-brand" style={{ animation: "bar-fill 2.4s var(--ease-out) infinite" }} />
        </div>
      </div>
    </Frame>
  );
}

export function WaveCursorVignette() {
  return (
    <div className="relative flex items-center gap-1" dir="ltr">
      {[10, 22, 30, 18, 26, 14, 20, 8].map((h, i) => (
        <span
          key={i}
          className="w-1 rounded-full bg-brand"
          style={{ height: h, animation: `wave 1.2s ease-in-out ${i * 0.1}s infinite`, transformOrigin: "center" }}
        />
      ))}
      <MousePointer2 size={20} strokeWidth={1.5} className="ms-4 fill-brand text-white" />
    </div>
  );
}

export function CrmRowVignette() {
  return (
    <Frame className="max-w-[230px]">
      <div className="flex items-center gap-2 p-2.5 text-[11px]">
        <span className="grid size-6 place-items-center rounded-full bg-action-subtle text-[10px] font-semibold text-on-action-subtle">HR</span>
        <span className="min-w-0 flex-1">
          <span className="block font-medium text-fg">Hamza R.</span>
          <span className="block text-fg-3">Score 88 · Summary</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-positive-wash px-1.5 py-0.5 text-[10px] font-medium text-positive">
          <Tick /> CRM
        </span>
      </div>
    </Frame>
  );
}

/* ---------- Stage vignettes (home H4) ---------- */

export function DiscoverVignette() {
  return (
    <div className="grid h-full w-full place-items-center p-6">
      <Frame url="ledgerline.app/features" className="max-w-[360px]">
        <div className="grid grid-cols-3 gap-2 p-3">
          {["Invoices", "Reminders", "Reports"].map((f, i) => (
            <div key={f} className={cn("rounded-md border p-2 text-[10px]", i === 1 ? "border-brand outline-2 outline-offset-2 outline-brand" : "border-line-subtle")}>
              <div className="mb-1.5 h-5 w-5 rounded bg-action-subtle" />
              <span className="font-medium text-fg">{f}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-line-subtle px-3 py-2 text-[11px] text-fg-2">
          <span className="font-medium text-fg">Liyvio:</span> Reminders chase late invoices for you. Want to see it?
        </div>
      </Frame>
    </div>
  );
}

export function EvaluateVignette() {
  return (
    <div className="grid h-full w-full place-items-center p-6">
      <Frame url="ledgerline.app/pricing" className="max-w-[360px]">
        <div className="grid grid-cols-3 gap-2 p-3 text-[10px]">
          {[
            ["Solo", "$9"],
            ["Team", "$29"],
            ["Business", "$79"],
          ].map(([plan, price], i) => (
            <div key={plan} className={cn("rounded-md border p-2", i === 1 ? "border-brand bg-action-subtle" : "border-line-subtle")}>
              <span className="block font-medium text-fg">{plan}</span>
              <span className="font-display text-sm font-semibold text-fg tabular-nums">{price}</span>
              <span className="block text-fg-3">{i === 1 ? "up to 10 people" : "per month"}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-line-subtle px-3 py-2 text-[11px] text-fg-2">
          <span className="font-medium text-fg">Liyvio:</span> For a team of five, Team covers you.
        </div>
      </Frame>
    </div>
  );
}

export function GetStartedVignette() {
  return (
    <div className="grid h-full w-full place-items-center p-6">
      <Frame url="ledgerline.app/setup" className="max-w-[360px]">
        <ul className="space-y-2 p-3 text-[11px]">
          {[
            ["Add your company details", true],
            ["Import clients from CSV", true],
            ["Send your first invoice", false],
          ].map(([label, done]) => (
            <li key={label as string} className="flex items-center gap-2">
              <span className={cn("grid size-4 place-items-center rounded-full border", done ? "border-positive bg-positive-wash" : "border-brand")}>
                {done ? <Tick className="size-2.5" /> : <span className="size-1.5 rounded-full bg-brand" />}
              </span>
              <span className={done ? "text-fg-3 line-through" : "font-medium text-fg"}>{label as string}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-line-subtle px-3 py-2 text-[11px] text-fg-2">
          <span className="font-medium text-fg">Liyvio:</span> Last step. I&apos;ll fill in the invoice with you.
        </div>
      </Frame>
    </div>
  );
}

/* ---------- Setup vignettes (home H5, product) ---------- */

export function CrawlVignette() {
  return (
    <div className="w-full max-w-[340px] space-y-3 p-5" dir="ltr">
      <div className="flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-[12px]">
        <Globe size={14} strokeWidth={1.75} className="text-fg-3" />
        <span className="text-fg">northfield.edu</span>
      </div>
      <div className="rounded-lg bg-sunken p-3 font-mono text-[11px] leading-5 text-fg-2">
        <p>→ found /courses</p>
        <p>→ found /fees</p>
        <p>→ found /admissions</p>
        <p className="text-fg">
          42 pages read <span className="text-positive">✓</span>
        </p>
      </div>
    </div>
  );
}

export function ReviewVignette() {
  const rows = [
    ["Overview", "keep"],
    ["Fee deadlines", "edit"],
    ["Old 2019 news", "remove"],
    ["Admissions FAQ", "keep"],
  ] as const;
  return (
    <div className="w-full max-w-[340px] p-5" dir="ltr">
      <div className="overflow-hidden rounded-lg border border-line-subtle bg-surface">
        {rows.map(([label, state]) => (
          <div key={label} className="flex items-center justify-between border-b border-line-subtle px-3 py-2 text-[12px] last:border-0">
            <span className={state === "remove" ? "text-fg-3 line-through" : "text-fg"}>{label}</span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-medium",
                state === "keep" && "bg-positive-wash text-positive",
                state === "edit" && "bg-action-subtle text-on-action-subtle",
                state === "remove" && "bg-negative-wash text-negative",
              )}
            >
              {state === "keep" ? "Keep" : state === "edit" ? "Edit" : "Remove"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DocsVignette() {
  return (
    <div className="w-full max-w-[340px] space-y-2 p-5" dir="ltr">
      {[
        ["Prospectus.pdf", "Indexed", true],
        ["Fee-policy.pdf", "Indexing…", false],
        ["Admissions-FAQ.docx", "Indexed", true],
      ].map(([name, status, done]) => (
        <div key={name as string} className="flex items-center gap-2 rounded-lg border border-line-subtle bg-surface px-3 py-2 text-[12px]">
          <FileText size={14} strokeWidth={1.75} className="text-fg-3" />
          <span className="min-w-0 flex-1 truncate text-fg">{name as string}</span>
          <span className={cn("inline-flex items-center gap-1 text-[11px]", done ? "text-positive" : "text-fg-3")}>
            {status as string}
            {done ? <Tick /> : <span className="size-3 rounded-full border-2 border-line border-t-brand" style={{ animation: "spin 0.9s linear infinite" }} />}
          </span>
        </div>
      ))}
      <div className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-line px-3 py-2 text-[11px] text-fg-3">
        <Upload size={12} strokeWidth={1.75} /> Drop PDFs, FAQs or pricing sheets
      </div>
    </div>
  );
}

/* ---------- Leads & insights vignettes (home H8, product) ---------- */

export function LeadScoreVignette() {
  return (
    <div className="w-full p-5" dir="ltr">
      <div className="rounded-xl border border-line-subtle bg-surface p-4">
        <div className="flex items-center gap-4">
          <ScoreRing value={88} size={64} />
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-semibold text-fg">Hamza R. · Ledgerline trial</p>
            <p className="mt-0.5 text-[12px] text-fg-3">Today, 14:32 · English</p>
          </div>
          <span className="badge badge-positive">High</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {["Asked about pricing", "Explored Reports", "7m 40s session"].map((s) => (
            <span key={s} className="chip h-6 text-[11px]">
              {s}
            </span>
          ))}
        </div>
        <p className="mt-4 border-t border-line-subtle pt-3 text-[12px] leading-5 text-fg-2">
          <span className="font-medium text-fg">Summary:</span> Runs a five-person agency. Wants automatic reminders and the Team plan.
        </p>
      </div>
    </div>
  );
}

export function CrmSyncVignette() {
  return (
    <div className="w-full p-5" dir="ltr">
      <div className="mb-3 flex items-center gap-2 text-[12px] font-medium text-fg-2">
        <span className="rounded-md border border-line-subtle bg-surface px-2 py-1">HubSpot</span>
        <span className="rounded-md border border-line-subtle bg-surface px-2 py-1">Salesforce</span>
      </div>
      <ul className="overflow-hidden rounded-xl border border-line-subtle bg-surface">
        {["Contact created", "Summary attached", "Score: 88"].map((row) => (
          <li key={row} className="flex items-center justify-between border-b border-line-subtle px-3 py-2.5 text-[12px] last:border-0">
            <span className="text-fg">{row}</span>
            <Tick />
          </li>
        ))}
      </ul>
      <p className="mt-3 font-mono text-[11px] text-fg-3">4s after the call</p>
    </div>
  );
}

export function CoachingVignette() {
  return (
    <div className="w-full p-5" dir="ltr">
      <div className="rounded-xl border border-line-subtle bg-surface p-4">
        <p className="t-eyebrow text-[10px]">Insight</p>
        <p className="mt-2 text-[13px] leading-5 text-fg">
          14 visitors asked what a &lsquo;fee voucher&rsquo; is → Add a one-line explanation to your Fees page.
        </p>
        <span className="btn btn-secondary btn-sm pointer-events-none mt-4 h-8 px-3 text-[12px]">Apply to knowledge base</span>
      </div>
    </div>
  );
}

export function TopQuestionsVignette() {
  const rows = [
    ["When is the fee deadline?", 42],
    ["How do I enrol?", 31],
    ["Is there a discount?", 18],
    ["Can I pay in parts?", 11],
  ] as const;
  return (
    <ol className="w-full space-y-2 p-5" dir="ltr">
      {rows.map(([q, n], i) => (
        <li key={q} className="flex items-center gap-3 rounded-lg border border-line-subtle bg-surface px-3 py-2 text-[12px]">
          <span className="font-mono text-fg-3">{String(i + 1).padStart(2, "0")}</span>
          <span className="min-w-0 flex-1 truncate text-fg">{q}</span>
          <span className="tabular-nums font-medium text-fg-2">{n}</span>
        </li>
      ))}
    </ol>
  );
}

export function DropOffVignette() {
  const bars = [
    ["Home", 92],
    ["Courses", 74],
    ["Fees", 58],
    ["Enrol", 36],
    ["Done", 28],
  ] as const;
  return (
    <div className="w-full p-5" dir="ltr">
      <svg viewBox="0 0 180 120" className="h-auto w-full" role="img" aria-label="Sample chart: share of sessions still active at each step">
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="0" x2="180" y1={10 + i * 30} y2={10 + i * 30} stroke="var(--chart-grid)" strokeWidth="1" />
        ))}
        {bars.map(([label, v], i) => (
          <g key={label}>
            <rect x={6 + i * 35} y={100 - v} width="24" height={v} rx="4" fill="var(--chart-1)" />
            <text x={18 + i * 35} y="114" textAnchor="middle" fontSize="8" fill="var(--text-tertiary)">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ---------- Misc ---------- */

export function SearchVignette({ query = "Data Structures" }: { query?: string }) {
  return (
    <div className="flex h-9 w-full max-w-[280px] items-center gap-2 rounded-lg border border-brand bg-surface px-3 text-[12px]" dir="ltr">
      <Search size={14} strokeWidth={1.75} className="text-fg-3" />
      <span className="text-fg">{query}</span>
      <span className="h-4 w-px bg-fg" style={{ animation: "caret 1s steps(1) infinite" }} />
    </div>
  );
}
