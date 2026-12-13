"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Badge, Ph } from "@/components/ui/primitives";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { LAUNCH_STAGE, pricing, type Plan } from "@/config/site";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Billing = "monthly" | "annual";
type Currency = "usd" | "pkr";

/** Every price is a [[placeholder]] until the team validates cost per minute. */
function formatPrice(usd: number, billing: Billing, currency: Currency) {
  const monthly = billing === "annual" ? usd * (1 - pricing.annualDiscount) : usd;
  if (currency === "pkr") return `[[PKR ${(Math.round((monthly * pricing.pkrRate) / 10) * 10).toLocaleString("en-US")}]]`;
  return `[[$${Number.isInteger(monthly) ? monthly : monthly.toFixed(2)}]]`;
}

function PricingCard({ plan, billing, currency }: { plan: Plan; billing: Billing; currency: Currency }) {
  const featured = plan.featured;
  const free = plan.priceUsd === 0;
  const custom = plan.priceUsd === null;
  const cta =
    plan.id === "pilot"
      ? { label: LAUNCH_STAGE === "pilot" ? "Join the pilot" : "Start free", href: "/signup?plan=pilot", variant: "primary" as const }
      : custom
        ? { label: "Talk to us", href: "/contact?topic=enterprise", variant: "secondary" as const }
        : { label: `Choose ${plan.name}`, href: `/signup?plan=${plan.id}`, variant: featured ? ("primary" as const) : ("secondary" as const) };

  return (
    <div
      className={cn(
        "card relative h-full",
        featured && "surface-emphasis border-line-emphasis bg-emphasis text-on-emphasis dark:bg-emphasis",
      )}
      data-reveal
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold">{plan.name}</h3>
        {featured && <Badge tone="new">Most popular</Badge>}
      </div>
      <p className={cn("mt-1 text-sm leading-5", featured ? "text-on-emphasis-2" : "text-fg-2")}>{plan.audience}</p>
      <p className="mt-6 flex items-baseline gap-1">
        {free ? (
          <span className="font-display text-[48px] font-semibold leading-none tracking-[-0.03em]">Free</span>
        ) : custom ? (
          <span className="font-display text-[48px] font-semibold leading-none tracking-[-0.03em]">Custom</span>
        ) : (
          <>
            <span className="font-display text-[40px] font-semibold leading-none tracking-[-0.03em] tabular-nums md:text-[44px]">
              <Ph>{formatPrice(plan.priceUsd!, billing, currency)}</Ph>
            </span>
            <span className={cn("text-[15px]", featured ? "text-on-emphasis-2" : "text-fg-3")}>/mo</span>
          </>
        )}
      </p>
      <p className={cn("mt-2 min-h-5 text-[13px]", featured ? "text-on-emphasis-2" : "text-fg-3")}>
        {free
          ? LAUNCH_STAGE === "pilot"
            ? "Free during the pilot. No card needed."
            : "No card needed."
          : custom
            ? "Volume pricing, invoiced in USD or PKR."
            : billing === "annual"
              ? `Billed yearly${currency === "pkr" ? ", approximate PKR" : ""}.`
              : `Billed monthly${currency === "pkr" ? ", approximate PKR" : ""}.`}
      </p>
      <ButtonLink href={cta.href} variant={cta.variant} className="mt-6 w-full justify-between" trackEvent="cta_primary_click" trackProps={{ location: `pricing-${plan.id}` }}>
        {cta.label}
      </ButtonLink>
      <hr className={cn("my-6 border-t", featured ? "border-line-emphasis" : "border-line-subtle")} />
      <ul className="space-y-3 text-[15px] leading-6">
        {plan.highlights.map((h) => (
          <li key={h} className="flex gap-3">
            <Check size={16} strokeWidth={2} className={cn("mt-1 shrink-0", featured ? "text-brand" : "text-positive")} aria-hidden="true" />
            <span>
              <Ph>{h}</Ph>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [currency, setCurrency] = useState<Currency>("usd");

  return (
    <div>
      <div className="mb-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <SegmentedControl<Billing>
          label="Billing period"
          value={billing}
          onChange={(v) => {
            setBilling(v);
            track("pricing_toggle", { toggle: "billing", value: v });
          }}
          items={[
            { value: "monthly", label: "Monthly" },
            {
              value: "annual",
              label: (
                <span className="inline-flex items-center gap-1.5">
                  Annual <Badge tone="new"><Ph>[[−20%]]</Ph></Badge>
                </span>
              ),
            },
          ]}
        />
        <SegmentedControl<Currency>
          label="Currency"
          value={currency}
          onChange={(v) => {
            setCurrency(v);
            track("pricing_toggle", { toggle: "currency", value: v });
          }}
          items={[
            { value: "usd", label: "USD" },
            { value: "pkr", label: "PKR" },
          ]}
        />
      </div>
      {currency === "pkr" && (
        <p className="-mt-6 mb-8 text-center text-xs text-fg-3">
          PKR prices are approximate, at <Ph>{`[[${pricing.pkrRate}]]`}</Ph> PKR per USD.
        </p>
      )}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {pricing.plans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} billing={billing} currency={currency} />
        ))}
      </div>
    </div>
  );
}
