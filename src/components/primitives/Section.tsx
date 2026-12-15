"use client";

import { useEffect, useRef } from "react";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";

export type SurfaceTheme = "white" | "beige" | "forest";

interface SectionProps {
  surface: SurfaceTheme;
  children: React.ReactNode;
  id?: string;
  className?: string;
  padded?: boolean;
}

const SURFACE_CLASSES: Record<SurfaceTheme, string> = {
  white: "bg-white text-forest",
  beige: "bg-beige text-forest",
  forest: "bg-forest text-white",
};

export function Section({
  surface,
  children,
  id,
  className = "",
  padded = true,
}: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = sectionRef.current;
    if (!el) return;

    const applyTheme = () => {
      document.documentElement.dataset.headerTheme = surface;
    };

    let cancelled = false;
    let st: { kill: () => void } | null = null;

    void ensureScrollTrigger().then((ScrollTrigger) => {
      if (cancelled) return;
      st = ScrollTrigger.create({
        trigger: el,
        start: "top 50%",
        end: "bottom 50%",
        onEnter: applyTheme,
        onEnterBack: applyTheme,
      });
    });

    return () => {
      cancelled = true;
      st?.kill();
    };
  }, [surface]);

  return (
    <section
      ref={sectionRef}
      id={id}
      data-surface={surface}
      className={`${SURFACE_CLASSES[surface]} ${padded ? "vva-section" : ""} transition-colors duration-[800ms] ease-out ${className}`}
    >
      {children}
    </section>
  );
}
