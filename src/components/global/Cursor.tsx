"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

type CursorMode = "default" | "link" | "view" | "explore" | "drag" | "hide";

export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");

  useGSAP(
    () => {
      registerGsap();
      const ring = ringRef.current;
      if (!ring) return;
      if (document.documentElement.classList.contains("motion-lite")) return;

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

          gsap.set(ring, { xPercent: -50, yPercent: -50, opacity: 0, scale: 1 });

          const xTo = gsap.quickTo(ring, "x", {
            duration: DUR.cursorFollow,
            ease: EASE.soft,
          });
          const yTo = gsap.quickTo(ring, "y", {
            duration: DUR.cursorFollow,
            ease: EASE.soft,
          });

          const onPointerMove = (event: PointerEvent) => {
            xTo(event.clientX);
            yTo(event.clientY);

            const target = event.target as HTMLElement | null;
            if (!target) return;

            const inForm = Boolean(
              target.closest("form, input, textarea, select, [data-cursor='hide']"),
            );
            if (inForm) {
              setLabel("");
              gsap.to(ring, {
                opacity: 0,
                scale: 0.6,
                duration: DUR.micro,
                overwrite: "auto",
              });
              return;
            }

            const surfaceEl = target.closest<HTMLElement>("[data-surface]");
            const surface = surfaceEl?.dataset.surface ?? "white";
            ring.dataset.cursorSurface = surface;

            const cursorOwner = target.closest<HTMLElement>("[data-cursor]");
            const mode =
              (cursorOwner?.dataset.cursor as CursorMode | undefined) ?? "default";

            if (mode === "view" || mode === "explore") {
              setLabel(mode === "explore" ? "Explore" : "View");
              gsap.to(ring, {
                opacity: 1,
                scale: 4,
                duration: DUR.micro,
                ease: EASE.hover,
                overwrite: "auto",
              });
            } else if (mode === "drag") {
              setLabel("Drag");
              gsap.to(ring, {
                opacity: 1,
                scale: 3,
                duration: DUR.micro,
                ease: EASE.hover,
                overwrite: "auto",
              });
            } else if (mode === "link") {
              setLabel("");
              gsap.to(ring, {
                opacity: 1,
                scale: 1.8,
                duration: DUR.micro,
                ease: EASE.hover,
                overwrite: "auto",
              });
            } else {
              setLabel("");
              gsap.to(ring, {
                opacity: 1,
                scale: 1,
                duration: DUR.micro,
                ease: EASE.hover,
                overwrite: "auto",
              });
            }
          };

          const onPointerLeave = () => {
            gsap.to(ring, { opacity: 0, duration: DUR.micro });
          };

          window.addEventListener("pointermove", onPointerMove, { passive: true });
          document.documentElement.addEventListener("pointerleave", onPointerLeave);

          return () => {
            window.removeEventListener("pointermove", onPointerMove);
            document.documentElement.removeEventListener("pointerleave", onPointerLeave);
          };
        },
      );

      return () => mm.revert();
    },
    { scope: ringRef },
  );

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="border-forest data-[cursor-surface=beige]:border-gold data-[cursor-surface=forest]:border-gold bg-forest/5 pointer-events-none fixed top-0 left-0 z-50 hidden h-3 w-3 items-center justify-center rounded-full border opacity-0 will-change-transform lg:flex"
    >
      {label ? (
        <span className="text-forest scale-[0.25] font-sans text-[11px] font-medium tracking-[0.14em] uppercase">
          {label}
        </span>
      ) : null}
    </div>
  );
}
