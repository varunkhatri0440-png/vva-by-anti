"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerLenis } from "@/motion/lenisStore";
import { registerGsap } from "@/motion/registerGsap";
import { MOTION_CONFIG } from "@/motion/tokens";

interface SmoothScrollProps {
  children: React.ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    registerGsap();
    document.documentElement.dataset.motionReady = "true";

    const mediaQuery = window.matchMedia(MOTION_CONFIG.reducedMotionQuery);
    let lenis: Lenis | null = null;
    let tick: ((timeSeconds: number) => void) | null = null;
    let cancelled = false;

    const teardown = () => {
      if (tick) {
        gsap.ticker.remove(tick);
        tick = null;
      }
      if (lenis) {
        lenis.off("scroll", ScrollTrigger.update);
        lenis.destroy();
        lenis = null;
      }
      registerLenis(null);
      document.documentElement.dataset.lenisActive = "false";
    };

    const setup = async () => {
      teardown();

      if (mediaQuery.matches) {
        document.documentElement.classList.remove("js-motion");
        return;
      }

      document.documentElement.classList.add("js-motion");

      const { default: Lenis } = await import("lenis");
      if (cancelled || mediaQuery.matches) return;

      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
      });

      lenis.on("scroll", ScrollTrigger.update);

      // GSAP ticker passes seconds; Lenis raf expects milliseconds.
      tick = (timeSeconds: number) => {
        lenis?.raf(timeSeconds * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      registerLenis(lenis);
      document.documentElement.dataset.lenisActive = "true";
    };

    const onPreferenceChange = () => {
      void setup();
    };

    void setup();
    mediaQuery.addEventListener("change", onPreferenceChange);

    return () => {
      cancelled = true;
      mediaQuery.removeEventListener("change", onPreferenceChange);
      teardown();
    };
  }, []);

  return <>{children}</>;
}
