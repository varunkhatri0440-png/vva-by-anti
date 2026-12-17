"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { getLenis } from "@/motion/lenisStore";
import { usePageReady } from "@/motion/hooks/usePageReady";
import {
  ensureDrawSVG,
  ensureScrollTrigger,
  preserveFocus,
  registerGsap,
} from "@/motion/registerGsap";
import { DUR, EASE, STUDIO } from "@/motion/tokens";

const CHRONO_STEPS = [
  { numeral: "01", label: "Discovery" },
  { numeral: "02", label: "Brief" },
  { numeral: "03", label: "Concept" },
  { numeral: "04", label: "Design Dev" },
  { numeral: "05", label: "Costing" },
  { numeral: "06", label: "Execution" },
  { numeral: "07", label: "Handover" },
  { numeral: "08", label: "Aftercare" },
] as const;

interface ProcessHeroStageProps {
  children: React.ReactNode;
}

/**
 * Scroll-locked 8-Stage Architectural Chronograph Hero for /process:
 * - Zero manual toggle buttons; crisp 8-station chronograph & brief grid on arrival
 * - Pinning glides chronograph dead-center while sweeping the gold orbital needle 0° -> 360°
 * - Evolves central pavilion smoothly through Contours -> CAD Wireframes -> Solid Build -> Sunlit Handover
 */
export function ProcessHeroStage({ children }: ProcessHeroStageProps) {
  const root = useRef<HTMLElement>(null);
  const ready = usePageReady();
  const revealed = useRef(false);

  // Subtle entrance shutter reveal
  useGSAP(
    () => {
      if (!ready || !root.current || revealed.current) return;
      registerGsap();
      const mm = gsap.matchMedia();
      mm.add(STUDIO.motion, () => {
        const html = document.documentElement;
        if (
          !html.classList.contains("js-motion") ||
          html.classList.contains("motion-failed")
        )
          return;
        const chrono = root.current?.querySelector<SVGSVGElement>(".process-chronograph");
        if (!chrono) return;
        revealed.current = true;
        gsap.from(chrono, {
          clipPath: STUDIO.viewFrom,
          duration: DUR.reveal,
          ease: EASE.out,
          clearProps: "clipPath",
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  // Scroll-locked 8-stage process sweep
  useGSAP(
    (_, safe) => {
      const el = root.current;
      if (!el || !safe || document.documentElement.matches(".motion-lite,.motion-failed"))
        return;

      let disposed = false;
      const mm = gsap.matchMedia();

      const setup = safe(
        (ScrollTrigger: Awaited<ReturnType<typeof ensureScrollTrigger>>) => {
          const crumb = el.querySelector<HTMLElement>(".arrival-crumb");
          const copy = el.querySelector<HTMLElement>(".arrival-copy");
          const rail = el.querySelector<HTMLElement>(".arrival-index");
          const model = el.querySelector<HTMLElement>(".study-model");

          const arc = el.querySelector<SVGPathElement>("[data-proc-arc]");
          const needle = el.querySelector<SVGGElement>("[data-proc-needle]");
          const drawContours = el.querySelectorAll<SVGElement>(
            '[data-proc-draw="contours"]',
          );
          const drawWire = el.querySelectorAll<SVGElement>('[data-proc-draw="wire"]');
          const wireframeGroup = el.querySelector<SVGGElement>("[data-proc-wireframe]");
          const solidVolumes = el.querySelector<SVGGElement>("[data-proc-solid]");
          const solidTiers = el.querySelectorAll<SVGGElement>("[data-proc-tier]");
          const completeGlows = el.querySelectorAll<SVGGElement>("[data-proc-complete]");
          const stations = el.querySelectorAll<SVGGElement>("[data-proc-station]");

          const hud = el.querySelector<HTMLElement>(".hero-stage-hud");
          const captions = el.querySelectorAll<HTMLElement>("[data-machine-step]");
          const progressBar = el.querySelector<HTMLElement>(".hero-stage-progress");

          if (!model || !arc || !needle || !solidVolumes || completeGlows.length === 0)
            return;

          // Desktop: lock viewport, center chronograph, animate all 8 methodology stages clockwise
          mm.add(
            "(min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
            () => {
              el.dataset.heroLocked = "true";

              gsap.set([arc, drawWire], { drawSVG: "0%", opacity: 1 });
              gsap.set(drawContours, { drawSVG: "100%", opacity: 1 });
              if (wireframeGroup) gsap.set(wireframeGroup, { opacity: 0.88 });
              gsap.set(needle, { rotation: 0, svgOrigin: "0 0" });
              if (solidTiers.length > 0) {
                gsap.set(solidVolumes, { opacity: 1, y: 0 });
                gsap.set(solidTiers, { opacity: 0, y: 12 });
              } else {
                gsap.set(solidVolumes, { opacity: 0, y: 20 });
              }
              gsap.set(completeGlows, { opacity: 0 });
              if (stations.length > 0) gsap.set(stations, { opacity: 0.32 });

              if (hud) gsap.set(hud, { opacity: 0, pointerEvents: "none" });
              if (captions.length > 0) gsap.set(captions, { opacity: 0, y: 10 });
              if (progressBar) gsap.set(progressBar, { scaleX: 0 });

              const measureCamera = () => {
                const navH =
                  parseFloat(
                    getComputedStyle(document.documentElement).getPropertyValue("--nav"),
                  ) || 88;
                const prevX = Number(gsap.getProperty(model, "x")) || 0;
                const prevY = Number(gsap.getProperty(model, "y")) || 0;
                const prevScale = Number(gsap.getProperty(model, "scaleX")) || 1;
                if (prevX !== 0 || prevY !== 0 || prevScale !== 1) {
                  gsap.set(model, { x: 0, y: 0, scale: 1 });
                }
                const heroRect = el.getBoundingClientRect();
                const modelRect = model.getBoundingClientRect();
                if (prevX !== 0 || prevY !== 0 || prevScale !== 1) {
                  gsap.set(model, { x: prevX, y: prevY, scale: prevScale });
                }
                const usableH = Math.max(heroRect.height - navH, 1);
                const maxScaleW = (heroRect.width * 0.78) / Math.max(modelRect.width, 1);
                const maxScaleH = (usableH * 0.7) / Math.max(modelRect.height, 1);
                const targetScale = Math.min(1.26, maxScaleW, maxScaleH);
                const centerDx =
                  heroRect.left +
                  heroRect.width / 2 -
                  (modelRect.left + modelRect.width / 2);
                const centerDy =
                  heroRect.top +
                  navH +
                  usableH * 0.45 -
                  (modelRect.top + modelRect.height / 2);
                return { centerDx, centerDy, targetScale };
              };

              let camera = measureCamera();
              let tl!: gsap.core.Timeline;
              preserveFocus(el, () => {
                tl = gsap.timeline({
                  scrollTrigger: {
                    trigger: el,
                    start: "top top",
                    end: "+=315%",
                    pin: true,
                    pinSpacing: true,
                    refreshPriority: 1,
                    scrub: 0.65,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onRefresh: () => {
                      camera = measureCamera();
                    },
                  },
                });
              });

              if (progressBar) {
                tl.to(progressBar, { scaleX: 1, duration: 3.1, ease: "none" }, 0);
              }

              // ACT I (0.00 -> 0.48): Fade editorial copy & center Chronograph Dial
              if (crumb) {
                tl.to(
                  crumb,
                  { opacity: 0, y: -16, duration: 0.28, ease: "power2.in" },
                  0,
                );
                tl.set(crumb, { pointerEvents: "none" }, 0.14);
              }
              if (copy) {
                tl.to(copy, { opacity: 0, y: -34, duration: 0.34, ease: "power2.in" }, 0);
                tl.set(copy, { pointerEvents: "none" }, 0.16);
              }
              if (rail) {
                tl.to(rail, { opacity: 0, y: 24, duration: 0.32, ease: "power2.in" }, 0);
                tl.set(rail, { pointerEvents: "none" }, 0.16);
              }

              tl.to(
                model,
                {
                  x: () => camera.centerDx,
                  y: () => camera.centerDy,
                  scale: () => camera.targetScale,
                  duration: 0.48,
                  ease: EASE.inOut,
                },
                0.04,
              );
              if (hud) {
                tl.to(hud, { opacity: 1, duration: 0.24, ease: "power1.out" }, 0.34);
              }
              if (captions.length > 0) {
                tl.to(
                  captions,
                  { opacity: 0.45, y: 0, duration: 0.32, stagger: 0.03, ease: EASE.out },
                  0.36,
                );
              }

              // Continuous full 360-degree clockwise orbital arc + pointer needle sweep (`0.46 -> 2.86`)
              tl.to(arc, { drawSVG: "100%", duration: 2.4, ease: "none" }, 0.46);
              tl.to(
                needle,
                { rotation: 360, svgOrigin: "0 0", duration: 2.4, ease: "none" },
                0.46,
              );

              // Light up every radial Station & corresponding bottom milestone step smoothly in turn
              for (let i = 0; i < 8; i++) {
                const tStart = 0.46 + i * 0.29;
                const stationNode = stations.item(i);
                const captionNode = captions.item(i);
                if (stationNode) {
                  tl.to(stationNode, { opacity: 1, duration: 0.18 }, tStart);
                }
                if (captionNode) {
                  tl.to(captionNode, { opacity: 1, duration: 0.16 }, tStart);
                  if (i > 0) {
                    const prevCaption = captions.item(i - 1);
                    if (prevCaption) {
                      tl.to(prevCaption, { opacity: 0.45, duration: 0.16 }, tStart);
                    }
                  }
                }
              }

              // Stage 03-04 (0.98 -> 1.60): Concept & GFC Wireframe extrudes out of brief footprint
              tl.to(
                drawWire,
                { drawSVG: "100%", duration: 0.58, stagger: 0.048, ease: EASE.out },
                0.98,
              );

              // Stage 05-06 (1.54 -> 2.26): Plinth -> Ground -> Cantilevered Suite -> Roof materialization
              if (solidTiers.length > 0) {
                tl.to(
                  solidTiers,
                  { opacity: 1, y: 0, duration: 0.36, stagger: 0.16, ease: EASE.out },
                  1.54,
                );
              } else {
                tl.to(
                  solidVolumes,
                  { opacity: 1, y: 0, duration: 0.62, ease: EASE.out },
                  1.64,
                );
              }
              if (wireframeGroup) {
                tl.to(
                  wireframeGroup,
                  { opacity: 0.12, duration: 0.45, ease: "power1.out" },
                  1.88,
                );
              }

              // Stage 07-08 (2.32 -> 2.88): Twilight luminance, courtyard sunbeam & Care halo
              tl.to(
                completeGlows,
                { opacity: 1, duration: 0.45, stagger: 0.08, ease: EASE.out },
                2.32,
              );

              // Final Release Breath (2.88 -> 3.16)
              tl.to(
                model,
                {
                  scale: () => camera.targetScale * 0.96,
                  duration: 0.28,
                  ease: "power2.out",
                },
                2.88,
              );
              if (hud) {
                tl.to(hud, { opacity: 0, duration: 0.24, ease: "power1.in" }, 2.9);
              }

              preserveFocus(document, () => {
                ScrollTrigger.sort();
                ScrollTrigger.refresh();
              });

              const hash = window.location.hash;
              if (hash && hash.length > 1) {
                const hashTarget = document.querySelector<HTMLElement>(hash);
                if (hashTarget) {
                  const hashY = Math.max(
                    0,
                    Math.round(
                      hashTarget.getBoundingClientRect().top + window.scrollY - 16,
                    ),
                  );
                  const lenis = getLenis();
                  if (lenis) {
                    lenis.scrollTo(hashY, {
                      immediate: true,
                      force: true,
                    });
                  } else {
                    window.scrollTo({ top: hashY, behavior: "auto" });
                  }
                  ScrollTrigger.update();
                }
              }

              return () => {
                delete el.dataset.heroLocked;
              };
            },
          );

          // Mobile & tablet: non-pinned smooth clockwise process dial progression
          mm.add("(max-width: 959px) and (prefers-reduced-motion: no-preference)", () => {
            const mobileTiers: SVGGElement[] =
              solidTiers.length > 0 ? Array.from(solidTiers) : [solidVolumes];
            const mobileExtras: SVGGElement[] = [
              ...mobileTiers,
              ...Array.from(completeGlows),
            ];

            gsap.set([arc, drawWire], { drawSVG: "0%", opacity: 1 });
            if (wireframeGroup) gsap.set(wireframeGroup, { opacity: 0.88 });
            if (solidTiers.length > 0) gsap.set(solidVolumes, { opacity: 1 });
            gsap.set(needle, { rotation: 0, svgOrigin: "0 0" });
            gsap.set(mobileExtras, { opacity: 0 });
            if (stations.length > 0) gsap.set(stations, { opacity: 0.4 });

            const mobileTl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom 15%",
                scrub: 0.55,
              },
            });

            mobileTl
              .to(arc, { drawSVG: "100%", duration: 0.9, ease: "none" }, 0)
              .to(
                needle,
                { rotation: 360, svgOrigin: "0 0", duration: 0.9, ease: "none" },
                0,
              )
              .to(stations, { opacity: 1, duration: 0.2, stagger: 0.08 }, 0.05)
              .to(drawWire, { drawSVG: "100%", duration: 0.42, stagger: 0.04 }, 0.2)
              .to(mobileTiers, { opacity: 1, duration: 0.24, stagger: 0.08 }, 0.48)
              .to(
                wireframeGroup ?? solidVolumes,
                { opacity: wireframeGroup ? 0.16 : 1, duration: 0.25 },
                0.62,
              )
              .to(completeGlows, { opacity: 1, duration: 0.28, stagger: 0.05 }, 0.72);
          });
        },
      );

      void Promise.all([ensureScrollTrigger(), ensureDrawSVG()]).then(
        ([ScrollTrigger]) => {
          if (!disposed) setup(ScrollTrigger);
        },
      );

      return () => {
        disposed = true;
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="process-hero"
      className="arrival"
      data-surface="white"
      aria-labelledby="hero-heading"
    >
      {children}

      <div className="hero-stage-hud" aria-hidden="true">
        <ul className="process-stage-steps">
          {CHRONO_STEPS.map((step) => (
            <li key={step.numeral} data-machine-step={step.numeral}>
              <span>{step.numeral}</span>
              {step.label}
            </li>
          ))}
        </ul>
        <div className="hero-stage-track">
          <div className="hero-stage-progress" />
        </div>
      </div>
    </section>
  );
}
