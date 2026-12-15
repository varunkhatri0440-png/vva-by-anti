"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG, TRIGGER_START } from "@/motion/tokens";

interface HairlineRuleProps {
  className?: string;
  tone?: "gold" | "forest" | "white";
  start?: string;
  delay?: number;
}

const TONE_CLASS: Record<NonNullable<HairlineRuleProps["tone"]>, string> = {
  gold: "bg-gold",
  forest: "bg-forest/25",
  white: "bg-white/25",
};

export function HairlineRule({
  className = "",
  tone = "gold",
  start = TRIGGER_START.hairline,
  delay = 0,
}: HairlineRuleProps) {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = lineRef.current;
    if (!el) return;

    let cancelled = false;
    let tween: gsap.core.Tween | null = null;
    const mm = gsap.matchMedia();

    mm.add(
      {
        reduced: MOTION_CONFIG.reducedMotionQuery,
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { reduced } = ctx.conditions as { reduced: boolean };
        if (reduced) {
          gsap.set(el, { scaleX: 1 });
          return;
        }

        void ensureScrollTrigger().then(() => {
          if (cancelled || !lineRef.current) return;
          tween = gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: DUR.hairline,
              delay,
              ease: EASE.inOut,
              scrollTrigger: {
                trigger: el,
                start,
                once: true,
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
  }, [start, delay]);

  return (
    <div
      ref={lineRef}
      aria-hidden="true"
      className={`h-px w-full origin-left ${TONE_CLASS[tone]} ${className}`}
    />
  );
}
