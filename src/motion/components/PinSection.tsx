"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { MOTION_CONFIG, TRIGGER_START } from "@/motion/tokens";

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
            start: TRIGGER_START.pin,
            end: "bottom bottom",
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

  return (
    <div ref={containerRef} className={`vva-grid items-start ${className}`}>
      <div ref={leftPinRef} className="col-span-4 lg:col-span-5 lg:py-8">
        {leftContent}
        <div
          aria-hidden="true"
          className={`mt-8 hidden h-px w-full overflow-hidden lg:block ${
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

      <ol className="col-span-4 mt-8 space-y-6 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:space-y-12">
        {steps.map((step, idx) => {
          const active = idx === activeIndex;
          return (
            <li
              key={step.numeral}
              data-pin-step={idx}
              className={`border-t pt-6 transition-opacity duration-500 ${
                isForest ? "border-white/20" : "border-forest/20"
              } ${active ? "opacity-100" : "lg:opacity-45"}`}
            >
              <div className="flex items-baseline gap-5">
                <span
                  className={`font-serif text-2xl ${
                    isForest ? "text-gold" : "text-forest/65"
                  }`}
                >
                  {step.numeral}
                </span>
                <div>
                  <h3 className="text-h3 font-serif">{step.title}</h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isForest ? "text-white/80" : "text-forest/80"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
