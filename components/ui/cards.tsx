import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import type { ImageAsset } from "@/lib/images";
import { cn } from "@/lib/utils";
import { Badge, CheckMark, Chip } from "./primitives";
import { ArrowRight } from "lucide-react";

/* FeatureCard: icon tile → title → body → optional ghost link. */
export function FeatureCard({
  icon,
  title,
  children,
  href,
  linkLabel,
  className,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("card h-full", href && "card-interactive", className)} data-reveal>
      <span className="icon-tile" aria-hidden="true">
        {icon}
      </span>
      <h3 className="t-card-title mt-5 text-fg">
        {href ? (
          <Link href={href} className="stretched-link">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <div className="mt-2 text-[15px] leading-6 text-fg-2">{children}</div>
      {href && linkLabel && (
        <span className="link-ghost mt-auto pt-5 text-[15px]" aria-hidden="true">
          <span>{linkLabel}</span>
          <ArrowRight size={16} strokeWidth={1.75} className="arrow" />
        </span>
      )}
    </div>
  );
}

/* VisualCard (bento): inset media panel holding a coded UI vignette → text block. */
export function VisualCard({
  media,
  eyebrow,
  title,
  children,
  className,
  mediaClassName,
  footer,
}: {
  media: ReactNode;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  className?: string;
  mediaClassName?: string;
  footer?: ReactNode;
}) {
  return (
    <div className={cn("card card-flush h-full", className)} data-reveal>
      <div className={cn("media-panel m-2 min-h-[220px]", mediaClassName)} aria-hidden="true">
        {media}
      </div>
      <div className="flex flex-1 flex-col px-5 pb-6 pt-4 md:px-7 md:pb-7">
        {eyebrow && <p className="t-eyebrow mb-2">{eyebrow}</p>}
        <h3 className="t-card-title text-fg">{title}</h3>
        {children && <div className="mt-2 text-[15px] leading-6 text-fg-2">{children}</div>}
        {footer && <div className="mt-auto pt-5">{footer}</div>}
      </div>
    </div>
  );
}

/* StepCard: mono step number → title → body → mini vignette at the bottom. */
export function StepCard({ step, title, children, vignette }: { step: string; title: string; children: ReactNode; vignette: ReactNode }) {
  return (
    <div className="card relative h-full" data-reveal>
      <p className="t-mono text-[13px] font-medium tracking-[0.08em] text-accent">{step}</p>
      <h3 className="t-card-title mt-3 text-fg">{title}</h3>
      <p className="mt-2 text-[15px] leading-6 text-fg-2">{children}</p>
      <div className="mt-auto pt-6">
        <div className="media-panel grid min-h-[120px] place-items-center p-4" aria-hidden="true">
          {vignette}
        </div>
      </div>
    </div>
  );
}

/* CompareCard: tag + title → verdict → three icon rows. `emphasis` = the Liyvio card. */
export function CompareCard({
  tag,
  title,
  verdict,
  rows,
  emphasis,
  liveLabel = "LIVE",
}: {
  tag: string;
  title: string;
  verdict: string;
  rows: { ok: boolean; text: string }[];
  emphasis?: boolean;
  liveLabel?: string;
}) {
  return (
    <div
      className={cn("card h-full", emphasis && "border-[1.5px] border-brand dark:border-brand")}
      data-reveal
    >
      <div className="flex items-center justify-between gap-3">
        <p className="t-eyebrow">{tag}</p>
        {emphasis && (
          <Chip live className="h-6 text-[11px] font-medium tracking-[0.08em]">
            <span className="t-mono text-accent">{liveLabel}</span>
          </Chip>
        )}
      </div>
      <h3 className="t-card-title mt-2 text-fg">{title}</h3>
      <p
        className={cn(
          "t-h3 mt-5 rounded-md text-fg",
          emphasis && "-mx-2 bg-action-subtle px-2 py-1.5 text-on-action-subtle",
        )}
      >
        {verdict}
      </p>
      <ul className="mt-6 space-y-3 border-t border-line-subtle pt-5">
        {rows.map((row) => (
          <li key={row.text} className="flex items-start gap-3 text-[15px] leading-6 text-fg-2">
            <CheckMark ok={row.ok} className="mt-1" />
            <span>{row.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* SolutionCard: 16:10 photo (8px inset) → domain chip → title → problem → outcome → ghost link. */
export function SolutionCard({
  image,
  domain,
  title,
  problem,
  outcome,
  href,
  linkLabel,
}: {
  image: ImageAsset;
  domain: string;
  title: string;
  problem: string;
  outcome: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="card card-flush card-interactive h-full" data-reveal>
      <div className="media-panel m-2 aspect-[16/10]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col px-5 pb-6 pt-4 md:px-7 md:pb-7">
        <Chip className="self-start">{domain}</Chip>
        <h3 className="t-card-title mt-4 text-fg">
          <Link href={href} className="stretched-link">
            {title}
          </Link>
        </h3>
        <p className="mt-2 text-[15px] leading-6 text-fg-2">{problem}</p>
        <p className="mt-2 text-[15px] leading-6 text-fg">{outcome}</p>
        <span className="link-ghost mt-auto pt-5 text-[15px]" aria-hidden="true">
          <span>{linkLabel}</span>
          <ArrowRight size={16} strokeWidth={1.75} className="arrow" />
        </span>
      </div>
    </div>
  );
}

/* StatCard: only for real numbers. */
export function StatCard({ value, label, source }: { value: string; label: string; source: string }) {
  return (
    <div className="card h-full" data-reveal>
      <p className="t-stat text-fg">{value}</p>
      <p className="mt-3 text-sm leading-5 text-fg-2">{label}</p>
      <p className="mt-auto pt-4 text-xs leading-4 text-fg-3">{source}</p>
    </div>
  );
}

/* QuoteCard: only for real quotes. Alpino never renders digits, so quotes must not contain any. */
export function QuoteCard({ quote, name, role, org, photo }: { quote: string; name: string; role: string; org: string; photo?: string }) {
  if (/\d/.test(quote)) throw new Error("QuoteCard: Alpino has no lining figures; rewrite the quote without digits.");
  return (
    <figure className="card h-full" data-reveal>
      <blockquote className="t-quote text-fg">“{quote}”</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-8">
        {photo && <Image src={photo} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />}
        <span className="text-sm leading-5">
          <span className="block font-medium text-fg">{name}</span>
          <span className="text-fg-3">
            {role}, {org}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export { Badge };
