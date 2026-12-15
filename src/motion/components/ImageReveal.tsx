"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { usePageReady } from "@/motion/hooks/usePageReady";
import { useParallax } from "@/motion/hooks/useParallax";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG, STUDIO, TRIGGER_START } from "@/motion/tokens";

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

  useGSAP(
    (_, safe) => {
      registerGsap();
      const wrapper = wrapperRef.current,
        inner = innerRef.current;
      if (
        !canAnimate ||
        !safe ||
        !wrapper ||
        !inner ||
        document.documentElement.matches(".motion-failed,.motion-lite")
      )
        return;
      let disposed = false;
      const mm = gsap.matchMedia();
      const setup = safe(() => {
        mm.add(STUDIO.motion, () => {
          const tl = gsap.timeline({
            delay,
            defaults: { ease: EASE.out, duration: DUR.hero },
            scrollTrigger:
              trigger === "scroll" ? { trigger: wrapper, start, once: true } : undefined,
          });
          const study = inner.querySelector<HTMLElement>("[data-study]");
          const depth = study?.querySelector(".study-depth");
          if (study && depth) {
            const sun = study.querySelector(".study-sun");
            switch (study.dataset.study) {
              case "interior":
                tl.from(depth, { clipPath: STUDIO.openFrom });
                break;
              case "elevation":
                tl.from(depth, {
                  scale: STUDIO.studyScale,
                  transformOrigin: "center bottom",
                });
                break;
              case "structure":
                tl.from(depth, { yPercent: STUDIO.studyRise, clipPath: STUDIO.riseFrom });
                break;
              case "sun":
                tl.from(depth, { xPercent: STUDIO.studyShift });
                break;
              default:
                tl.from(depth, { clipPath: STUDIO.viewFrom });
            }
            if (sun)
              tl.from(
                sun,
                { opacity: 0, yPercent: STUDIO.studyRise, duration: DUR.themeShift },
                DUR.ui,
              );
            return;
          }
          tl.fromTo(
            wrapper,
            { clipPath: trigger === "ready" ? STUDIO.heroCrop : STUDIO.riseFrom },
            {
              clipPath: STUDIO.viewTo,
              duration: trigger === "ready" ? DUR.ui : DUR.hero,
            },
            0,
          ).fromTo(
            inner,
            {
              scale: heroScale
                ? MOTION_CONFIG.heroScaleFrom
                : MOTION_CONFIG.revealScaleFrom,
            },
            {
              scale: parallax ? MOTION_CONFIG.parallaxScale : 1,
              duration: heroScale ? DUR.heroMedia : DUR.hero,
            },
            0,
          );
        });
      });
      if (trigger === "ready") setup();
      else
        void ensureScrollTrigger().then(() => {
          if (!disposed) setup();
        });
      return () => {
        disposed = true;
        mm.revert();
      };
    },
    {
      scope: wrapperRef,
      dependencies: [canAnimate, trigger, delay, parallax, start, heroScale],
      revertOnUpdate: true,
    },
  );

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
