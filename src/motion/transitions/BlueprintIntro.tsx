"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

// The first visit draws the masthead datum without blocking reading or navigation.
export function BlueprintIntro() {
  const rule = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    registerGsap();
    const root = document.documentElement;
    const done = () => {
      root.dataset.introState = "done";
    };
    let played = false;
    try {
      played = sessionStorage.getItem("vva-intro-played") === "1";
      sessionStorage.setItem("vva-intro-played", "1");
    } catch {
      played = true;
    }
    if (
      played ||
      window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches ||
      root.classList.contains("motion-lite")
    ) {
      done();
      return;
    }
    root.dataset.introState = "active";
    gsap.fromTo(
      rule.current,
      { scaleX: 0 },
      { scaleX: 1, duration: DUR.hairline, ease: EASE.inOut, onComplete: done },
    );
    return done;
  }, []);
  return (
    <div
      aria-hidden="true"
      ref={rule}
      className="intro-rule bg-gold pointer-events-none fixed inset-x-0 z-40 h-px origin-left"
    />
  );
}
