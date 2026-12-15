"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  ensureScrollTrigger,
  registerGsap,
  scheduleScrollTriggerRefresh,
} from "@/motion/registerGsap";
import { MOTION_CONFIG } from "@/motion/tokens";

export interface PinStepItem {
  numeral: string;
  title: string;
  description: string;
}

interface PinSectionProps {
  leftContent: React.ReactNode;
  steps: readonly PinStepItem[];
  surface?: "forest" | "white" | "beige";
  className?: string;
}

export function PinSection({
  leftContent,
  steps,
  surface = "forest",
  className = "",
}: PinSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftPinRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    registerGsap();
    const container = containerRef.current;
    const leftPin = leftPinRef.current;
    if (!container || !leftPin || steps.length === 0) return;
    if (document.documentElement.classList.contains("motion-lite")) return;

    let cancelled = false;
    let st: { kill: () => void } | null = null;
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: MOTION_CONFIG.desktopQuery,
        reduced: MOTION_CONFIG.reducedMotionQuery,
      },
      (ctx) => {
        const { desktop, reduced } = ctx.conditions as {
          desktop: boolean;
          reduced: boolean;
        };
        if (reduced || !desktop) return;

        void ensureScrollTrigger().then((ScrollTrigger) => {
          if (cancelled || !containerRef.current || !leftPinRef.current) return;

          st = ScrollTrigger.create({
            trigger: containerRef.current,
            pin: leftPinRef.current,
            start: "top 14%",
            end: "bottom 78%",
            scrub: MOTION_CONFIG.pinScrubLag,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                steps.length - 1,
                Math.floor(self.progress * steps.length),
              );
              setActiveIndex(nextIdx);
            },
          });

          scheduleScrollTriggerRefresh();
        });
      },
    );

    return () => {
      cancelled = true;
      st?.kill();
      mm.revert();
    };
  }, [steps.length]);

  const isForest = surface === "forest";
  const activeNumeral = String(activeIndex + 1).padStart(2, "0");
  const totalNumeral = String(steps.length).padStart(2, "0");

  return (
    <div ref={containerRef} className={`vva-grid items-start ${className}`}>
      <div ref={leftPinRef} className="col-span-4 lg:col-span-5 lg:py-6">
        {leftContent}

        <div className="mt-10 hidden items-end justify-between gap-4 lg:flex">
          <div className="flex items-baseline gap-2">
            <span
              className={`font-serif text-4xl font-light ${
                isForest ? "text-gold" : "text-forest"
              }`}
            >
              {activeNumeral}
            </span>
            <span
              className={`text-xs tracking-[0.18em] uppercase ${
                isForest ? "text-white/60" : "text-forest/65"
              }`}
            >
              / {totalNumeral}
            </span>
          </div>
          <span
            className={`text-[11px] tracking-[0.18em] uppercase ${
              isForest ? "text-white/75" : "text-forest/80"
            }`}
          >
            {steps[activeIndex]?.title}
          </span>
        </div>

        <div
          aria-hidden="true"
          className={`mt-4 hidden h-px w-full overflow-hidden lg:block ${
            isForest ? "bg-white/15" : "bg-forest/15"
          }`}
        >
          <div
            style={{
              transform: `scaleX(${(activeIndex + 1) / Math.max(1, steps.length)})`,
            }}
            className="bg-gold h-full w-full origin-left transition-transform duration-500 ease-out"
          />
        </div>
      </div>

      <ol className="col-span-4 mt-8 space-y-6 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:space-y-0">
        {steps.map((step, idx) => {
          const active = idx === activeIndex;
          return (
            <li
              key={step.numeral}
              data-pin-step={idx}
              className={`border-t py-6 transition-all duration-500 lg:flex lg:min-h-[34vh] lg:flex-col lg:justify-center lg:py-10 ${
                active
                  ? "border-gold opacity-100"
                  : `${isForest ? "border-white/20" : "border-forest/20"} lg:opacity-40`
              }`}
            >
              <span
                className={`mb-3 block font-sans text-xs tracking-[0.2em] uppercase ${
                  isForest ? "text-gold" : active ? "text-forest" : "text-forest/80"
                }`}
              >
                {step.numeral}
              </span>
              <h3 className="text-h3 mb-3 font-serif font-light">{step.title}</h3>
              <p
                className={`text-body max-w-[52ch] leading-relaxed ${
                  isForest ? "text-white/85" : "text-forest/85"
                }`}
              >
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
