import Image from "next/image";
import { Check, ChevronDown, ShoppingCart } from "lucide-react";
import { images, type ImageAsset } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Scene } from "../types";

/* Fictional "Souq Lane" store, headphones category. Liyvio speaks Arabic (Beta); checkout stays with the shopper. */

type S = {
  wireless: boolean;
  price: number;
  sortOpen: boolean;
  sort: "Featured" | "Lightest first";
  compare: string[];
  drawer: boolean;
  cart: number;
  toast: boolean;
};

type Product = { id: string; name: string; price: number; grams: number; ip: string; wireless: boolean; img: ImageAsset };
const all: Product[] = [
  { id: "echo", name: "Echo Pro", price: 349, grams: 48, ip: "IPX4", wireless: true, img: images.headphonesCharcoal },
  { id: "stride", name: "Stride Air", price: 179, grams: 21, ip: "IPX5", wireless: true, img: images.headphonesTeal },
  { id: "loop", name: "Loop Wired", price: 89, grams: 18, ip: "IPX2", wireless: false, img: images.headphonesWhite },
  { id: "tempo", name: "Tempo Fit", price: 199, grams: 29, ip: "IPX4", wireless: true, img: images.headphonesWhite },
  { id: "nova", name: "Nova ANC", price: 289, grams: 54, ip: "IPX4", wireless: true, img: images.headphonesCharcoal },
  { id: "pulse", name: "Pulse Run", price: 159, grams: 26, ip: "IPX4", wireless: true, img: images.headphonesCharcoal },
];

const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

function product(t: number): S {
  const drag = Math.min(1, Math.max(0, (t - 3.9) / 0.8));
  return {
    wireless: t >= 3.2,
    price: Math.round(500 - 300 * easeInOut(drag)),
    sortOpen: t >= 5.3 && t < 6.05,
    sort: t >= 5.8 ? "Lightest first" : "Featured",
    compare: t >= 7.1 ? ["stride", "pulse"] : t >= 6.6 ? ["stride"] : [],
    drawer: t >= 7.1,
    cart: t >= 11.6 ? 1 : 0,
    toast: t >= 11.6 && t < 14.4,
  };
}

function Store({ s }: { s: S }) {
  let list = all.filter((p) => (!s.wireless || p.wireless) && p.price <= s.price);
  if (s.sort === "Lightest first") list = [...list].sort((a, b) => a.grams - b.grams);
  const compared = all.filter((p) => s.compare.includes(p.id));
  const pct = ((s.price - 50) / 450) * 100;

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-canvas text-[13px] text-fg">
      <header className="flex h-14 shrink-0 items-center gap-6 border-b border-line-subtle bg-surface px-6">
        <span className="font-semibold tracking-tight">Souq Lane</span>
        <span className="text-fg-2">Audio</span>
        <span className="text-fg-2">Wearables</span>
        <span className="text-fg-2">Deals</span>
        <span data-target="cart" className="relative ms-auto grid size-9 place-items-center rounded-full border border-line-subtle">
          <ShoppingCart size={16} strokeWidth={1.75} />
          {s.cart > 0 && (
            <span className="absolute -end-1 -top-1 grid size-4 place-items-center rounded-full bg-action text-[10px] font-semibold text-on-action" style={{ animation: "pop-in 240ms var(--ease-out)" }}>
              {s.cart}
            </span>
          )}
        </span>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="w-[190px] shrink-0 space-y-5 border-e border-line-subtle p-5">
          <div>
            <p className="t-eyebrow text-[10px]">Type</p>
            {["Wireless", "Wired"].map((f) => {
              const on = f === "Wireless" && s.wireless;
              return (
                <p key={f} data-target={f === "Wireless" ? "filter-wireless" : undefined} className="mt-2 flex items-center gap-2">
                  <span className={cn("grid size-4 place-items-center rounded border", on ? "border-brand bg-brand text-white" : "border-line")}>
                    {on && <Check size={11} strokeWidth={3} />}
                  </span>
                  {f}
                </p>
              );
            })}
          </div>
          <div>
            <p className="t-eyebrow text-[10px]">Max price</p>
            <div className="relative mt-4 h-1 rounded-full bg-sunken">
              <div className="absolute inset-y-0 start-0 rounded-full bg-brand" style={{ width: `${pct}%` }} />
              <span
                data-target="price-thumb"
                className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-surface"
                style={{ left: `${pct}%` }}
              />
            </div>
            <p className="mt-3 tabular-nums text-fg-2">Up to AED {s.price}</p>
          </div>
        </aside>

        <div className="min-w-0 flex-1 p-5">
          <div className="flex items-center justify-between">
            <p>
              <span className="font-semibold">Running headphones</span> <span className="text-fg-3">· {list.length} results</span>
            </p>
            <div className="relative">
              <span data-target="sort" className="flex h-8 items-center gap-2 rounded-md border border-line bg-surface px-2.5">
                Sort: {s.sort}
                <ChevronDown size={14} strokeWidth={1.75} />
              </span>
              {s.sortOpen && (
                <div className="absolute end-0 top-9 z-10 w-40 rounded-lg border border-line-subtle bg-raised p-1 shadow-[var(--shadow-lg)]">
                  {["Featured", "Price: low to high", "Lightest first"].map((o) => (
                    <p key={o} data-target={o === "Lightest first" ? "sort-lightest" : undefined} className="rounded px-2 py-1.5 text-fg-2">
                      {o}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
          <ul className="mt-4 grid grid-cols-3 gap-3">
            {list.map((p) => {
              const inCompare = s.compare.includes(p.id);
              return (
                <li key={p.id} className="rounded-xl border border-line-subtle bg-surface p-2.5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-subtle">
                    <Image src={p.img.src} alt="" fill sizes="180px" className="object-cover" />
                  </div>
                  <p className="mt-2 font-medium">{p.name}</p>
                  <p className="text-[12px] text-fg-3">
                    {p.grams} g · {p.ip}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="font-semibold tabular-nums">AED {p.price}</span>
                    <span data-target={`compare-${p.id}`} className="flex items-center gap-1 text-[11px] text-fg-2">
                      <span className={cn("grid size-3.5 place-items-center rounded-sm border", inCompare ? "border-brand bg-brand text-white" : "border-line")}>
                        {inCompare && <Check size={9} strokeWidth={3} />}
                      </span>
                      Compare
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {s.drawer && (
        <div className="absolute inset-x-0 bottom-0 border-t border-line bg-raised px-6 py-4 shadow-[var(--shadow-lg)]" style={{ animation: "rise-in 320ms var(--ease-out)" }}>
          <div className="flex items-stretch gap-4">
            {compared.map((p) => (
              <div key={p.id} data-target={`drawer-${p.id}`} className="flex flex-1 items-center gap-3 rounded-xl border border-line-subtle bg-surface p-3">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-subtle">
                  <Image src={p.img.src} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{p.name}</span>
                  <span className="block text-[12px] text-fg-3">
                    {p.grams} g · {p.ip} · AED {p.price}
                  </span>
                </span>
                {p.id === "stride" && (
                  <span data-target="add-cart" className="rounded-md bg-action px-3 py-1.5 text-[12px] font-medium text-on-action">
                    Add to cart
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {s.toast && (
        <div className="absolute end-5 top-16 flex items-center gap-2 rounded-xl bg-raised px-3.5 py-2.5 font-medium shadow-[var(--shadow-lg)]" style={{ animation: "toast-in 240ms var(--ease-out)" }}>
          <Check size={14} strokeWidth={2.5} className="text-positive" />
          Added to cart
        </div>
      )}
    </div>
  );
}

// i18n-review: Arabic lines need a native-speaker review before launch.
export const storeScene: Scene<S> = {
  id: "store",
  language: "ar",
  kind: "Online store",
  langLabel: "العربية",
  beta: true,
  visitor: { name: "Mariam", photo: images.visitorStore },
  description:
    "A shopper asks in Arabic for light wireless running headphones under 200 dirhams. Liyvio filters, sorts and compares two pairs, then adds one to the cart. Checkout stays with the shopper.",
  duration: 17,
  lines: [
    { at: 0.8, who: "visitor", dur: 1.8, text: "أبحث عن سماعات لاسلكية للجري بأقل من 200 درهم.", en: "I'm looking for wireless running headphones under 200 dirhams." },
    { at: 2.6, who: "liyvio", dur: 1.6, text: "بكل سرور! سأعرض لك الخيارات المناسبة الآن.", en: "With pleasure! I'll show you the right options now." },
    { at: 8.4, who: "liyvio", dur: 1.8, text: "هذه الأخف وزنًا ومقاومة للعرق — 179 درهمًا.", en: "This one is the lightest and sweat-resistant — 179 dirhams." },
    { at: 10.4, who: "visitor", dur: 1.0, text: "أضفها إلى السلة من فضلك.", en: "Add it to the cart, please." },
  ],
  thinks: [
    [2.2, 0.4],
    [11.4, 0.2],
  ],
  moves: [
    { at: 3.2, target: "filter-wireless", click: true, chip: "click · Wireless", log: "click · Wireless" },
    { at: 3.9, target: "price-thumb" },
    { at: 4.7, target: "price-thumb", chip: "drag · Max AED 200", log: "drag · Price to AED 200" },
    { at: 5.3, target: "sort", click: true, chip: "open · Sort" },
    { at: 5.8, target: "sort-lightest", click: true, chip: 'select · "Lightest first"', log: 'select · "Lightest first"' },
    { at: 6.6, target: "compare-stride", click: true, chip: "compare · Stride Air" },
    { at: 7.1, target: "compare-pulse", click: true, chip: "compare · Pulse Run", log: "compare · 2 products" },
    { at: 8.8, target: "drawer-stride", chip: "show · Stride Air · 21 g" },
    { at: 11.6, target: "add-cart", click: true, chip: "click · Add to cart", log: "click · Add to cart" },
  ],
  notes: [{ at: 12.2, text: "Checkout stays with the customer", guard: true }],
  outcomesAt: 13.6,
  outcomes: [
    { kind: "value", title: "Cart value", value: "AED 179" },
    { kind: "score", title: "Intent", score: 81, label: "High" },
    { kind: "insight", text: "Shoppers keep asking about sweat resistance → add it to product pages" },
  ],
  product,
  url: () => "souqlane.store/audio/running",
  Product: Store,
};
