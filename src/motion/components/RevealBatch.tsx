"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGsap } from "@/motion/registerGsap";
import {
  DUR,
  EASE,
  getMotionDistance,
  MOTION_CONFIG,
  STAGGER,
  TRIGGER_START,
  type DistanceToken,
} from "@/motion/tokens";

interface RevealBatchProps {
  children: React.ReactNode;
  className?: string;
  selector?: string;
  distance?: DistanceToken;
  start?: string;
}

export function RevealBatch({
  children,
  className = "",
  selector = "[data-reveal]",
  distance = "md",
  start = TRIGGER_START.text,
}: RevealBatchProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const container = containerRef.current;
      if (!container) return;

      const items = gsap.utils.toArray<HTMLElement>(selector, container);
      if (items.length === 0) return;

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
            gsap.set(items, { opacity: 1, y: 0 });
            return;
          }

          const yOffset = getMotionDistance(distance, desktop);
          gsap.set(items, { y: yOffset, opacity: 0 });

          const triggers = ScrollTrigger.batch(items, {
            start,
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: DUR.fade,
                stagger: STAGGER.items,
                ease: EASE.out,
                overwrite: "auto",
              });
            },
          });

          return () => {
            for (const trigger of triggers) {
              trigger.kill();
            }
          };
        },
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [selector, distance, start] },
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
