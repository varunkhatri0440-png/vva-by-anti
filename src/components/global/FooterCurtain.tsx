"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { EASE, MOTION_CONFIG, STAGGER } from "@/motion/tokens";

interface FooterCurtainProps {
  children: React.ReactNode;
}

export function FooterCurtain({ children }: FooterCurtainProps) {
  const footerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const footer = footerRef.current;
    const inner = innerRef.current;
    if (!footer || !inner) return;

    let cancelled = false;
    const tweens: gsap.core.Tween[] = [];
    const letters = gsap.utils.toArray<HTMLElement>("[data-footer-letter]", footer);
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
        };

        if (reduced) {
          gsap.set(inner, { yPercent: 0 });
          gsap.set(letters, { yPercent: 0, opacity: 1 });
          return;
        }

        void ensureScrollTrigger().then((ScrollTrigger) => {
          if (cancelled) return;
          if (desktop) {
            tweens.push(
              gsap.fromTo(
                inner,
                { yPercent: -20 },
                {
                  yPercent: 0,
                  ease: EASE.scrub,
                  scrollTrigger: {
                    trigger: footer,
                    start: "top bottom",
                    end: "bottom bottom",
                    refreshPriority: -2,
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                },
              ),
            );
          }

          if (letters.length > 0) {
            tweens.push(
              gsap.fromTo(
                letters,
                { yPercent: 100, opacity: 0 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 1.0,
                  stagger: STAGGER.wordmark,
                  ease: EASE.out,
                  scrollTrigger: {
                    trigger: footer,
                    start: "top 85%",
                    refreshPriority: -2,
                    once: true,
                  },
                },
              ),
            );
          }
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        });
      },
    );

    return () => {
      cancelled = true;
      for (const t of tweens) {
        t.scrollTrigger?.kill();
        t.kill();
      }
      mm.revert();
    };
  }, []);

  return (
    <div ref={footerRef} className="overflow-hidden">
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
