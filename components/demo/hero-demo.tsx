"use client";

import dynamic from "next/dynamic";
import type { SceneId } from "./types";

/** Skeleton with the demo's exact footprint, so loading the client-only demo causes no layout shift. */
function DemoSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="mb-6 flex justify-center">
        <div className="h-12 w-[min(560px,100%)] rounded-[14px] bg-sunken" />
      </div>
      <div className="overflow-hidden rounded-[28px] border border-line bg-surface shadow-[var(--shadow-window)]">
        <div className="h-11 border-b border-line-subtle" />
        <div className="grid md:grid-cols-[minmax(0,1fr)_280px] lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="aspect-[840/560] bg-canvas" />
          <div className="hidden border-s border-line-subtle bg-subtle md:block" />
        </div>
      </div>
      <div className="mt-3 h-[72px] md:hidden" />
      <div className="mt-4 h-[96px] md:-mt-10" />
    </div>
  );
}

const LiveSessionDemo = dynamic(() => import("./live-session-demo"), { ssr: false, loading: DemoSkeleton });

export function HeroDemo({ only }: { only?: SceneId }) {
  return <LiveSessionDemo only={only} />;
}
