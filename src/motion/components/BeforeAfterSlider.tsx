"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { LineFormPlate } from "@/components/studies/LineFormPlate";
import { ensureObserver, ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { EASE, MOTION_CONFIG } from "@/motion/tokens";

interface BeforeAfterSliderProps {
  beforeSlot?: string;
  afterSlot?: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

const PRESETS = [
  { label: "Outline", value: 15 },
  { label: "Split", value: 50 },
  { label: "Form", value: 85 },
] as const;

export function BeforeAfterSlider({
  beforeSlot = "interior-before-condition",
  afterSlot = "interior-after-completion",
  beforeLabel = "Outline",
  afterLabel = "Form",
  className = "",
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const userControlled = useRef(false);
  const scrubTween = useRef<gsap.core.Tween | null>(null);
  const glideTween = useRef<gsap.core.Tween | null>(null);
  const [percent, setPercent] = useState(50);

  const releaseAutoScroll = useCallback(() => {
    userControlled.current = true;
    scrubTween.current?.scrollTrigger?.kill();
    scrubTween.current?.kill();
    scrubTween.current = null;
  }, []);

  const glideToPreset = useCallback(
    (target: number) => {
      releaseAutoScroll();
      glideTween.current?.kill();

      if (window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches) {
        setPercent(target);
        return;
      }

      const proxy = { p: percent };
      glideTween.current = gsap.to(proxy, {
        p: target,
        duration: 0.65,
        ease: EASE.inOut,
        onUpdate: () => {
          setPercent(Math.round(proxy.p));
        },
      });
    },
    [percent, releaseAutoScroll],
  );

  useEffect(() => {
    registerGsap();
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    let cancelled = false;
    let observerInstance: { kill: () => void } | null = null;
    const reduced =
      window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches ||
      document.documentElement.matches(".motion-lite,.motion-failed");

    const updateFromClientX = (clientX: number | undefined) => {
      if (typeof clientX !== "number") return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0) return;
      releaseAutoScroll();
      glideTween.current?.kill();
      const raw = ((clientX - rect.left) / rect.width) * 100;
      setPercent(Math.round(Math.min(95, Math.max(5, raw))));
    };

    void ensureObserver().then((Observer) => {
      if (cancelled) return;
      observerInstance = Observer.create({
        target: stage,
        type: "pointer,touch",
        onDrag: (self) => {
          updateFromClientX(self.x);
        },
        onPress: (self) => {
          updateFromClientX(self.x);
        },
      });
    });

    if (!reduced) {
      void ensureScrollTrigger().then((ScrollTrigger) => {
        if (cancelled || userControlled.current) return;
        const proxy = { p: 22 };
        scrubTween.current = gsap.to(proxy, {
          p: 78,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 90%",
            end: "center 52%",
            refreshPriority: -1,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            if (!userControlled.current) {
              setPercent(Math.round(proxy.p));
            }
          },
        });
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      observerInstance?.kill();
      scrubTween.current?.scrollTrigger?.kill();
      scrubTween.current?.kill();
      glideTween.current?.kill();
    };
  }, [releaseAutoScroll]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      data-before-slot={beforeSlot}
      data-after-slot={afterSlot}
    >
      <div
        ref={stageRef}
        className="border-forest/20 [container-type:inline-size] relative aspect-video w-full cursor-ew-resize touch-pan-y overflow-hidden border bg-white/70 select-none"
      >
        {/* Base Layer: Precision Architectural Drafting CAD Outline */}
        <div className="absolute inset-0">
          <LineFormPlate variant="outline" />
        </div>

        {/* Clipped Layer: Materialized VVA Vaulted Luxury Form */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <LineFormPlate variant="form" />
        </div>

        {/* Subtle Architectural Edge State Tags */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-3.5 z-10 flex items-center gap-2"
        >
          <span className="bg-forest/90 border-gold/40 border px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-xs">
            {afterLabel}
          </span>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 right-3.5 z-10"
        >
          <span className="border-forest/20 text-forest border bg-white/90 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase backdrop-blur-xs">
            {beforeLabel}
          </span>
        </div>

        {/* Vertical Optical Divider Rule */}
        <div
          aria-hidden="true"
          className="bg-gold pointer-events-none absolute inset-y-0 left-0 w-[1.5px] will-change-transform"
          style={{ transform: `translate3d(${percent}cqw, 0, 0)` }}
        />

        {/* Sleek Circular Optical Lens Grip (positioned below central arch oculus) */}
        <span
          aria-hidden="true"
          className="border-gold bg-forest/95 pointer-events-none absolute top-[68%] left-0 -ml-5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border text-xs text-white shadow-sm will-change-transform"
          style={{ transform: `translate3d(${percent}cqw, 0, 0)` }}
        >
          &#8596;
        </span>
      </div>

      {/* Controls Bar: Tabular Readout + Stage Presets + Native Accessible Slider */}
      <div className="border-forest/15 mt-4 flex flex-wrap items-center justify-between gap-4 border-t pt-3.5">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-forest/80 text-xs font-medium tracking-[0.14em] uppercase tabular-nums">
            {beforeLabel} / {afterLabel}: {percent}%
          </span>

          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="Quick comparison presets"
          >
            {PRESETS.map((preset) => {
              const active = Math.abs(percent - preset.value) <= 4;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => glideToPreset(preset.value)}
                  aria-pressed={active}
                  className={`min-h-11 border px-3 text-[10px] font-medium tracking-[0.14em] uppercase transition-colors ${
                    active
                      ? "border-forest bg-forest text-white"
                      : "border-forest/25 text-forest hover:border-gold bg-transparent"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex items-center gap-3 text-xs tracking-[0.14em] uppercase">
          <span className="sr-only">Adjust before and after comparison slider</span>
          <input
            type="range"
            min={5}
            max={95}
            value={percent}
            onChange={(e) => {
              releaseAutoScroll();
              glideTween.current?.kill();
              setPercent(Number(e.target.value));
            }}
            aria-label="Before and after comparison percentage"
            className="accent-forest focus-visible:outline-forest h-1.5 w-48 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
          />
        </label>
      </div>
    </div>
  );
}
