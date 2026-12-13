/** More coded vignettes for the product and solutions pages. Fictional sample data only. */
import Image from "next/image";
import { Ban, Check, ChevronRight, Download, FileText, Lock, PackageCheck, Scale, ShoppingCart, UserRound } from "lucide-react";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

function Box({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("w-full rounded-xl border border-line-subtle bg-surface text-left", className)} dir="ltr">
      {children}
    </div>
  );
}

const Tick = () => <Check size={12} strokeWidth={2.5} className="shrink-0 text-positive" aria-hidden="true" />;

export function TranscriptVignette() {
  return (
    <div className="w-full max-w-[380px] space-y-3 p-5" dir="ltr">
      {[
        ["Visitor", "00:04", "Can I see how reports work for a team?"],
        ["Liyvio", "00:06", "Sure. Opening Reports now, then I'll filter it to your team."],
      ].map(([who, ts, text]) => (
        <Box key={ts} className="p-3">
          <p className="flex items-center gap-2 text-[11px] text-fg-3">
            <span className="font-medium text-fg-2">{who}</span>
            <span className="font-mono">{ts}</span>
          </p>
          <p className="mt-1 text-[13px] leading-5 text-fg">{text}</p>
        </Box>
      ))}
      <p className="font-mono text-[11px] text-fg-3">
        → click · Reports <span className="text-positive">✓</span>
      </p>
    </div>
  );
}

export function SourcedAnswerVignette() {
  return (
    <div className="w-full max-w-[340px] p-5" dir="ltr">
      <Box className="p-4">
        <p className="text-[12px] text-fg-3">Visitor asked</p>
        <p className="mt-1 text-[13px] font-medium text-fg">Is there a discount for students?</p>
        <p className="mt-3 text-[12px] text-fg-3">Liyvio answered</p>
        <p className="mt-1 text-[13px] leading-5 text-fg">Yes, 20% off with a valid student card.</p>
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-sunken px-2 py-1 font-mono text-[11px] text-fg-2">
          <FileText size={12} strokeWidth={1.75} /> Source: Fee-policy.pdf · p. 2
        </p>
      </Box>
    </div>
  );
}

export function LanguagesVignette() {
  // i18n-review
  return (
    <div className="w-full max-w-[400px] space-y-2.5 p-5">
      <Box className="px-4 py-3 text-[15px] text-fg">Show me how to enrol in a course.</Box>
      <Box className="px-4 py-3">
        <p lang="ur" dir="rtl" className="font-urdu text-[17px] leading-[2] text-fg">
          مجھے دکھائیں کہ کورس میں داخلہ کیسے لیتے ہیں۔
        </p>
      </Box>
      <Box className="flex items-center justify-between px-4 py-3">
        <span className="badge badge-beta">Beta</span>
        <p lang="ar" dir="rtl" className="font-arabic text-[16px] text-fg">
          أرني كيف أسجّل في دورة.
        </p>
      </Box>
    </div>
  );
}

export function SiteStaysVignette() {
  return (
    <div className="w-full max-w-[320px] p-5" dir="ltr">
      <Box className="overflow-hidden">
        <div className="flex h-7 items-center gap-1.5 border-b border-line-subtle px-2.5 font-mono text-[9px] text-fg-3">
          <Lock size={9} /> portal.northfield.edu/fees
        </div>
        <div className="space-y-1.5 p-3 text-[12px]">
          <p className="font-semibold text-fg">Fee vouchers</p>
          <p className="text-fg-2">Spring semester · Due 15 February</p>
          <p className="mt-2 inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-fg">
            <Download size={11} /> Download voucher
          </p>
        </div>
      </Box>
      <p className="mt-3 flex items-center gap-2 text-[12px] text-fg-2">
        <span className="chip h-6 text-[11px]">Site: English</span>
        <ChevronRight size={12} />
        <span className="chip h-6 text-[11px]">
          Explained in <span lang="ur" dir="rtl" className="font-arabic">اردو</span>
        </span>
      </p>
    </div>
  );
}

export function AllowListVignette() {
  const rows = [
    ["Open pages and menus", true],
    ["Search, filter and compare", true],
    ["Add to cart", true],
    ["Enter payment details", false],
    ["Type passwords", false],
    ["Delete data", false],
  ] as const;
  return (
    <div className="w-full max-w-[360px] p-5" dir="ltr">
      <Box className="overflow-hidden">
        {rows.map(([label, ok]) => (
          <div key={label} className="flex items-center justify-between border-b border-line-subtle px-3 py-2 text-[12px] last:border-0">
            <span className={ok ? "text-fg" : "text-fg-2"}>{label}</span>
            {ok ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-positive">
                <Check size={12} strokeWidth={2.5} /> Allowed
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-negative">
                <Ban size={12} strokeWidth={2} /> Blocked
              </span>
            )}
          </div>
        ))}
      </Box>
    </div>
  );
}

export function HandoffVignette() {
  return (
    <div className="w-full max-w-[320px] space-y-2.5 p-5" dir="ltr">
      <Box className="p-3 text-[13px] text-fg">Can I talk to a real person?</Box>
      <Box className="p-3 text-[13px] leading-5 text-fg">
        Of course. I&apos;ve sent your question to the admissions team. They&apos;ll email you today.
      </Box>
      <p className="flex items-center gap-2 font-mono text-[11px] text-fg-2">
        <UserRound size={12} /> handoff · admissions@ <Tick />
      </p>
    </div>
  );
}

/* ---------- Store ---------- */

export function RecommendVignette() {
  const items = [
    { name: "Stride Air", price: 179, note: "Lightest · IPX5", img: images.headphonesTeal },
    { name: "Pulse Run", price: 159, note: "26 g · IPX4", img: images.headphonesCharcoal },
  ];
  return (
    <div className="w-full max-w-[360px] space-y-2.5 p-5" dir="ltr">
      <p className="text-[12px] text-fg-2">“Light and sweat-proof, under AED 200”</p>
      {items.map((p, i) => (
        <Box key={p.name} className={cn("flex items-center gap-3 p-2.5", i === 0 && "border-brand")}>
          <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-subtle">
            <Image src={p.img.src} alt="" fill sizes="44px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1 text-[12px]">
            <span className="block font-medium text-fg">{p.name}</span>
            <span className="text-fg-3">{p.note}</span>
          </span>
          <span className="text-[12px] font-semibold tabular-nums text-fg">AED {p.price}</span>
        </Box>
      ))}
    </div>
  );
}

export function CompareVignette() {
  const rows = [
    ["Weight", "21 g", "26 g"],
    ["Sweat", "IPX5", "IPX4"],
    ["Price", "AED 179", "AED 159"],
  ];
  return (
    <div className="w-full max-w-[340px] p-5" dir="ltr">
      <Box className="overflow-hidden text-[12px]">
        <div className="grid grid-cols-3 border-b border-line-subtle bg-subtle px-3 py-2 font-medium text-fg">
          <span className="inline-flex items-center gap-1 text-fg-3">
            <Scale size={12} /> Compare
          </span>
          <span>Stride Air</span>
          <span>Pulse Run</span>
        </div>
        {rows.map(([k, a, b]) => (
          <div key={k} className="grid grid-cols-3 border-b border-line-subtle px-3 py-2 last:border-0">
            <span className="text-fg-3">{k}</span>
            <span className="font-medium text-fg">{a}</span>
            <span className="text-fg-2">{b}</span>
          </div>
        ))}
      </Box>
    </div>
  );
}

export function CartVignette() {
  return (
    <div className="w-full max-w-[320px] space-y-2.5 p-5" dir="ltr">
      <Box className="flex items-center gap-3 p-3 text-[12px]">
        <ShoppingCart size={16} strokeWidth={1.75} className="text-fg-2" />
        <span className="flex-1 text-fg">Stride Air added to cart</span>
        <Tick />
      </Box>
      <p className="inline-flex items-center gap-1.5 rounded-md bg-warning-wash px-2 py-1 font-mono text-[11px] text-warning">
        <Lock size={11} /> Checkout stays with the customer
      </p>
    </div>
  );
}

export function OrderHelpVignette() {
  return (
    <div className="w-full max-w-[340px] p-5" dir="ltr">
      <Box className="p-4 text-[12px]">
        <p className="flex items-center gap-2 font-medium text-fg">
          <PackageCheck size={14} strokeWidth={1.75} /> Delivery &amp; returns
        </p>
        <ul className="mt-3 space-y-2 text-fg-2">
          <li className="rounded-md border border-brand px-2 py-1.5 text-fg">Dubai: next-day delivery</li>
          <li className="px-2">Free returns within 14 days</li>
          <li className="px-2">Track an order</li>
        </ul>
      </Box>
    </div>
  );
}

/* ---------- Education ---------- */

export function VoucherVignette() {
  return (
    <div className="w-full max-w-[320px] p-5" dir="ltr">
      <Box className="p-4 text-[12px]">
        <p className="font-medium text-fg">Spring fee voucher</p>
        <p className="mt-1 text-fg-2">Due 15 February · PKR 98,500</p>
        <p data-highlighted="true" className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 font-medium text-fg outline-2 outline-offset-2 outline-brand">
          <Download size={12} /> Download fee voucher
        </p>
      </Box>
    </div>
  );
}

export function LmsVignette() {
  return (
    <div className="w-full max-w-[340px] p-5" dir="ltr">
      <Box className="overflow-hidden text-[12px]">
        <p className="border-b border-line-subtle px-3 py-2 font-medium text-fg">CS-201 · Data Structures</p>
        {[
          ["Assignment 2: Linked lists", "Due Fri"],
          ["Week 3 slides", "PDF"],
          ["Quiz 1", "Opens Mon"],
        ].map(([a, b], i) => (
          <p key={a} className={cn("flex justify-between px-3 py-2", i === 0 && "bg-action-subtle text-on-action-subtle")}>
            <span>{a}</span>
            <span className="text-fg-3">{b}</span>
          </p>
        ))}
      </Box>
    </div>
  );
}

export function UrduExplainVignette() {
  // i18n-review
  return (
    <div className="w-full max-w-[360px] p-5">
      <Box className="p-4">
        <p className="text-[11px] text-fg-3" dir="ltr">
          Liyvio · 00:12
        </p>
        <p lang="ur" dir="rtl" className="mt-1 font-urdu text-[16px] leading-[2] text-fg">
          فیس واؤچر ڈاؤن لوڈ کر کے کسی بھی بینک میں جمع کروا دیں۔
        </p>
        <p className="text-[12px] text-fg-3" dir="ltr">
          Download the fee voucher and pay it at any bank.
        </p>
      </Box>
    </div>
  );
}
