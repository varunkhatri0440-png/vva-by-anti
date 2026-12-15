"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import {
  ensureDrawSVG,
  ensureScrollTrigger,
  registerGsap,
  scheduleScrollTriggerRefresh,
} from "@/motion/registerGsap";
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

          const strokes = svgRef.current.querySelectorAll(
            "path, rect, line, circle, polygon",
          );

          tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 82%",
              end: "bottom 42%",
              scrub: MOTION_CONFIG.pinScrubLag,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            strokes,
            { drawSVG: "0%" },
            { drawSVG: "100%", stagger: 0.04, ease: EASE.scrub },
            0,
          );

          if (photo && resolveIntoPhoto) {
            tl.fromTo(photo, { opacity: 0 }, { opacity: 1, ease: EASE.scrub }, 0.52);
          }

          scheduleScrollTriggerRefresh();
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
      className={`border-forest/25 relative overflow-hidden border bg-[#0F2A20] ${
        aspect === "16:9" ? "aspect-video" : "aspect-[3/2]"
      } ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 68% 35%, rgba(180,154,114,0.12), transparent 62%), linear-gradient(rgba(232,226,214,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(232,226,214,0.04) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 40px 40px, 40px 40px",
      }}
    >
      <div
        aria-hidden="true"
        className="text-gold/80 pointer-events-none absolute top-4 left-5 z-10 flex items-center gap-3 font-sans text-[10px] tracking-[0.22em] uppercase"
      >
        <span>Architectural Masterplan &middot; Scale 1:100</span>
      </div>

      <svg
        ref={svgRef}
        aria-hidden="true"
        viewBox="0 0 800 450"
        fill="none"
        className="text-gold h-full w-full p-6 md:p-10"
      >
        {/* Outer Boundary & Structural Datum Grid */}
        <rect
          x="36"
          y="36"
          width="728"
          height="378"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <line
          x1="36"
          y1="190"
          x2="764"
          y2="190"
          stroke="#E8E2D6"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <line
          x1="305"
          y1="36"
          x2="305"
          y2="414"
          stroke="#E8E2D6"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <line
          x1="545"
          y1="36"
          x2="545"
          y2="414"
          stroke="#E8E2D6"
          strokeOpacity="0.35"
          strokeWidth="0.9"
        />

        {/* Pavilion Courtyard Volume */}
        <rect
          x="74"
          y="70"
          width="195"
          height="90"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <rect
          x="338"
          y="72"
          width="172"
          height="210"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        {/* Reflective courtyard pool plane */}
        <rect
          x="362"
          y="102"
          width="124"
          height="148"
          stroke="#E8E2D6"
          strokeOpacity="0.7"
          strokeWidth="1"
        />

        {/* Staircase Treads & Cantilever */}
        <line x1="88" y1="230" x2="262" y2="230" stroke="currentColor" strokeWidth="1" />
        <line x1="88" y1="246" x2="262" y2="246" stroke="currentColor" strokeWidth="1" />
        <line x1="88" y1="262" x2="262" y2="262" stroke="currentColor" strokeWidth="1" />
        <line x1="88" y1="278" x2="262" y2="278" stroke="currentColor" strokeWidth="1" />
        <line x1="88" y1="294" x2="262" y2="294" stroke="currentColor" strokeWidth="1" />

        {/* Entrance Door Swing Arc & Circular Rotunda Compass */}
        <path
          d="M305 112 C348 112 378 142 378 190"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M545 316 C595 316 632 276 632 225"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="658" cy="118" r="52" stroke="currentColor" strokeWidth="1.1" />
        <circle
          cx="658"
          cy="118"
          r="26"
          stroke="#E8E2D6"
          strokeOpacity="0.65"
          strokeWidth="0.9"
        />
        <line
          x1="600"
          y1="118"
          x2="716"
          y2="118"
          stroke="#E8E2D6"
          strokeOpacity="0.5"
          strokeWidth="0.8"
        />
        <line
          x1="658"
          y1="60"
          x2="658"
          y2="176"
          stroke="#E8E2D6"
          strokeOpacity="0.5"
          strokeWidth="0.8"
        />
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
            <PlaceholderImage aspect={aspect} slot={slot} className="h-full border-0" />
          )}
        </div>
      ) : null}
    </div>
  );
}
