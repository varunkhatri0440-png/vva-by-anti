"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { EASE, MOTION_CONFIG, TRIGGER_START } from "@/motion/tokens";

interface HScrollProps {
  children: React.ReactNode;
  className?: string;
}

export function HScroll({ children, className = "" }: HScrollProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!wrapper || !track) return;
    if (document.documentElement.classList.contains("motion-lite")) return;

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
        if (reduced || !desktop) {
          gsap.set(track, { clearProps: "transform" });
          return;
        }

        void ensureScrollTrigger().then(() => {
          if (cancelled || !wrapperRef.current || !trackRef.current) return;

          const getDistance = () =>
            Math.max(0, trackRef.current!.scrollWidth - wrapperRef.current!.clientWidth);

          tween = gsap.to(trackRef.current, {
            x: () => -getDistance(),
            ease: EASE.scrub,
            scrollTrigger: {
              trigger: wrapperRef.current,
              pin: true,
              start: TRIGGER_START.pin,
              end: () => `+=${Math.max(400, getDistance())}`,
              scrub: MOTION_CONFIG.pinScrubLag,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progress) {
                  gsap.set(progress, { scaleX: self.progress });
                }
              },
            },
          });
        });
      },
    );

    return () => {
      cancelled = true;
      tween?.scrollTrigger?.kill();
      tween?.kill();
      mm.revert();
    };
  }, []);

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 will-change-transform lg:w-max lg:snap-none lg:overflow-visible lg:pb-0"
      >
        {children}
      </div>

      <div
        aria-hidden="true"
        className="bg-forest/15 mt-8 hidden h-px w-full overflow-hidden lg:block"
      >
        <div
          ref={progressRef}
          className="bg-gold h-full w-full origin-left scale-x-0 will-change-transform"
        />
      </div>
    </div>
  );
}
