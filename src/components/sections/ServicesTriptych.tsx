"use client";

import { useRef } from "react";
import { TransitionLink } from "@/motion/transitions/TransitionLink";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { SERVICE_DIVISIONS } from "@/lib/siteConfig";
import { ProjectHoverGrid } from "@/motion/components/ProjectHoverGrid";
import { RevealBatch } from "@/motion/components/RevealBatch";
import { useParallax } from "@/motion/hooks/useParallax";

export function ServicesTriptych() {
  const containerRef = useRef<HTMLDivElement>(null);
  const middleCardRef = useRef<HTMLDivElement>(null);

  useParallax(containerRef, middleCardRef, { percent: 8 });

  return (
    <div ref={containerRef}>
      <ProjectHoverGrid className="mt-12 md:mt-16">
        <RevealBatch
          selector="[data-reveal-item]"
          className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8 lg:items-start lg:gap-10"
        >
          {SERVICE_DIVISIONS.map((division, idx) => {
            const isMiddle = idx === 1;
            return (
              <div
                key={division.id}
                ref={isMiddle ? middleCardRef : undefined}
                data-reveal-item
                data-project-card
                className={isMiddle ? "lg:mt-20" : ""}
              >
                <TransitionLink
                  href={division.href}
                  data-cursor="explore"
                  className="group focus-visible:outline-forest block focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <div className="overflow-hidden">
                    <div data-hover-image className="will-change-transform">
                      <PlaceholderImage
                        aspect="4:5"
                        slot={`home-division-${division.id}`}
                      />
                    </div>
                  </div>

                  <div className="border-forest/20 mt-5 border-t pt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-forest/75 font-serif text-sm tracking-[0.2em]">
                        {division.number}
                      </span>
                      <span className="text-forest/80 group-hover:text-forest text-[length:var(--text-label)] tracking-[0.16em] uppercase transition-colors duration-300">
                        Explore Division
                      </span>
                    </div>
                    <h3 className="text-h3 mt-2 font-serif leading-tight font-light">
                      {division.label}
                    </h3>
                    <p className="text-forest/80 mt-2 text-sm leading-relaxed">
                      {division.summary}
                    </p>
                  </div>
                </TransitionLink>
              </div>
            );
          })}
        </RevealBatch>
      </ProjectHoverGrid>
    </div>
  );
}
