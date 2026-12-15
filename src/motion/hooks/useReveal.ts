"use client";

import { type RefObject, useEffect } from "react";
import { gsap } from "gsap";
import { usePageReady } from "@/motion/hooks/usePageReady";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import {
  DUR,
  EASE,
  getMotionDistance,
  MOTION_CONFIG,
  TRIGGER_START,
  type DistanceToken,
} from "@/motion/tokens";

export interface UseRevealOptions {
  trigger?: "scroll" | "ready";
  delay?: number;
  distance?: DistanceToken;
  start?: string;
}

export function useReveal(
  ref: RefObject<HTMLElement | null>,
  {
    trigger = "scroll",
    delay = 0,
    distance = "md",
    start = TRIGGER_START.text,
  }: UseRevealOptions = {},
): void {
  const pageReady = usePageReady();
  const canAnimate = trigger === "scroll" || pageReady;

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el || !canAnimate) return;

    let cancelled = false;
    let tween: gsap.core.Tween | null = null;
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: MOTION_CONFIG.desktopQuery,
        reduced: MOTION_CONFIG.reducedMotionQuery,
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { desktop, reduced } = ctx.conditions as {
          desktop: boolean;
          reduced: boolean;
          motion: boolean;
        };

        if (reduced) {
          gsap.set(el, { opacity: 1, y: 0 });
          return;
        }

        const run = async () => {
          if (trigger === "scroll") {
            await ensureScrollTrigger();
          }
          if (cancelled || !ref.current) return;

          const yOffset = getMotionDistance(distance, desktop);
          tween = gsap.fromTo(
            el,
            { y: yOffset, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: DUR.fade,
              delay,
              ease: EASE.out,
              ...(trigger === "scroll"
                ? {
                    scrollTrigger: {
                      trigger: el,
                      start,
                      once: true,
                    },
                  }
                : {}),
            },
          );
        };

        void run();
      },
    );

    return () => {
      cancelled = true;
      tween?.scrollTrigger?.kill();
      tween?.kill();
      mm.revert();
    };
  }, [ref, canAnimate, trigger, delay, distance, start]);
}
