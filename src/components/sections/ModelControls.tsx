"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, STUDIO } from "@/motion/tokens";
import { usePageReady } from "@/motion/hooks/usePageReady";

export function ModelControls({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [separate, setSeparate] = useState(false);
  const ready = usePageReady();
  const played = useRef(false);
  useGSAP(
    () => {
      if (!ready || !root.current || played.current) return;
      registerGsap();
      const mm = gsap.matchMedia();
      mm.add(STUDIO.motion, () => {
        const html = document.documentElement;
        if (
          !html.classList.contains("js-motion") ||
          html.classList.contains("motion-failed")
        )
          return;
        played.current = true;
        gsap.from(".residence", {
          clipPath: STUDIO.viewFrom,
          duration: DUR.heroMedia,
          ease: EASE.inOut,
          clearProps: "clipPath",
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );
  useGSAP(
    () => {
      registerGsap();
      const mm = gsap.matchMedia();
      const levels = root.current?.querySelectorAll("[data-level]");
      if (!levels) return;
      mm.add(STUDIO.motion, () => {
        const animation = gsap.timeline({
          paused: true,
          defaults: { duration: DUR.reveal, ease: EASE.inOut },
        });
        const offsets = [STUDIO.floorDrop, STUDIO.storyDrop, STUDIO.roofLift];
        levels.forEach((el, i) => animation.to(el, { y: offsets[i] }, 0));
        const button = root.current?.querySelector("button");
        animation.progress(button?.getAttribute("aria-pressed") === "true" ? 1 : 0);
        const toggle = () => animation.reversed(!animation.reversed()).paused(false);
        animation.reversed(!animation.progress());
        button?.addEventListener("click", toggle);
        return () => button?.removeEventListener("click", toggle);
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <div
      ref={root}
      className="study-model"
      style={
        {
          "--roof": STUDIO.roofLift + "px",
          "--base": STUDIO.floorDrop + "px",
          "--storey": STUDIO.storyDrop + "px",
        } as React.CSSProperties
      }
      data-exploded={separate}
    >
      {children}
      <button
        type="button"
        aria-pressed={separate}
        aria-label={separate ? "Assemble floors" : "Separate floors"}
        className="model-switch"
        onClick={() => setSeparate((s) => !s)}
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
        >
          <path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5" />
        </svg>
        {separate ? "Assemble floors" : "Separate floors"}
      </button>
    </div>
  );
}
