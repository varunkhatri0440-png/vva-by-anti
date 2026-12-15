"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { ensureObserver, registerGsap } from "@/motion/registerGsap";
import { DUR, EASE } from "@/motion/tokens";

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  projectType?: string;
  city?: string;
}

interface TestimonialsSliderProps {
  testimonials: readonly TestimonialItem[];
}

export function TestimonialsSlider({ testimonials }: TestimonialsSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const count = testimonials.length;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (count === 0) return;
      const bounded = (nextIndex + count) % count;
      setActiveIndex(bounded);

      const track = trackRef.current;
      if (!track) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        gsap.set(track, { xPercent: -bounded * 100 });
        return;
      }
      gsap.to(track, {
        xPercent: -bounded * 100,
        duration: DUR.ui,
        ease: EASE.out,
      });
    },
    [count],
  );

  useEffect(() => {
    if (count <= 1) return;
    registerGsap();
    const track = trackRef.current;
    if (!track) return;

    let cancelled = false;
    let observerInstance: { kill: () => void } | null = null;

    void ensureObserver().then((Observer) => {
      if (cancelled) return;
      observerInstance = Observer.create({
        target: track,
        type: "touch,pointer",
        dragMinimum: 24,
        onLeft: () => goTo(activeIndex + 1),
        onRight: () => goTo(activeIndex - 1),
      });
    });

    return () => {
      cancelled = true;
      observerInstance?.kill();
    };
  }, [activeIndex, count, goTo]);

  if (count === 0) {
    return null;
  }

  return (
    <Section surface="white" id="testimonials">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Client Perspectives">
          Enduring Craft, <em className="font-light italic">Verified Experiences.</em>
        </SectionHeading>

        {count > 1 ? (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous testimonial"
              className="border-forest/25 text-forest hover:border-forest focus-visible:outline-forest flex h-11 w-11 items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              &#8592;
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next testimonial"
              className="border-forest/25 text-forest hover:border-forest focus-visible:outline-forest flex h-11 w-11 items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              &#8594;
            </button>
          </div>
        ) : null}
      </div>

      <div
        className="mt-10 overflow-hidden"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(activeIndex + 1);
          if (e.key === "ArrowLeft") goTo(activeIndex - 1);
        }}
        aria-label="Client testimonials slider"
      >
        <div ref={trackRef} className="flex w-full will-change-transform">
          {testimonials.map((item) => (
            <blockquote
              key={item.id}
              className="border-forest/20 w-full shrink-0 border-t pt-8 pr-6"
            >
              <p className="text-h3 font-serif leading-snug font-light">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="text-forest/75 mt-6 flex flex-wrap items-center gap-4 text-xs tracking-[0.16em] uppercase">
                <span className="text-forest font-medium">{item.authorLabel}</span>
                {item.projectType ? <span>{item.projectType}</span> : null}
                {item.city ? <span>{item.city}</span> : null}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </Section>
  );
}
