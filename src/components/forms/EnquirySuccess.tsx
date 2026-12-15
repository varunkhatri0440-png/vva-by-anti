"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ensureDrawSVG, registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

interface EnquirySuccessProps {
  referenceId: string;
  message: string;
  onReset: () => void;
}

export function EnquirySuccess({ referenceId, message, onReset }: EnquirySuccessProps) {
  const circleRef = useRef<SVGCircleElement>(null);
  const checkRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    registerGsap();
    const circle = circleRef.current;
    const check = checkRef.current;
    if (!circle || !check) return;

    const mm = gsap.matchMedia();
    let cancelled = false;

    mm.add(
      {
        reduced: MOTION_CONFIG.reducedMotionQuery,
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { reduced } = ctx.conditions as { reduced: boolean };
        if (reduced) return;

        void ensureDrawSVG().then(() => {
          if (cancelled) return;
          gsap.fromTo(
            [circle, check],
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: DUR.check,
              stagger: 0.16,
              ease: EASE.out,
            },
          );
        });
      },
    );

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-gold/50 bg-beige/40 border p-8 md:p-10"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        fill="none"
        className="text-gold h-14 w-14"
      >
        <circle
          ref={circleRef}
          cx="32"
          cy="32"
          r="28"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          ref={checkRef}
          d="M20 33 L28.5 41 L44 23"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <p className="text-forest/75 mt-6 text-[length:var(--text-label)] tracking-[0.18em] uppercase">
        Reference &middot; {referenceId}
      </p>
      <h2 className="text-h3 mt-2 font-serif font-light">
        Consultation Request Received
      </h2>
      <p className="text-forest/85 text-body mt-3 max-w-lg leading-relaxed">{message}</p>

      <button
        type="button"
        onClick={onReset}
        className="border-forest/30 hover:border-forest focus-visible:outline-forest mt-8 border px-6 py-3 text-xs tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Submit Another Inquiry
      </button>
    </div>
  );
}
