"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { getLenis } from "@/motion/lenisStore";
import { ensureScrollTrigger, preserveFocus } from "@/motion/registerGsap";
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
      const links = Array.from(root.querySelectorAll<HTMLAnchorElement>("nav a"));
      const stages = Array.from(root.querySelectorAll<HTMLElement>("article"));

      function update(index: number) {
        links.forEach((link, i) =>
          i === index
            ? link.setAttribute("aria-current", "step")
            : link.removeAttribute("aria-current"),
        );
      }

      let pendingIndex: number | null = null;
      let loadedScrollTrigger: Awaited<ReturnType<typeof ensureScrollTrigger>> | null =
        null;

      const navigateToStage = (
        index: number,
        ScrollTrigger: Awaited<ReturnType<typeof ensureScrollTrigger>>,
      ) => {
        const target = stages[index];
        if (!target) return;
        window.history.replaceState(null, "", `#${target.id}`);
        preserveFocus(document, () => {
          ScrollTrigger.refresh();
        });
        update(index);
        const targetY = Math.max(
          0,
          Math.round(target.getBoundingClientRect().top + window.scrollY - 16),
        );
        const lenis = getLenis();
        if (lenis) {
          if (Math.abs(lenis.scroll - window.scrollY) > 20) {
            lenis.scrollTo(window.scrollY, { immediate: true, force: true });
          }
          lenis.scrollTo(targetY, {
            duration: 0.35,
            force: true,
            onComplete: () => {
              ScrollTrigger.update();
              update(index);
            },
          });
        } else {
          window.scrollTo({ top: targetY, behavior: "auto" });
          ScrollTrigger.update();
          update(index);
        }
      };

      const removeClickListeners = links.map((link, i) => {
        const handleClick = (e: MouseEvent) => {
          if (!window.matchMedia(STUDIO.pin).matches) return;
          e.preventDefault();
          e.stopPropagation();
          if (loadedScrollTrigger) {
            navigateToStage(i, loadedScrollTrigger);
          } else {
            const target = stages[i];
            if (target) window.history.replaceState(null, "", `#${target.id}`);
            pendingIndex = i;
            update(i);
          }
        };
        link.addEventListener("click", handleClick);
        return () => link.removeEventListener("click", handleClick);
      });

      void ensureScrollTrigger().then(
        safe((ScrollTrigger) => {
          if (cancelled) return;
          loadedScrollTrigger = ScrollTrigger;
          mm.add(STUDIO.pin, () => {
            const triggers = stages.map((stage, i) =>
              ScrollTrigger.create({
                trigger: stage,
                start: STUDIO.studyStart,
                end: STUDIO.studyEnd,
                refreshPriority: -1,
                onEnter: () => update(i),
                onEnterBack: () => update(i),
                onToggle: (self) => {
                  if (self.isActive) update(i);
                },
                onRefresh: (self) => {
                  if (self.isActive) update(i);
                },
              }),
            );
            preserveFocus(document, () => {
              ScrollTrigger.sort();
              ScrollTrigger.refresh();
            });
            const activeIdx = triggers.findIndex((t) => t.isActive);
            update(activeIdx >= 0 ? activeIdx : 0);

            if (pendingIndex !== null) {
              const targetIdx = pendingIndex;
              pendingIndex = null;
              navigateToStage(targetIdx, ScrollTrigger);
            }

            return () => links.forEach((link) => link.removeAttribute("aria-current"));
          });
        }),
      );

      return () => {
        cancelled = true;
        removeClickListeners.forEach((off) => off());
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
