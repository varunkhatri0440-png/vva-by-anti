"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { MOTION_CONFIG, TRIGGER_START } from "@/motion/tokens";

interface WordScrubTextProps {
  text: string;
  className?: string;
  as?: "p" | "div" | "h2" | "h3";
}

export function WordScrubText({
  text,
  className = "",
  as: Tag = "p",
}: WordScrubTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    registerGsap();
    const container = containerRef.current;
    if (!container) return;

    const wordEls = gsap.utils.toArray<HTMLElement>("[data-scrub-word]", container);
    if (wordEls.length === 0) return;

    let cancelled = false;
    let tween: gsap.core.Tween | null = null;
    const mm = gsap.matchMedia();

    mm.add(
      {
        reduced: MOTION_CONFIG.reducedMotionQuery,
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { reduced } = ctx.conditions as { reduced: boolean };
        if (reduced) {
          gsap.set(wordEls, { opacity: 1 });
          return;
        }

        void ensureScrollTrigger().then(() => {
          if (cancelled || !containerRef.current) return;
          tween = gsap.fromTo(
            wordEls,
            { opacity: MOTION_CONFIG.wordScrubDimOpacity },
            {
              opacity: 1,
              stagger: 1,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: TRIGGER_START.wordScrubStart,
                end: TRIGGER_START.wordScrubEnd,
                scrub: MOTION_CONFIG.wordScrubLag,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      },
    );

    return () => {
      cancelled = true;
      tween?.scrollTrigger?.kill();
      tween?.kill();
      mm.revert();
    };
  }, [text]);

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, idx) => (
          <span key={`${idx}-${word}`}>
            <span data-scrub-word="" className="inline-block will-change-[opacity]">
              {word}
            </span>
            {idx < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </Tag>
  );
}
