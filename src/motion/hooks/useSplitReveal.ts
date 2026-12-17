"use client";

import { type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import type { SplitText as SplitTextType } from "gsap/SplitText";
import { usePageReady } from "@/motion/hooks/usePageReady";
import {
  ensureScrollTrigger,
  ensureSplitText,
  preserveFocus,
  registerGsap,
} from "@/motion/registerGsap";
import {
  DUR,
  EASE,
  MOTION_CONFIG,
  STAGGER,
  STUDIO,
  TRIGGER_START,
} from "@/motion/tokens";

export interface UseSplitRevealOptions {
  trigger?: "scroll" | "ready";
  delay?: number;
  start?: string;
}

export function useSplitReveal(
  ref: RefObject<HTMLElement | null>,
  {
    trigger = "scroll",
    delay = 0,
    start = TRIGGER_START.text,
  }: UseSplitRevealOptions = {},
): void {
  const pageReady = usePageReady();
  const canAnimate = trigger === "scroll" || pageReady;

  useGSAP(
    (_, safe) => {
      registerGsap();
      const el = ref.current;
      if (!el || !canAnimate || !safe) return;

      let cancelled = false;
      let split: SplitTextType | null = null;
      let tween: gsap.core.Tween | null = null;
      let io: IntersectionObserver | null = null;
      let hasPlayed = false;

      const mm = gsap.matchMedia();
      mm.add(
        {
          reduced: MOTION_CONFIG.reducedMotionQuery,
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { reduced } = ctx.conditions as { reduced: boolean };
          if (reduced) {
            gsap.set(el, { opacity: 1 });
            return;
          }

          const init = async () => {
            const [SplitText] = await Promise.all([
              ensureSplitText(),
              trigger === "scroll" ? ensureScrollTrigger() : Promise.resolve(null),
            ]);
            if ("fonts" in document) {
              await document.fonts.ready;
            }
            if (cancelled || !ref.current) return;

            safe(() => {
              preserveFocus(el, () => {
                split = SplitText.create(el, {
                  type: "lines",
                  mask: "lines",
                  linesClass: "heading-line",
                  autoSplit: true,
                  onSplit: (self) => {
                    gsap.set(el, { opacity: 1 });
                    if (hasPlayed) {
                      gsap.set(self.lines, { yPercent: 0 });
                      return;
                    }

                    tween = gsap.from(self.lines, {
                      yPercent: STUDIO.splitOffset,
                      duration: DUR.reveal,
                      stagger: STAGGER.lines,
                      ease: EASE.out,
                      delay,
                      onComplete: () => {
                        hasPlayed = true;
                        for (const line of self.lines)
                          line.parentElement?.style.setProperty("overflow", "visible");
                      },
                      ...(trigger === "scroll"
                        ? {
                            scrollTrigger: {
                              trigger: el,
                              start,
                              once: true,
                            },
                          }
                        : {}),
                    });

                    return tween;
                  },
                });
              });
            })();
          };

          // Defer off-screen SplitText line splitting until near viewport to keep TBT low
          if (trigger === "scroll" && typeof IntersectionObserver !== "undefined") {
            io = new IntersectionObserver(
              (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                  io?.disconnect();
                  io = null;
                  void init();
                }
              },
              { rootMargin: "40px 0px" },
            );
            io.observe(el);
          } else {
            void init();
          }
        },
      );

      return () => {
        cancelled = true;
        io?.disconnect();
        tween?.scrollTrigger?.kill();
        tween?.kill();
        split?.revert();
        mm.revert();
      };
    },
    {
      scope: ref,
      dependencies: [ref, canAnimate, trigger, delay, start],
      revertOnUpdate: true,
    },
  );
}
