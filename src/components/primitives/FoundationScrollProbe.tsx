"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { EASE } from "@/motion/tokens";

export function FoundationScrollProbe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    registerGsap();

    let cancelled = false;
    let activeTween: gsap.core.Tween | null = null;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (hairlineRef.current) {
        gsap.set(hairlineRef.current, { scaleX: 1 });
      }
      setProgress(100);
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!hairlineRef.current || !containerRef.current) return;

      void ensureScrollTrigger().then(() => {
        if (cancelled || !hairlineRef.current || !containerRef.current) return;
        activeTween = gsap.fromTo(
          hairlineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: EASE.scrub,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              end: "bottom 40%",
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                setProgress(Math.round(self.progress * 100));
              },
            },
          },
        );
      });
    });

    return () => {
      cancelled = true;
      activeTween?.scrollTrigger?.kill();
      activeTween?.kill();
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-scroll-probe
      data-progress={progress}
      className="border-forest/20 border bg-white p-6"
    >
      <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase">
        <span>ScrollTrigger Sync Probe</span>
        <span aria-live="polite">{String(progress).padStart(3, "0")}%</span>
      </div>
      <div className="bg-beige mt-4 h-px w-full overflow-hidden">
        <div
          ref={hairlineRef}
          className="bg-gold h-full w-full origin-left will-change-transform"
        />
      </div>
    </div>
  );
}
