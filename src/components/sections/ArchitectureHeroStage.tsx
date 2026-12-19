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
  syncPinnedHeroScroll,
} from "@/motion/registerGsap";
import { DUR, EASE, STUDIO } from "@/motion/tokens";

const ARCH_STAGES = [
  { numeral: "01", label: "Contours & Wind" },
  { numeral: "02", label: "Extrude Plan" },
  { numeral: "03", label: "Cantilever & Louvers" },
  { numeral: "04", label: "Heliodon Climate" },
] as const;

interface ArchitectureHeroStageProps {
  children: React.ReactNode;
}

/**
 * Scroll-locked Architectural Masterplan & Heliodon Stage for /architecture Hero:
 * - Zero manual toggle buttons; clean blueprint plinth & 2D spatial floorplan on arrival
 * - Locking scroll moves the drawing board cleanly into center viewport
 * - Draws topographic contours, monsoon wind axes & plumb guides, extrudes ground & upper
 *   massing vertically out of the floorplan, sets louver brise-soleil overhang, and rotates the
 *   brass Heliodon sun orb casting skylight shafts onto the courtyard pool.
 */
export function ArchitectureHeroStage({ children }: ArchitectureHeroStageProps) {
  const root = useRef<HTMLElement>(null);
  const ready = usePageReady();
  const revealed = useRef(false);

  // Subtle shutter reveal on entrance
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
        const plan = root.current?.querySelector<SVGSVGElement>(
          ".architecture-masterplan",
        );
        if (!plan) return;
        revealed.current = true;
        gsap.from(plan, {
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

  // Scroll-locked masterplanning & passive solar study sequence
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

          const drawContours = el.querySelectorAll<SVGElement>(
            '[data-arch-draw="contours"]',
          );
          const drawPlumbs = el.querySelectorAll<SVGElement>('[data-arch-draw="plumbs"]');
          const drawSun = el.querySelectorAll<SVGElement>('[data-arch-draw="sun"]');
          const heliodonRotor = el.querySelector<SVGGElement>("[data-heliodon-rotor]");

          const archElevations = el.querySelector<SVGGElement>("[data-arch-elevations]");
          const archTrees = el.querySelector<SVGGElement>("[data-arch-trees]");
          const archGround = el.querySelector<SVGGElement>("[data-arch-ground]");
          const archUpper = el.querySelector<SVGGElement>("[data-arch-upper]");
          const archCanopy = el.querySelector<SVGGElement>("[data-arch-canopy]");
          const passiveShadow = el.querySelector<SVGPathElement>("[data-passive-shadow]");
          const sunPatch = el.querySelector<SVGPathElement>("[data-sun-patch]");
          const archClimate = el.querySelector<SVGGElement>("[data-arch-climate]");

          const hud = el.querySelector<HTMLElement>(".hero-stage-hud");
          const captions = el.querySelectorAll<HTMLElement>("[data-machine-step]");
          const progressBar = el.querySelector<HTMLElement>(".hero-stage-progress");

          if (!model || !archGround || !archUpper || !archCanopy || !archClimate) return;

          // Desktop: lock viewport, center blueprint desk, extrude architecture out of plan
          mm.add(
            "(min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
            () => {
              el.dataset.heroLocked = "true";

              gsap.set([drawContours, drawPlumbs, drawSun], {
                drawSVG: "0%",
                opacity: 1,
              });
              if (archElevations) gsap.set(archElevations, { opacity: 0, x: -16 });
              if (archTrees) {
                gsap.set(archTrees, { opacity: 0, scale: 0.72, svgOrigin: "490 408" });
              }
              gsap.set(archGround, { opacity: 0, y: 66 });
              gsap.set(archUpper, { opacity: 0, y: 54 });
              gsap.set(archCanopy, { opacity: 0, y: -44 });
              if (passiveShadow) gsap.set(passiveShadow, { opacity: 0.16 });
              if (sunPatch) gsap.set(sunPatch, { x: -16, y: -6 });
              gsap.set(archClimate, { opacity: 0 });
              if (heliodonRotor) {
                gsap.set(heliodonRotor, { rotation: -52, svgOrigin: "0 0", opacity: 0 });
              }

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
                const targetScale = Math.min(1.26, maxScaleW, maxScaleH);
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
                tl.to(progressBar, { scaleX: 1, duration: 3.05, ease: "none" }, 0);
              }

              // ACT I (0.00 -> 0.50): Fade hero editorial copy & center blueprint plan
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
                  duration: 0.5,
                  ease: EASE.inOut,
                },
                0.04,
              );
              if (hud) {
                tl.to(hud, { opacity: 1, duration: 0.25, ease: "power1.out" }, 0.36);
              }

              const step1 = captions.item(0);
              const step2 = captions.item(1);
              const step3 = captions.item(2);
              const step4 = captions.item(3);
              if (captions.length > 0) {
                tl.to(
                  captions,
                  { opacity: 0.45, y: 0, duration: 0.36, stagger: 0.06, ease: EASE.out },
                  0.38,
                );
                if (step1) tl.to(step1, { opacity: 1, duration: 0.15 }, 0.44);
              }

              // ACT II (0.46 -> 1.15): Topographic Contours, Wind Axes, Trees, Elevation Rule & Plumb Axes
              tl.to(
                drawContours,
                { drawSVG: "100%", duration: 0.55, stagger: 0.08, ease: EASE.out },
                0.46,
              );
              if (archTrees) {
                tl.to(
                  archTrees,
                  { opacity: 1, scale: 1, duration: 0.45, ease: EASE.out },
                  0.62,
                );
              }
              if (archElevations) {
                tl.to(
                  archElevations,
                  { opacity: 1, x: 0, duration: 0.44, ease: EASE.out },
                  0.68,
                );
              }
              tl.to(
                drawPlumbs,
                { drawSVG: "100%", duration: 0.46, stagger: 0.05, ease: EASE.out },
                0.68,
              );

              // ACT III (1.08 -> 1.98): Architectural Massing Extrudes Straight Out of 2D Floorplan
              if (step1 && step2) {
                tl.to(step1, { opacity: 0.45, duration: 0.15 }, 1.06);
                tl.to(step2, { opacity: 1, duration: 0.15 }, 1.06);
              }
              tl.to(
                archGround,
                { opacity: 1, y: 0, duration: 0.62, ease: EASE.out },
                1.08,
              );
              tl.to(
                archUpper,
                { opacity: 1, y: 0, duration: 0.58, ease: EASE.out },
                1.44,
              );

              // ACT IV (1.92 -> 2.76): Overhang Roof + Louver Brise-Soleil & Heliodon Sun Arc Sweep
              if (step2 && step3) {
                tl.to(step2, { opacity: 0.45, duration: 0.15 }, 1.92);
                tl.to(step3, { opacity: 1, duration: 0.15 }, 1.92);
              }
              tl.to(
                archCanopy,
                { opacity: 1, y: 0, duration: 0.52, ease: EASE.out },
                1.92,
              );

              if (step3 && step4) {
                tl.to(step3, { opacity: 0.45, duration: 0.15 }, 2.28);
                tl.to(step4, { opacity: 1, duration: 0.15 }, 2.28);
              }
              tl.to(drawSun, { drawSVG: "100%", duration: 0.4, ease: EASE.out }, 2.2);
              if (heliodonRotor) {
                tl.to(heliodonRotor, { opacity: 1, duration: 0.18 }, 2.25);
                tl.to(
                  heliodonRotor,
                  { rotation: 18, svgOrigin: "0 0", duration: 0.52, ease: EASE.inOut },
                  2.28,
                );
              }
              if (sunPatch) {
                tl.to(sunPatch, { x: 20, y: 8, duration: 0.52, ease: EASE.inOut }, 2.28);
              }
              if (passiveShadow) {
                tl.to(
                  passiveShadow,
                  { opacity: 0.54, duration: 0.52, ease: EASE.inOut },
                  2.28,
                );
              }
              tl.to(archClimate, { opacity: 1, duration: 0.44, ease: EASE.out }, 2.38);

              // ACT V (2.75 -> 3.05): Gentle architectural hold & release down into Scope
              tl.to(
                model,
                {
                  scale: () => camera.targetScale * 0.96,
                  duration: 0.3,
                  ease: "power2.out",
                },
                2.75,
              );
              if (hud) {
                tl.to(hud, { opacity: 0, duration: 0.24, ease: "power1.in" }, 2.8);
              }

              syncPinnedHeroScroll(ScrollTrigger);

              return () => {
                delete el.dataset.heroLocked;
              };
            },
          );

          // Mobile & tablet: clean non-pinned scroll choreography extruding volume & climate layers
          mm.add("(max-width: 959px) and (prefers-reduced-motion: no-preference)", () => {
            const mobileExtras: SVGGElement[] = [
              archElevations,
              archTrees,
              archGround,
              archUpper,
              archCanopy,
              archClimate,
            ].filter((n): n is SVGGElement => n !== null);

            gsap.set([drawContours, drawPlumbs, drawSun], { drawSVG: "0%", opacity: 1 });
            gsap.set(mobileExtras, { opacity: 0 });
            if (heliodonRotor)
              gsap.set(heliodonRotor, { rotation: -40, svgOrigin: "0 0" });

            const mobileTl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom 15%",
                scrub: 0.55,
              },
            });

            const mobileStageItems: SVGGElement[] = [
              archTrees,
              archElevations,
              archGround,
              archUpper,
              archCanopy,
            ].filter((n): n is SVGGElement => n !== null);

            mobileTl
              .to(
                [drawContours, drawPlumbs],
                { drawSVG: "100%", duration: 0.35, stagger: 0.08 },
                0,
              )
              .to(mobileStageItems, { opacity: 1, duration: 0.36, stagger: 0.08 }, 0.24)
              .to(drawSun, { drawSVG: "100%", duration: 0.28 }, 0.58)
              .to(archClimate, { opacity: 1, duration: 0.28 }, 0.68);
            if (heliodonRotor) {
              mobileTl.to(
                heliodonRotor,
                { rotation: 16, svgOrigin: "0 0", duration: 0.32 },
                0.6,
              );
            }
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
      id="architecture-hero"
      className="arrival"
      data-surface="forest"
      aria-labelledby="hero-heading"
    >
      {children}

      <div className="hero-stage-hud" aria-hidden="true">
        <ul className="machine-stage-steps">
          {ARCH_STAGES.map((step) => (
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
