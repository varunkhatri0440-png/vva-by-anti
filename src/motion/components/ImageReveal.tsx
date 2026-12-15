"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { usePageReady } from "@/motion/hooks/usePageReady";
import { useParallax } from "@/motion/hooks/useParallax";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG, TRIGGER_START } from "@/motion/tokens";

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  trigger?: "scroll" | "ready";
  delay?: number;
  parallax?: boolean;
  parallaxPercent?: number;
  start?: string;
  heroScale?: boolean;
}

export function ImageReveal({
  children,
  className = "",
  innerClassName = "",
  trigger = "scroll",
  delay = 0,
  parallax = false,
  parallaxPercent = MOTION_CONFIG.parallaxPercent,
  start = TRIGGER_START.imagery,
  heroScale = false,
}: ImageRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const pageReady = usePageReady();
  const canAnimate = trigger === "scroll" || pageReady;

  useParallax(wrapperRef, innerRef, {
    enabled: parallax,
    percent: parallaxPercent,
  });

  useEffect(() => {
    registerGsap();
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner || !canAnimate) return;

    let cancelled = false;
    let tl: gsap.core.Timeline | null = null;
    const mm = gsap.matchMedia();

    mm.add(
      {
        reduced: MOTION_CONFIG.reducedMotionQuery,
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { reduced } = ctx.conditions as { reduced: boolean };

        if (reduced) {
          gsap.set(wrapper, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
          gsap.set(inner, { scale: 1 });
          return;
        }

        const run = async () => {
          if (trigger === "scroll") {
            await ensureScrollTrigger();
          }
          if (cancelled) return;

          tl = gsap.timeline({
            delay,
            ...(trigger === "scroll"
              ? {
                  scrollTrigger: {
                    trigger: wrapper,
                    start,
                    once: true,
                  },
                }
              : {}),
          });

          tl.fromTo(
            wrapper,
            {
              clipPath:
                trigger === "ready" ? "inset(0% 0% 12% 0%)" : "inset(0% 0% 100% 0%)",
              opacity: 1,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: trigger === "ready" ? DUR.ui : DUR.hero,
              ease: EASE.out,
            },
            0,
          );

          tl.fromTo(
            inner,
            {
              scale: heroScale
                ? MOTION_CONFIG.heroScaleFrom
                : MOTION_CONFIG.revealScaleFrom,
            },
            {
              scale: parallax ? MOTION_CONFIG.parallaxScale : 1,
              duration: heroScale ? DUR.heroMedia : DUR.hero,
              ease: EASE.out,
            },
            0,
          );
        };

        void run();
      },
    );

    return () => {
      cancelled = true;
      tl?.scrollTrigger?.kill();
      tl?.kill();
      mm.revert();
    };
  }, [canAnimate, trigger, delay, parallax, start, heroScale]);

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        className={`h-full w-full will-change-transform ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
