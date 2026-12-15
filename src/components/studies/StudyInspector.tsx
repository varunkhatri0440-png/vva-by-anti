"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { usePageReady } from "@/motion/hooks/usePageReady";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, STUDIO } from "@/motion/tokens";

interface StudyInspectorProps {
  children: React.ReactNode;
  idleLabel: string;
  activeLabel: string;
  surface?: "light" | "forest";
  className?: string;
}

/** Shared architectural drawing inspector with compositor-only GSAP layer motion. */
export function StudyInspector({
  children,
  idleLabel,
  activeLabel,
  surface = "light",
  className = "",
}: StudyInspectorProps) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const ready = usePageReady();
  const revealed = useRef(false);

  useGSAP(
    () => {
      if (!ready || !root.current || revealed.current) return;
      registerGsap();
      const mm = gsap.matchMedia();
      mm.add(STUDIO.motion, () => {
        const html = document.documentElement;
        if (
          !html.classList.contains("js-motion") ||
          html.classList.contains("motion-failed")
        )
          return;
        const canvas = root.current?.querySelector<HTMLElement>("[data-study-canvas]");
        if (!canvas) return;
        revealed.current = true;
        gsap.from(canvas, {
          clipPath: STUDIO.viewFrom,
          duration: DUR.reveal,
          ease: EASE.out,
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
      const el = root.current;
      if (!el) return;
      const layers = el.querySelectorAll<SVGElement>("[data-study-layer]");
      if (layers.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add(STUDIO.motion, () => {
        const animation = gsap.timeline({
          paused: true,
          defaults: { duration: DUR.reveal, ease: EASE.inOut },
        });
        layers.forEach((layer) => {
          const dx = Number(layer.dataset.dx ?? "0");
          const dy = Number(layer.dataset.dy ?? "0");
          const scale = layer.dataset.scale ? Number(layer.dataset.scale) : undefined;
          const opacity = layer.dataset.opacity
            ? Number(layer.dataset.opacity)
            : undefined;
          animation.to(
            layer,
            {
              x: dx,
              y: dy,
              ...(scale !== undefined ? { scale } : {}),
              ...(opacity !== undefined ? { opacity } : {}),
            },
            0,
          );
        });
        const button = el.querySelector("button");
        animation.progress(button?.getAttribute("aria-pressed") === "true" ? 1 : 0);
        animation.reversed(!animation.progress());
        const toggle = () => animation.reversed(!animation.reversed()).paused(false);
        button?.addEventListener("click", toggle);
        return () => button?.removeEventListener("click", toggle);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const label = active ? activeLabel : idleLabel;

  return (
    <div
      ref={root}
      className={`study-model ${className}`}
      data-inspected={active}
      data-surface={surface}
    >
      {children}
      <button
        type="button"
        aria-pressed={active}
        aria-label={label}
        className="model-switch"
        onClick={() => setActive((prev) => !prev)}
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
        {label}
      </button>
    </div>
  );
}
