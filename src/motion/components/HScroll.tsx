"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ensureScrollTrigger, preserveFocus, registerGsap } from "@/motion/registerGsap";
import { EASE, MOTION_CONFIG } from "@/motion/tokens";

interface HScrollProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  totalItems?: number;
  className?: string;
}

export function HScroll({
  children,
  header,
  footer,
  totalItems = 4,
  className = "",
}: HScrollProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(1);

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

        let mmDisposed = false;

        void ensureScrollTrigger().then((ScrollTrigger) => {
          if (cancelled || mmDisposed || !wrapperRef.current || !trackRef.current) return;

          tween?.scrollTrigger?.kill();
          tween?.kill();

          const getDistance = () =>
            Math.max(0, trackRef.current!.scrollWidth - wrapperRef.current!.clientWidth);

          tween = gsap.to(trackRef.current, {
            x: () => -getDistance(),
            ease: EASE.scrub,
            scrollTrigger: {
              trigger: wrapperRef.current,
              pin: true,
              refreshPriority: -1,
              start: "top 10%",
              end: () => `+=${Math.max(900, Math.round(getDistance() * 1.25))}`,
              scrub: MOTION_CONFIG.pinScrubLag,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progress) {
                  gsap.set(progress, { scaleX: Math.max(0.06, self.progress) });
                }
                const nextNum = Math.min(
                  totalItems,
                  Math.max(1, Math.floor(self.progress * totalItems) + 1),
                );
                setActiveSlide(nextNum);
              },
            },
          });

          preserveFocus(document, () => {
            ScrollTrigger.sort();
            ScrollTrigger.refresh();
          });
        });

        return () => {
          mmDisposed = true;
          tween?.scrollTrigger?.kill();
          tween?.kill();
          tween = null;
        };
      },
    );

    return () => {
      cancelled = true;
      tween?.scrollTrigger?.kill();
      tween?.kill();
      mm.revert();
    };
  }, [totalItems]);

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
      {header ? <div className="mb-8 lg:mb-10">{header}</div> : null}

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 will-change-transform lg:w-max lg:snap-none lg:gap-10 lg:overflow-visible lg:pb-0"
      >
        {children}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
        <div aria-hidden="true" className="hidden items-baseline gap-2 lg:flex">
          <span className="text-forest font-serif text-2xl font-light">
            {String(activeSlide).padStart(2, "0")}
          </span>
          <span className="text-forest/75 text-xs tracking-[0.18em] uppercase">
            / {String(totalItems).padStart(2, "0")}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="bg-forest/15 hidden h-px flex-1 overflow-hidden lg:block"
        >
          <div
            ref={progressRef}
            className="bg-gold h-full w-full origin-left scale-x-[0.06] will-change-transform"
          />
        </div>

        {footer ? <div>{footer}</div> : null}
      </div>
    </div>
  );
}
