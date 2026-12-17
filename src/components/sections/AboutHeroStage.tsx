"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { usePageReady } from "@/motion/hooks/usePageReady";
import {
  ensureDrawSVG,
  ensureScrollTrigger,
  preserveFocus,
  registerGsap,
} from "@/motion/registerGsap";
import { DUR, EASE, STUDIO } from "@/motion/tokens";

const ABOUT_STAGES = [
  { numeral: "01", label: "Separated Craft" },
  { numeral: "02", label: "Construction Datum" },
  { numeral: "03", label: "Interiors & Cutaway" },
  { numeral: "04", label: "One Studio Desk" },
] as const;

interface AboutHeroStageProps {
  children: React.ReactNode;
}

/**
 * Scroll-locked Multi-Act Architectural Hero Stage for /about:
 * - Zero manual toggle buttons; 4 non-overlapping architectural strata on arrival
 * - Unhurried 5-act scroll travel (+=460%, scrub: 0.9) allowing each craft discipline
 *   dedicated dwell seconds: CAD Plumb Guides -> Construction Podium -> Interiors Salon ->
 *   Roof Canopy Crown -> Twilight Illumination & Hold.
 */
export function AboutHeroStage({ children }: AboutHeroStageProps) {
  const root = useRef<HTMLElement>(null);
  const ready = usePageReady();
  const revealed = useRef(false);

  // Subtle entrance shutter clip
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
        const engine = root.current?.querySelector<SVGSVGElement>(
          ".studio-practice-engine",
        );
        if (!engine) return;
        revealed.current = true;
        gsap.from(engine, {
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

  // Scroll-locked multi-act convergence of VVA disciplines onto one unified building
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

          const interiors = el.querySelector<SVGGElement>("[data-disc-interiors]");
          const architecture = el.querySelector<SVGGElement>("[data-disc-architecture]");
          const construction = el.querySelector<SVGGElement>("[data-disc-construction]");
          const canopy = el.querySelector<SVGGElement>("[data-disc-canopy]");
          const compass = el.querySelector<SVGGElement>("[data-disc-compass]");
          const drawGuides = el.querySelectorAll<SVGElement>("[data-disc-draw]");
          const callouts = el.querySelector<SVGGElement>("[data-disc-callouts]");
          const sunlight = el.querySelector<SVGElement>("[data-disc-sunlight]");

          const hud = el.querySelector<HTMLElement>(".hero-stage-hud");
          const captions = el.querySelectorAll<HTMLElement>("[data-machine-step]");
          const progressBar = el.querySelector<HTMLElement>(".hero-stage-progress");

          if (!model || !interiors || !architecture || !construction) return;

          // Desktop: long-paced viewport lock (+=460%) assembling every architectural stratum cleanly
          mm.add(
            "(min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
            () => {
              el.dataset.heroLocked = "true";

              gsap.set(interiors, { x: -185, y: 8, opacity: 1 });
              gsap.set(construction, { x: 0, y: 112, opacity: 1 });
              if (canopy) gsap.set(canopy, { x: 0, y: -102, opacity: 1 });
              gsap.set(architecture, { x: 0, y: 0, opacity: 1 });
              gsap.set(drawGuides, { drawSVG: "0%", opacity: 1 });
              if (compass) gsap.set(compass, { rotation: 0, svgOrigin: "0 0" });
              if (callouts) gsap.set(callouts, { opacity: 0 });
              if (sunlight) gsap.set(sunlight, { opacity: 0 });

              if (hud) gsap.set(hud, { opacity: 0, pointerEvents: "none" });
              if (captions.length > 0) gsap.set(captions, { opacity: 0, y: 12 });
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
                const targetScale = Math.min(1.24, maxScaleW, maxScaleH);
                const centerDx =
                  heroRect.left +
                  heroRect.width / 2 -
                  (modelRect.left + modelRect.width / 2);
                const centerDy =
                  heroRect.top +
                  navH +
                  usableH * 0.455 -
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
                    end: "+=460%",
                    pin: true,
                    pinSpacing: true,
                    refreshPriority: 1,
                    scrub: 0.9,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onRefresh: () => {
                      camera = measureCamera();
                    },
                  },
                });
              });

              if (progressBar) {
                tl.to(progressBar, { scaleX: 1, duration: 4.65, ease: "none" }, 0);
              }

              // ACT I (0.00 -> 0.78): Stage 01 — Fade editorial copy, center studio ensemble & draw datum axes
              if (crumb) {
                tl.to(
                  crumb,
                  { opacity: 0, y: -16, duration: 0.34, ease: "power2.in" },
                  0,
                );
                tl.set(crumb, { pointerEvents: "none" }, 0.18);
              }
              if (copy) {
                tl.to(copy, { opacity: 0, y: -34, duration: 0.4, ease: "power2.in" }, 0);
                tl.set(copy, { pointerEvents: "none" }, 0.2);
              }
              if (rail) {
                tl.to(rail, { opacity: 0, y: 24, duration: 0.36, ease: "power2.in" }, 0);
                tl.set(rail, { pointerEvents: "none" }, 0.2);
              }

              tl.to(
                model,
                {
                  x: () => camera.centerDx,
                  y: () => camera.centerDy,
                  scale: () => camera.targetScale,
                  duration: 0.58,
                  ease: EASE.inOut,
                },
                0.04,
              );
              if (hud) {
                tl.to(hud, { opacity: 1, duration: 0.28, ease: "power1.out" }, 0.42);
              }

              const step1 = captions.item(0);
              const step2 = captions.item(1);
              const step3 = captions.item(2);
              const step4 = captions.item(3);
              if (captions.length > 0) {
                tl.to(
                  captions,
                  { opacity: 0.45, y: 0, duration: 0.42, stagger: 0.06, ease: EASE.out },
                  0.44,
                );
                if (step1) tl.to(step1, { opacity: 1, duration: 0.2 }, 0.5);
              }

              tl.to(
                drawGuides,
                { drawSVG: "100%", duration: 0.68, stagger: 0.08, ease: EASE.out },
                0.42,
              );
              if (callouts) {
                tl.to(callouts, { opacity: 1, duration: 0.48, ease: EASE.out }, 0.66);
              }

              // Slow orbital compass rotation across whole build span
              if (compass) {
                tl.to(
                  compass,
                  { rotation: 36, svgOrigin: "0 0", duration: 3.1, ease: EASE.inOut },
                  0.95,
                );
              }

              // ACT II (0.86 -> 1.88): Stage 02 — Construction Podium, Footings & Columns dock cleanly upward
              if (step1 && step2) {
                tl.to(step1, { opacity: 0.45, duration: 0.2 }, 0.92);
                tl.to(step2, { opacity: 1, duration: 0.2 }, 0.92);
              }
              tl.to(construction, { x: 0, y: 0, duration: 0.95, ease: EASE.inOut }, 0.88);

              // ACT III (1.88 -> 3.06): Stage 03 — Bespoke Interiors Salon glides into translucent glass bay
              if (step2 && step3) {
                tl.to(step2, { opacity: 0.45, duration: 0.2 }, 1.9);
                tl.to(step3, { opacity: 1, duration: 0.2 }, 1.9);
              }
              tl.to(interiors, { x: 0, y: 0, duration: 1.06, ease: EASE.inOut }, 1.9);

              // ACT IV (3.06 -> 4.24): Stage 04 — Cantilevered Canopy Crown seals residence & illuminates twilight glow
              if (step3 && step4) {
                tl.to(step3, { opacity: 0.45, duration: 0.2 }, 3.08);
                tl.to(step4, { opacity: 1, duration: 0.2 }, 3.08);
              }
              if (canopy) {
                tl.to(canopy, { x: 0, y: 0, duration: 0.94, ease: EASE.inOut }, 3.06);
              }
              tl.to(
                drawGuides,
                { opacity: 0.16, duration: 0.45, ease: "power1.out" },
                3.62,
              );
              if (sunlight) {
                tl.to(sunlight, { opacity: 1, duration: 0.56, ease: EASE.out }, 3.66);
              }

              // ACT V (4.24 -> 4.72): Calm architectural breathing hold & smooth release
              tl.to(
                model,
                {
                  scale: () => camera.targetScale * 0.96,
                  duration: 0.44,
                  ease: "power2.out",
                },
                4.24,
              );
              if (hud) {
                tl.to(hud, { opacity: 0, duration: 0.3, ease: "power1.in" }, 4.38);
              }

              preserveFocus(document, () => {
                ScrollTrigger.sort();
                ScrollTrigger.refresh();
              });

              return () => {
                delete el.dataset.heroLocked;
              };
            },
          );

          // Mobile & tablet: smooth non-pinned multi-stratum convergence
          mm.add("(max-width: 959px) and (prefers-reduced-motion: no-preference)", () => {
            gsap.set(interiors, { x: -95, y: 6 });
            gsap.set(construction, { x: 0, y: 58 });
            if (canopy) gsap.set(canopy, { x: 0, y: -56 });
            gsap.set(drawGuides, { drawSVG: "0%", opacity: 1 });
            if (callouts) gsap.set(callouts, { opacity: 0 });
            if (sunlight) gsap.set(sunlight, { opacity: 0 });

            const mobileTl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom 15%",
                scrub: 0.65,
              },
            });

            mobileTl
              .to(drawGuides, { drawSVG: "100%", duration: 0.28, stagger: 0.05 }, 0)
              .to(construction, { x: 0, y: 0, duration: 0.35, ease: EASE.inOut }, 0.14)
              .to(interiors, { x: 0, y: 0, duration: 0.35, ease: EASE.inOut }, 0.34);
            if (canopy) {
              mobileTl.to(canopy, { x: 0, y: 0, duration: 0.34, ease: EASE.inOut }, 0.54);
            }
            if (callouts) mobileTl.to(callouts, { opacity: 1, duration: 0.25 }, 0.35);
            if (sunlight) mobileTl.to(sunlight, { opacity: 1, duration: 0.28 }, 0.72);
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
      id="about-hero"
      className="arrival"
      data-surface="white"
      aria-labelledby="hero-heading"
    >
      {children}

      <div className="hero-stage-hud" aria-hidden="true">
        <ul className="machine-stage-steps">
          {ABOUT_STAGES.map((step) => (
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
