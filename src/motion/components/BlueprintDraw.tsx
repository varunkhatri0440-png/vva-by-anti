"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { ensureDrawSVG, ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { EASE, MOTION_CONFIG } from "@/motion/tokens";

interface BlueprintDrawProps {
  slot?: string;
  image?: { src: string; alt: string } | null;
  aspect?: "16:9" | "3:2";
  resolveIntoPhoto?: boolean;
  className?: string;
}

export function BlueprintDraw({
  slot = "architecture-blueprint-resolution",
  image = null,
  aspect = "16:9",
  resolveIntoPhoto = true,
  className = "",
}: BlueprintDrawProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const photoLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const container = containerRef.current;
    const svg = svgRef.current;
    const photo = photoLayerRef.current;
    if (!container || !svg) return;

    let cancelled = false;
    let tl: gsap.core.Timeline | null = null;
    const mm = gsap.matchMedia();

    mm.add(
      {
        reduced: MOTION_CONFIG.reducedMotionQuery,
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { reduced } = ctx.conditions as { reduced: boolean };
        if (reduced) {
          if (photo && resolveIntoPhoto) {
            gsap.set(photo, { opacity: 1 });
          }
          return;
        }

        const run = async () => {
          await Promise.all([ensureDrawSVG(), ensureScrollTrigger()]);
          if (cancelled || !containerRef.current || !svgRef.current) return;

          const strokes = svgRef.current.querySelectorAll("path, rect, line, circle");

          tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              end: "bottom 45%",
              scrub: MOTION_CONFIG.pinScrubLag,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            strokes,
            { drawSVG: "0%" },
            { drawSVG: "100%", stagger: 0.06, ease: EASE.scrub },
            0,
          );

          if (photo && resolveIntoPhoto) {
            tl.fromTo(photo, { opacity: 0 }, { opacity: 1, ease: EASE.scrub }, 0.55);
          }
        };

        void run();
      },
    );

    return () => {
      cancelled = true;
      tl?.scrollTrigger?.kill();
      tl?.kill();
      mm.revert();
    };
  }, [resolveIntoPhoto]);

  return (
    <div
      ref={containerRef}
      className={`border-forest/20 relative overflow-hidden border bg-white ${
        aspect === "16:9" ? "aspect-video" : "aspect-[3/2]"
      } ${className}`}
    >
      <svg
        ref={svgRef}
        aria-hidden="true"
        viewBox="0 0 800 450"
        fill="none"
        className="text-gold h-full w-full p-6"
      >
        <rect
          x="32"
          y="32"
          width="736"
          height="386"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <line
          x1="32"
          y1="185"
          x2="768"
          y2="185"
          stroke="#173F30"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <line
          x1="310"
          y1="32"
          x2="310"
          y2="418"
          stroke="#173F30"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <line x1="540" y1="185" x2="540" y2="418" stroke="currentColor" strokeWidth="1" />
        <path
          d="M310 115C348 115 375 142 375 185"
          stroke="currentColor"
          strokeWidth="1"
        />
        <rect
          x="74"
          y="70"
          width="190"
          height="80"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="654" cy="108" r="46" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      {resolveIntoPhoto ? (
        <div
          ref={photoLayerRef}
          className="absolute inset-0 opacity-0 will-change-[opacity]"
        >
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image.src} alt={image.alt} className="h-full w-full object-cover" />
          ) : (
            <PlaceholderImage aspect={aspect} slot={slot} className="h-full" />
          )}
        </div>
      ) : null}
    </div>
  );
}
