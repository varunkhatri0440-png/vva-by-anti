"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ensureScrollTrigger } from "@/motion/registerGsap";
import { STUDIO, EASE } from "@/motion/tokens";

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
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, safe) => {
      const el = ref.current;
      if (
        !el ||
        !safe ||
        steps.length < 2 ||
        document.documentElement.matches(".motion-lite,.motion-failed")
      )
        return;
      let cancelled = false;
      const mm = gsap.matchMedia();
      const setup = safe(() => {
        mm.add(STUDIO.pin, () => {
          const count = el.querySelector<HTMLElement>("[data-step-number]")!;
          const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-pin-step]"));
          const intro = el.querySelector<HTMLElement>(".chapter-intro")!;
          el.dataset.reading = "true";
          let last = 0;
          cards[0]?.setAttribute("data-current", "");
          const measure = () => {
            el.dataset.reading = String(
              intro.offsetHeight < innerHeight - STUDIO.stickyClearance,
            );
          };
          measure();
          gsap.fromTo(
            el.querySelector(".chapter-progress"),
            { scaleX: 1 / cards.length },
            {
              scaleX: 1,
              ease: EASE.scrub,
              scrollTrigger: {
                trigger: cards[0],
                endTrigger: cards[cards.length - 1],
                start: STUDIO.stepCenter,
                end: STUDIO.stepCenter,
                scrub: true,
                invalidateOnRefresh: true,
                onRefresh: measure,
                onUpdate: ({ progress }) => {
                  const current = Math.round(progress * (cards.length - 1));
                  if (current === last) return;
                  cards[last]?.removeAttribute("data-current");
                  cards[current]?.setAttribute("data-current", "");
                  count.textContent = steps[current]!.numeral;
                  last = current;
                },
              },
            },
          );
          return () => {
            delete el.dataset.reading;
            cards.forEach((card) => card.removeAttribute("data-current"));
            count.textContent = steps[0]!.numeral;
          };
        });
      });
      void ensureScrollTrigger().then(() => {
        if (!cancelled) setup();
      });
      return () => {
        cancelled = true;
        mm.revert();
      };
    },
    { scope: ref, dependencies: [steps], revertOnUpdate: true },
  );
  return (
    <div ref={ref} className={`chapter ${className}`} data-theme={surface}>
      <div className="chapter-intro">
        {leftContent}
        <div aria-hidden="true" className="chapter-meter">
          <span data-step-number="">{steps[0]?.numeral}</span>
          <div>
            <div className="chapter-progress" />
          </div>
          <span>{String(steps.length).padStart(2, "0")}</span>
        </div>
      </div>
      <ol>
        {steps.map((step, i) => (
          <li key={step.numeral} data-pin-step={i}>
            <span className="text-xs tracking-widest">{step.numeral}</span>
            <h3 className="my-3 font-serif text-[clamp(1.7rem,3vw,3rem)]">
              {step.title}
            </h3>
            <p className="max-w-[54ch] leading-relaxed">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
