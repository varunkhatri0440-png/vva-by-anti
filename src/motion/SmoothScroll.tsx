"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { registerLenis } from "@/motion/lenisStore";
import {
  ensureScrollTrigger,
  preserveFocus,
  registerGsap,
  resolveHashTargetY,
} from "@/motion/registerGsap";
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
    let anchorHandler: ((event: MouseEvent) => void) | null = null;
    let cancelled = false;

    const teardown = () => {
      if (anchorHandler) {
        document.removeEventListener("click", anchorHandler);
        anchorHandler = null;
      }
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
        anchors: false,
      });

      anchorHandler = (event: MouseEvent) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        const anchor =
          event.target instanceof Element
            ? event.target.closest<HTMLAnchorElement>("a[href]")
            : null;
        if (!anchor || anchor.target || anchor.hasAttribute("download")) return;

        const rawHref = anchor.getAttribute("href");
        if (!rawHref || !rawHref.includes("#")) return;

        let parsed: URL;
        try {
          parsed = new URL(anchor.href, window.location.href);
        } catch {
          return;
        }
        if (
          parsed.origin !== window.location.origin ||
          parsed.pathname !== window.location.pathname ||
          !lenis
        ) {
          return;
        }

        const preTarget = resolveHashTargetY(parsed.hash);
        if (preTarget === null) return;

        event.preventDefault();
        window.history.replaceState(null, "", parsed.hash);
        preserveFocus(document, () => {
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        });

        const targetY = resolveHashTargetY(parsed.hash) ?? preTarget;
        if (Math.abs(lenis.scroll - window.scrollY) > 10) {
          lenis.scrollTo(window.scrollY, { immediate: true, force: true });
        }
        lenis.scrollTo(targetY, {
          duration: 0.72,
          force: true,
          onComplete: () => ScrollTrigger.update(),
        });
      };
      document.addEventListener("click", anchorHandler);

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
