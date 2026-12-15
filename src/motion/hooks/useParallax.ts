"use client";

import { type RefObject, useEffect } from "react";
import { gsap } from "gsap";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { EASE, MOTION_CONFIG } from "@/motion/tokens";

export interface UseParallaxOptions {
  enabled?: boolean;
  percent?: number;
  scale?: number;
}

export function useParallax(
  triggerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  {
    enabled = true,
    percent = MOTION_CONFIG.parallaxPercent,
    scale = MOTION_CONFIG.parallaxScale,
  }: UseParallaxOptions = {},
): void {
  useEffect(() => {
    registerGsap();
    if (!enabled) return;

    const triggerEl = triggerRef.current;
    const targetEl = targetRef.current;
    if (!triggerEl || !targetEl) return;

    const isLite = document.documentElement.classList.contains("motion-lite");
    if (isLite) return;

    let cancelled = false;
    let tween: gsap.core.Tween | null = null;
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: MOTION_CONFIG.desktopQuery,
        reduced: MOTION_CONFIG.reducedMotionQuery,
      },
      (ctx) => {
        const { desktop, reduced } = ctx.conditions as {
          desktop: boolean;
          reduced: boolean;
        };

        if (reduced || !desktop) return;

        void ensureScrollTrigger().then(() => {
          if (cancelled || !triggerRef.current || !targetRef.current) return;
          gsap.set(targetEl, { scale });
          tween = gsap.fromTo(
            targetEl,
            { yPercent: -percent },
            {
              yPercent: percent,
              ease: EASE.scrub,
              scrollTrigger: {
                trigger: triggerEl,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      },
    );

    return () => {
      cancelled = true;
      tween?.scrollTrigger?.kill();
      tween?.kill();
      mm.revert();
    };
  }, [triggerRef, targetRef, enabled, percent, scale]);
}
