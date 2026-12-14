"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

interface ProjectHoverGridProps {
  children: React.ReactNode;
  className?: string;
}

export function ProjectHoverGrid({ children, className = "" }: ProjectHoverGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      registerGsap();
      const grid = gridRef.current;
      if (!grid || !contextSafe) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: MOTION_CONFIG.desktopQuery,
          fine: MOTION_CONFIG.finePointerQuery,
          reduced: MOTION_CONFIG.reducedMotionQuery,
        },
        (ctx) => {
          const { desktop, fine, reduced } = ctx.conditions as {
            desktop: boolean;
            fine: boolean;
            reduced: boolean;
          };
          if (reduced || !desktop || !fine) return;

          const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]", grid);
          if (cards.length === 0) return;

          const cleanups: Array<() => void> = [];

          cards.forEach((activeCard) => {
            const media = activeCard.querySelector<HTMLElement>("[data-hover-image]");
            const siblings = cards.filter((c) => c !== activeCard);

            const onEnter = contextSafe(() => {
              if (media) {
                gsap.to(media, {
                  scale: MOTION_CONFIG.hoverScale,
                  duration: DUR.hoverImg,
                  ease: EASE.out,
                  overwrite: "auto",
                });
              }
              if (siblings.length > 0) {
                gsap.to(siblings, {
                  opacity: MOTION_CONFIG.siblingDimOpacity,
                  duration: DUR.ui,
                  ease: EASE.hover,
                  overwrite: "auto",
                });
              }
              gsap.to(activeCard, {
                opacity: 1,
                duration: DUR.ui,
                ease: EASE.hover,
                overwrite: "auto",
              });
            });

            const onLeave = contextSafe(() => {
              if (media) {
                gsap.to(media, {
                  scale: 1,
                  duration: DUR.hoverImg,
                  ease: EASE.out,
                  overwrite: "auto",
                });
              }
              gsap.to(cards, {
                opacity: 1,
                duration: DUR.ui,
                ease: EASE.hover,
                overwrite: "auto",
              });
            });

            activeCard.addEventListener("pointerenter", onEnter);
            activeCard.addEventListener("pointerleave", onLeave);
            cleanups.push(() => {
              activeCard.removeEventListener("pointerenter", onEnter);
              activeCard.removeEventListener("pointerleave", onLeave);
            });
          });

          return () => {
            for (const fn of cleanups) fn();
          };
        },
      );

      return () => mm.revert();
    },
    { scope: gridRef },
  );

  return (
    <div ref={gridRef} className={className}>
      {children}
    </div>
  );
}
