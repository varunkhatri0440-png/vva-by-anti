"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { registerGsap } from "@/motion/registerGsap";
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

  useGSAP(
    () => {
      registerGsap();
      const container = containerRef.current;
      if (!container) return;

      const wordEls = gsap.utils.toArray<HTMLElement>("[data-scrub-word]", container);
      if (wordEls.length === 0) return;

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

          gsap.fromTo(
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
        },
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [text] },
  );

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className}>
      {words.map((word, idx) => (
        <span key={`${idx}-${word}`}>
          <span data-scrub-word="" className="inline-block will-change-[opacity]">
            {word}
          </span>
          {idx < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
