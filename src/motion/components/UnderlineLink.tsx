"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

interface UnderlineLinkProps {
  children: React.ReactNode;
  className?: string;
  lineClassName?: string;
}

export function UnderlineLink({
  children,
  className = "",
  lineClassName = "bg-gold",
}: UnderlineLinkProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      registerGsap();
      const root = rootRef.current;
      const line = lineRef.current;
      if (!root || !line || !contextSafe) return;

      const parent = root.closest("a, button") ?? root;
      const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;

      gsap.set(line, { scaleX: 0, transformOrigin: "0% 50%" });
      if (reduced) return;

      const onEnter = contextSafe(() => {
        gsap.set(line, { transformOrigin: "0% 50%" });
        gsap.to(line, {
          scaleX: 1,
          duration: DUR.ui,
          ease: EASE.out,
          overwrite: true,
        });
      });

      const onLeave = contextSafe(() => {
        gsap.set(line, { transformOrigin: "100% 50%" });
        gsap.to(line, {
          scaleX: 0,
          duration: DUR.ui,
          ease: EASE.out,
          overwrite: true,
        });
      });

      parent.addEventListener("pointerenter", onEnter);
      parent.addEventListener("pointerleave", onLeave);
      parent.addEventListener("focusin", onEnter);
      parent.addEventListener("focusout", onLeave);

      return () => {
        parent.removeEventListener("pointerenter", onEnter);
        parent.removeEventListener("pointerleave", onLeave);
        parent.removeEventListener("focusin", onEnter);
        parent.removeEventListener("focusout", onLeave);
      };
    },
    { scope: rootRef },
  );

  return (
    <span
      ref={rootRef}
      className={`relative inline-flex items-center gap-3 pb-1 ${className}`}
    >
      {children}
      <span
        ref={lineRef}
        aria-hidden="true"
        className={`absolute right-0 bottom-0 left-0 h-px origin-left will-change-transform ${lineClassName}`}
      />
    </span>
  );
}
