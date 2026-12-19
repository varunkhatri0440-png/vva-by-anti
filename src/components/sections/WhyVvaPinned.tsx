"use client";

import { useEffect, useRef } from "react";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { PinSection, type PinStepItem } from "@/motion/components/PinSection";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";

export interface WhyVvaCopy {
  eyebrow: string;
  headingLead: string;
  headingItalic: string;
  body: string;
  differentiators: readonly PinStepItem[];
}

export function WhyVvaPinned({ whyVva }: { whyVva: WhyVvaCopy }) {
  const probeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const probe = probeRef.current;
    if (!probe) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      probe.setAttribute("data-progress", "100");
      return;
    }

    let cancelled = false;
    let trigger: { kill: () => void } | null = null;

    void ensureScrollTrigger().then((ScrollTrigger) => {
      if (cancelled) return;
      trigger = ScrollTrigger.create({
        trigger: probe,
        start: "top bottom",
        end: "bottom top",
        refreshPriority: -1,
        onUpdate: (self) => {
          probe.setAttribute("data-progress", self.progress.toFixed(3));
        },
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      trigger?.kill();
    };
  }, []);

  return (
    <Section surface="forest" id="why-vva">
      <div ref={probeRef} data-scroll-probe data-progress="0">
        <PinSection
          surface="forest"
          steps={whyVva.differentiators}
          leftContent={
            <div>
              <SectionHeading eyebrow={whyVva.eyebrow} surface="forest">
                {whyVva.headingLead}
                <em className="text-gold font-light italic">{whyVva.headingItalic}</em>
              </SectionHeading>
              <p className="text-body mt-6 max-w-md leading-relaxed text-white/85">
                {whyVva.body}
              </p>
            </div>
          }
        />
      </div>
    </Section>
  );
}
