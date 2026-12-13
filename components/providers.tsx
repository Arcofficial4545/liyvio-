"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { WaitlistProvider } from "@/components/marketing/waitlist";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/overlays";
import { RevealObserver } from "@/components/marketing/reveal-observer";
import { ConsentBoot } from "@/components/marketing/cookie-banner";
import { ButtonFx } from "@/components/ui/button-fx";
import { SmoothScroll } from "@/components/marketing/smooth-scroll";

// Motion features load after first paint; components use the lightweight `m` primitives.
const loadFeatures = () => import("motion/react").then((mod) => mod.domMax);

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <TooltipProvider delayDuration={200}>
          <WaitlistProvider>
            {children}
            <Toaster />
            <RevealObserver />
            <ConsentBoot />
            <ButtonFx />
            <SmoothScroll />
          </WaitlistProvider>
        </TooltipProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
