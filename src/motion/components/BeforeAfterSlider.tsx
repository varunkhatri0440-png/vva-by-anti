"use client";

import { useEffect, useRef, useState } from "react";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { ensureObserver, registerGsap } from "@/motion/registerGsap";

interface BeforeAfterSliderProps {
  beforeSlot?: string;
  afterSlot?: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeSlot = "interior-before-condition",
  afterSlot = "interior-after-completion",
  beforeLabel = "Existing Condition",
  afterLabel = "Completed Space",
  className = "",
}: BeforeAfterSliderProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);

  useEffect(() => {
    registerGsap();
    const stage = stageRef.current;
    if (!stage) return;

    let cancelled = false;
    let observerInstance: { kill: () => void } | null = null;

    const updateFromClientX = (clientX: number | undefined) => {
      if (typeof clientX !== "number") return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0) return;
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

    return () => {
      cancelled = true;
      observerInstance?.kill();
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <div
        ref={stageRef}
        className="border-forest/20 [container-type:inline-size] relative aspect-video w-full touch-pan-y overflow-hidden border select-none"
      >
        <div className="absolute inset-0">
          <PlaceholderImage
            aspect="16:9"
            slot={beforeSlot}
            label={beforeLabel}
            className="h-full w-full border-0"
          />
        </div>

        <div
          className="absolute inset-0 bg-white/95"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <PlaceholderImage
            aspect="16:9"
            slot={afterSlot}
            label={afterLabel}
            className="h-full w-full border-0"
          />
        </div>

        <div
          aria-hidden="true"
          className="bg-gold pointer-events-none absolute inset-y-0 left-0 w-px will-change-transform"
          style={{ transform: `translate3d(${percent}cqw, 0, 0)` }}
        />

        <span
          aria-hidden="true"
          className="border-gold bg-forest pointer-events-none absolute top-1/2 left-0 -ml-5 flex h-10 w-10 -translate-y-1/2 items-center justify-center border text-xs tracking-tighter text-white will-change-transform"
          style={{ transform: "translateX(" + percent + "cqw)" }}
        >
          &#8596;
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <span className="text-forest/75 text-xs tracking-[0.14em] uppercase">
          {beforeLabel} / {afterLabel}: {percent}%
        </span>
        <label className="flex items-center gap-3 text-xs tracking-[0.14em] uppercase">
          <span className="sr-only">Adjust before and after comparison slider</span>
          <input
            type="range"
            min={5}
            max={95}
            value={percent}
            onChange={(e) => setPercent(Number(e.target.value))}
            aria-label="Before and after comparison percentage"
            className="accent-forest focus-visible:outline-forest h-1.5 w-48 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
          />
        </label>
      </div>
    </div>
  );
}
