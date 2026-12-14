"use client";

import { type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

export function useMagnetic(ref: RefObject<HTMLElement | null>, enabled = true): void {
  useGSAP(
    () => {
      registerGsap();
      const el = ref.current;
      if (!el || !enabled) return;
      if (document.documentElement.classList.contains("motion-lite")) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          fine: MOTION_CONFIG.finePointerQuery,
          reduced: MOTION_CONFIG.reducedMotionQuery,
        },
        (ctx) => {
          const { fine, reduced } = ctx.conditions as {
            fine: boolean;
            reduced: boolean;
          };
          if (reduced || !fine) return;

          const xTo = gsap.quickTo(el, "x", {
            duration: DUR.magneticReturn,
            ease: EASE.soft,
          });
          const yTo = gsap.quickTo(el, "y", {
            duration: DUR.magneticReturn,
            ease: EASE.soft,
          });

          const onPointerMove = (event: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const dx = event.clientX - centerX;
            const dy = event.clientY - centerY;
            const distance = Math.hypot(dx, dy);

            if (distance <= MOTION_CONFIG.magneticRadiusPx) {
              xTo(dx * MOTION_CONFIG.magneticStrength);
              yTo(dy * MOTION_CONFIG.magneticStrength);
            } else {
              xTo(0);
              yTo(0);
            }
          };

          const onPointerLeave = () => {
            xTo(0);
            yTo(0);
          };

          window.addEventListener("pointermove", onPointerMove, { passive: true });
          el.addEventListener("pointerleave", onPointerLeave);

          return () => {
            window.removeEventListener("pointermove", onPointerMove);
            el.removeEventListener("pointerleave", onPointerLeave);
            gsap.set(el, { x: 0, y: 0 });
          };
        },
      );

      return () => mm.revert();
    },
    { scope: ref, dependencies: [enabled] },
  );
}
