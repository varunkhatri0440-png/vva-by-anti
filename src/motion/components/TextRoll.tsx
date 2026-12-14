"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

interface TextRollProps {
  label: string;
  className?: string;
}

export function TextRoll({ label, className = "" }: TextRollProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const topRef = useRef<HTMLSpanElement>(null);
  const bottomRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      registerGsap();
      const root = rootRef.current;
      const top = topRef.current;
      const bottom = bottomRef.current;
      if (!root || !top || !bottom || !contextSafe) return;

      const parent = root.closest("a, button") ?? root;
      const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;
      if (reduced) return;

      const rollIn = contextSafe(() => {
        gsap.to([top, bottom], {
          yPercent: -100,
          duration: DUR.ui,
          ease: EASE.out,
          overwrite: true,
        });
      });

      const rollOut = contextSafe(() => {
        gsap.to([top, bottom], {
          yPercent: 0,
          duration: DUR.ui,
          ease: EASE.out,
          overwrite: true,
        });
      });

      parent.addEventListener("pointerenter", rollIn);
      parent.addEventListener("pointerleave", rollOut);
      parent.addEventListener("focusin", rollIn);
      parent.addEventListener("focusout", rollOut);

      return () => {
        parent.removeEventListener("pointerenter", rollIn);
        parent.removeEventListener("pointerleave", rollOut);
        parent.removeEventListener("focusin", rollIn);
        parent.removeEventListener("focusout", rollOut);
      };
    },
    { scope: rootRef },
  );

  return (
    <span
      ref={rootRef}
      className={`relative inline-flex overflow-hidden align-middle leading-none ${className}`}
    >
      <span ref={topRef} className="inline-block will-change-transform">
        {label}
      </span>
      <span
        ref={bottomRef}
        aria-hidden="true"
        className="absolute top-full left-0 inline-block will-change-transform"
      >
        {label}
      </span>
    </span>
  );
}
