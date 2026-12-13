import Image from "next/image";
import { Check, ChevronDown, Lock, Search, ShoppingBag, Star } from "lucide-react";
import { images, type ImageAsset } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Scene, SiteFrame } from "./types";

/*
 * Online store: Mariam wants light running earbuds on "Souq Lane" (a made-up store). Liyvio filters,
 * sorts and opens the best match, follows her into Arabic, and adds it to the cart.
 * Checkout always stays with the shopper.
 */
export const storeScene: Scene = {
  id: "store",
  domain: "souqlane.com",
  caller: { name: "Mariam", place: "Dubai", image: images.visitorStore.src },
  second: "ar",
  switchAt: 11.8,
  loop: 24.5,
  rest: 15.9,
  lines: [
    { who: "agent", at: 1.0, end: 3.2, text: "Hi, I'm Liyvio, Souq Lane's AI guide. What are you shopping for?" },
    { who: "caller", at: 3.5, end: 5.4, text: "Light wireless earbuds for running." },
    { who: "agent", at: 5.7, end: 8.3, text: "Let me filter to wireless and sort by weight." },
    { who: "agent", at: 8.8, end: 10.6, text: "Stride Air is the lightest, at 21 grams." },
    { who: "caller", at: 11.0, end: 13.0, lang: "ar", text: "هل هي مقاومة للعرق؟", tr: "Are they sweat-resistant?" },
    { who: "agent", at: 13.4, end: 15.8, lang: "ar", text: "نعم، مقاومة للعرق بمعيار IPX5.", tr: "Yes, they're IPX5 sweat-resistant." },
    { who: "caller", at: 16.3, end: 17.9, lang: "ar", text: "ممتاز، أضفها إلى السلة.", tr: "Great, add them to my cart." },
    { who: "agent", at: 19.4, end: 21.8, lang: "ar", text: "تمت الإضافة. الدفع يبقى بيدك دائمًا.", tr: "Added. Checkout always stays with you." },
  ],
  moves: [
    { at: 6.0, target: "filter-wireless", click: true },
    { at: 7.4, target: "sort", click: true },
    { at: 8.9, target: "product-stride" },
    { at: 9.6, target: "product-stride", click: true },
    { at: 13.6, target: "spec-ipx5" },
    { at: 18.1, target: "add-cart", click: true },
  ],
  highlights: [
    { from: 9.6, to: 10.4, target: "product-stride" },
    { from: 14.3, to: 16.3, target: "spec-ipx5" },
    { from: 19.0, to: 21.0, target: "cart" },
  ],
  actions: [
    { at: 0.6, text: "Call answered" },
    { at: 6.9, text: "Filtered to wireless" },
    { at: 8.3, text: "Sorted by weight" },
    { at: 10.5, text: "Opened Stride Air" },
    { at: 11.8, text: "Heard Arabic, switched language" },
    { at: 19.0, text: "Added to cart · checkout stays hers" },
    { at: 20.8, text: "Intent 81 · cart sent to HubSpot", positive: true },
  ],
  chapters: [
    { at: 0, label: "Answers instantly", desc: "Picks up the moment a shopper asks." },
    { at: 5.7, label: "Finds the right product", desc: "Filters, sorts and opens the best match." },
    { at: 11.0, label: "Switches to Arabic", desc: "Hears Arabic, carries on in Arabic." },
    { at: 16.3, label: "Fills the cart", desc: "Adds it to the cart; checkout stays theirs." },
  ],
  pages: [
    { at: 0, id: "shop", path: "/earbuds" },
    { at: 10.5, id: "product", path: "/earbuds/stride-air" },
  ],
  flags: { wireless: 6.9, sorted: 8.3, cart: 19.0 },
  Site,
};

type Product = { id: string; name: string; grams: number; price: number; img: ImageAsset; wireless: boolean };
const products: Product[] = [
  { id: "pulse", name: "Pulse Run", grams: 26, price: 159, img: images.headphonesWhite, wireless: true },
  { id: "echo", name: "Echo Pro", grams: 58, price: 349, img: images.headphonesCharcoal, wireless: true },
  { id: "stride", name: "Stride Air", grams: 21, price: 179, img: images.headphonesTeal, wireless: true },
  { id: "loop", name: "Loop Wired", grams: 18, price: 89, img: images.headphonesWhite, wireless: false },
  { id: "tempo", name: "Tempo Fit", grams: 29, price: 199, img: images.headphonesCharcoal, wireless: true },
  { id: "nova", name: "Nova ANC", grams: 52, price: 289, img: images.headphonesTeal, wireless: true },
];

function Site({ f }: { f: SiteFrame }) {
  return (
    <div className="flex h-full flex-col text-[13px]">
      <div className="flex h-14 shrink-0 items-center gap-6 border-b border-line-subtle px-7">
        <span className="text-[16px] font-semibold tracking-[-0.02em]">
          Souq<span className="text-chart-3">·</span>Lane
        </span>
        <span className="flex gap-4 text-fg-2">
          <span>New in</span>
          <span className="font-medium text-fg">Audio</span>
          <span>Sport</span>
          <span>Sale</span>
        </span>
        <span className="ms-auto flex h-8 w-[180px] items-center gap-2 rounded-full bg-sunken px-3 text-[12px] text-fg-3">
          <Search size={13} strokeWidth={2} />
          Search earbuds
        </span>
        <span data-target="cart" data-hl={f.hl === "cart"} className="hl-target relative grid size-8 place-items-center rounded-full">
          <ShoppingBag size={18} strokeWidth={1.75} />
          {f.on("cart") && (
            <span className="call-pop absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-chart-3 text-[10px] font-semibold text-on-action">1</span>
          )}
        </span>
      </div>
      <div key={f.page} className="call-page-in relative min-h-0 flex-1">
        {f.page === "shop" ? <ShopPage f={f} /> : <ProductPage f={f} />}
      </div>
    </div>
  );
}

function Checkbox({ on, label, target }: { on: boolean; label: string; target?: string }) {
  return (
    <span data-target={target} className="hl-target flex items-center gap-2 rounded-md py-1">
      <span className={cn("grid size-4 place-items-center rounded border transition-colors duration-200", on ? "border-fg bg-fg text-canvas" : "border-line-strong")}>
        {on && <Check size={11} strokeWidth={3} />}
      </span>
      {label}
    </span>
  );
}

function ShopPage({ f }: { f: SiteFrame }) {
  let list = f.on("wireless") ? products.filter((p) => p.wireless) : products;
  if (f.on("sorted")) list = [...list].sort((a, b) => a.grams - b.grams);
  return (
    <div className="flex h-full gap-6 px-7 pt-5">
      <aside className="w-[150px] shrink-0">
        <p className="text-[12px] text-fg-3">Audio / Earbuds</p>
        <p className="mt-1 text-[24px] font-semibold tracking-[-0.02em]">Earbuds</p>
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-fg-3">Type</p>
        <div className="mt-2 space-y-1">
          <Checkbox on={f.on("wireless")} label="Wireless" target="filter-wireless" />
          <Checkbox on={false} label="Wired" />
        </div>
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-fg-3">Sort by</p>
        <span data-target="sort" className="hl-target mt-2 flex h-8 items-center justify-between rounded-lg border border-line px-2.5 text-[12px]">
          {f.on("sorted") ? "Lightest first" : "Featured"}
          <ChevronDown size={13} strokeWidth={2} className="text-fg-3" />
        </span>
        <p className="mt-5 text-[12px] text-fg-3">{list.length} products</p>
      </aside>
      <div className="grid flex-1 grid-cols-3 content-start gap-3">
        {list.map((p) => (
          <div
            key={p.id}
            data-target={p.id === "stride" ? "product-stride" : undefined}
            data-hl={p.id === "stride" && f.hl === "product-stride"}
            className="hl-target rounded-xl border border-line-subtle p-2.5"
          >
            <div className="relative h-[104px] overflow-hidden rounded-lg bg-subtle">
              <Image src={p.img.src} alt="" width={200} height={200} sizes="200px" className="size-full object-cover" />
              {f.on("sorted") && p.id === "stride" && (
                <span className="absolute left-1.5 top-1.5 rounded-full bg-positive-wash px-1.5 py-0.5 text-[10px] font-medium text-positive">Lightest</span>
              )}
            </div>
            <p className="mt-2 font-medium">{p.name}</p>
            <p className="flex items-center justify-between text-[12px] text-fg-3">
              <span>{p.wireless ? `${p.grams} g · Wireless` : `${p.grams} g · Wired`}</span>
              <span className="font-semibold text-fg">AED {p.price}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductPage({ f }: { f: SiteFrame }) {
  const added = f.on("cart");
  return (
    <div className="grid h-full grid-cols-[300px_1fr] gap-8 px-8 pt-6">
      <div className="h-[330px] overflow-hidden rounded-2xl bg-subtle">
        <Image src={images.headphonesTeal.src} alt="" width={330} height={330} sizes="330px" className="size-full object-cover" />
      </div>
      <div>
        <p className="text-[12px] text-fg-3">Souq Lane Sport</p>
        <p className="mt-1 text-[26px] font-semibold tracking-[-0.02em]">Stride Air</p>
        <p className="mt-1 flex items-center gap-1.5 text-[12px] text-fg-2">
          <Star size={13} strokeWidth={0} className="fill-chart-3" /> 4.7 · 1,240 reviews
        </p>
        <p className="mt-3 text-[22px] font-semibold">AED 179</p>
        <dl className="mt-4 divide-y divide-line-subtle border-y border-line-subtle text-[12.5px]">
          <div className="flex justify-between py-2">
            <dt className="text-fg-3">Weight</dt>
            <dd>21 g per earbud</dd>
          </div>
          <div data-target="spec-ipx5" data-hl={f.hl === "spec-ipx5"} className="hl-target -mx-2 flex justify-between rounded-md px-2 py-2">
            <dt className="text-fg-3">Sweat</dt>
            <dd className="font-medium">IPX5 sweat resistant</dd>
          </div>
          <div className="flex justify-between py-2">
            <dt className="text-fg-3">Battery</dt>
            <dd>8 h, 32 h with case</dd>
          </div>
        </dl>
        <span
          data-target="add-cart"
          className={cn(
            "mt-5 flex h-10 items-center justify-center gap-2 rounded-xl text-[13px] font-semibold transition-colors duration-300",
            added ? "bg-positive-wash text-positive" : "bg-fg text-canvas",
          )}
        >
          {added && <Check size={15} strokeWidth={2.5} />}
          {added ? "Added to cart" : "Add to cart"}
        </span>
        <p className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-fg-3">
          <Lock size={11} strokeWidth={2} /> Checkout and payment stay with you.
        </p>
      </div>
    </div>
  );
}
