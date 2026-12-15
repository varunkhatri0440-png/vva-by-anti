"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { registerLenis } from "@/motion/lenisStore";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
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
    let scrollHandler: (() => void) | null = null;
    let cancelled = false;

    const teardown = () => {
      if (tick) {
        gsap.ticker.remove(tick);
        tick = null;
      }
      if (lenis) {
        if (scrollHandler) {
          lenis.off("scroll", scrollHandler);
          scrollHandler = null;
        }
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

      const [{ default: LenisCtor }, ScrollTrigger] = await Promise.all([
        import("lenis"),
        ensureScrollTrigger(),
      ]);
      if (cancelled || mediaQuery.matches) return;

      lenis = new LenisCtor({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
      });

      scrollHandler = () => ScrollTrigger.update();
      lenis.on("scroll", scrollHandler);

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
