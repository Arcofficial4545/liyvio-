import Image from "next/image";
import { useTranslations } from "next-intl";
import { GhostLink } from "@/components/ui/button";
import { LivePill } from "@/components/ui/live-pill";
import { Eyebrow } from "@/components/ui/primitives";

export default function NotFound() {
  const t = useTranslations("notFound");
  const nav = useTranslations("nav");
  const common = useTranslations("common");
  return (
    <section className="section-y">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h1 className="t-display mt-4">{t("title")}</h1>
          <p className="t-lead mt-5">{t("lead")}</p>
          <div className="mt-8">
            <LivePill location="404" label={t("ask")} />
          </div>
          <p className="mt-8 text-sm text-fg-3">{t("links")}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            <li><GhostLink href="/">{common("home")}</GhostLink></li>
            <li><GhostLink href="/product">{nav("product")}</GhostLink></li>
            <li><GhostLink href="/pricing">{nav("pricing")}</GhostLink></li>
          </ul>
        </div>
        <Image
          src="/images/illustrations/404-lost-cursor.svg"
          alt=""
          width={960}
          height={720}
          className="mx-auto h-auto w-full max-w-[520px]"
          priority
        />
      </div>
    </section>
  );
}
