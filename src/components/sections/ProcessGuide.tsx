"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ensureScrollTrigger } from "@/motion/registerGsap";
import { STUDIO } from "@/motion/tokens";

export function ProcessGuide({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, safe) => {
      const root = ref.current;
      if (
        !root ||
        !safe ||
        document.documentElement.matches(".motion-failed,.motion-lite")
      )
        return;
      let cancelled = false;
      const mm = gsap.matchMedia();
      void ensureScrollTrigger().then(
        safe((ScrollTrigger) => {
          if (cancelled) return;
          mm.add(STUDIO.pin, () => {
            const links = Array.from(root.querySelectorAll("nav a"));
            const stages = Array.from(root.querySelectorAll("article"));
            function update(index: number) {
              links.forEach((link, i) =>
                i === index
                  ? link.setAttribute("aria-current", "step")
                  : link.removeAttribute("aria-current"),
              );
            }
            update(0);
            stages.forEach((stage, i) => {
              ScrollTrigger.create({
                trigger: stage,
                start: STUDIO.studyStart,
                end: STUDIO.studyEnd,
                onEnter: () => update(i),
                onEnterBack: () => update(i),
              });
            });
            return () => links.forEach((link) => link.removeAttribute("aria-current"));
          });
        }),
      );
      return () => {
        cancelled = true;
        mm.revert();
      };
    },
    { scope: ref },
  );
  return (
    <div className="process-guide" ref={ref}>
      {children}
    </div>
  );
}
