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

const INTERIOR_STAGES = [
  { numeral: "01", label: "Survey Wall Datums" },
  { numeral: "02", label: "Draw Flutes & Arches" },
  { numeral: "03", label: "Carve Alcoves & Halo" },
  { numeral: "04", label: "Curate Art & Salon" },
] as const;

interface InteriorHeroStageProps {
  children: React.ReactNode;
}

/**
 * Scroll-locked Bespoke Wall & Interior Salon Atelier for /interior-design Hero:
 * - Zero manual ceiling toggle button; clean architectural cutaway corner on arrival
 * - Locking scroll centers the double-height corner gallery into main viewport
 * - Draws elevation datums, triple concentric VVA arch reliefs, boiserie wainscoting,
 *   fluted timber millwork, illuminated bookcase alcoves, brass sconces, coffered soffits,
 *   double-halo chandelier, bordered rug & furnishings in progressive architectural acts.
 */
export function InteriorHeroStage({ children }: InteriorHeroStageProps) {
  const root = useRef<HTMLElement>(null);
  const ready = usePageReady();
  const revealed = useRef(false);

  // Subtle initial architectural shutter reveal once route transition finishes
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
        const atelier = root.current?.querySelector<SVGSVGElement>(".interior-atelier");
        if (!atelier) return;
        revealed.current = true;
        gsap.from(atelier, {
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

  // Scroll-locked DrawSVG Wall Architecture & Salon Curation Sequence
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

          // Wall & Ceiling DrawSVG path groups
          const drawDatum = el.querySelectorAll<SVGElement>('[data-wall-draw="datum"]');
          const drawLeft = el.querySelectorAll<SVGElement>('[data-wall-draw="left"]');
          const drawRight = el.querySelectorAll<SVGElement>('[data-wall-draw="right"]');
          const drawCeiling = el.querySelectorAll<SVGElement>(
            '[data-wall-draw="ceiling"]',
          );

          // Architectural tones, styling, lighting & living furnishings
          const wallTones = el.querySelector<SVGGElement>("[data-wall-tones]");
          const wallStyling = el.querySelector<SVGGElement>("[data-wall-styling]");
          const chandelier = el.querySelector<SVGGElement>("[data-chandelier]");
          const chanRings = el.querySelector<SVGGElement>("[data-chandelier-rings]");
          const rug = el.querySelector<SVGGElement>("[data-interior-rug]");
          const furnishings = el.querySelector<SVGGElement>(
            "[data-interior-furnishings]",
          );
          const daylightBeam = el.querySelector<SVGPathElement>("[data-daylight-beam]");

          const hud = el.querySelector<HTMLElement>(".hero-stage-hud");
          const captions = el.querySelectorAll<HTMLElement>("[data-machine-step]");
          const progressBar = el.querySelector<HTMLElement>(".hero-stage-progress");

          if (!model || drawLeft.length === 0 || drawRight.length === 0) return;

          // Desktop: lock viewport, center open room corner, sketch bespoke design directly onto walls
          mm.add(
            "(min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
            () => {
              el.dataset.heroLocked = "true";

              // Prepare bare limestone salon arrival state (zero flash: hidden layers match pre-hide CSS)
              gsap.set([drawDatum, drawLeft, drawRight, drawCeiling], {
                drawSVG: "0%",
                opacity: 1,
              });
              gsap.set([wallTones, wallStyling, chandelier, furnishings], { opacity: 0 });
              if (chanRings) gsap.set(chanRings, { scale: 0.72, y: -16 });
              if (furnishings) gsap.set(furnishings, { y: 16 });
              if (wallStyling) gsap.set(wallStyling, { y: 8 });
              if (rug) gsap.set(rug, { opacity: 1, clipPath: "inset(0 100% 0 0)" });
              if (daylightBeam) gsap.set(daylightBeam, { opacity: 0 });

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
                    end: "+=310%",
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
                tl.to(progressBar, { scaleX: 1, duration: 3.02, ease: "none" }, 0);
              }

              // ACT I (0.00 -> 0.50): Clear copy & glide open salon corner dead-center viewport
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

              // ACT II (0.46 -> 1.38): Gold Wall Datums, Concentric VVA Arches & Fluted Millwork Sketch on Wall
              tl.to(
                drawDatum,
                { drawSVG: "100%", duration: 0.42, stagger: 0.04, ease: EASE.out },
                0.46,
              );

              if (step1 && step2) {
                tl.to(step1, { opacity: 0.45, duration: 0.15 }, 0.78);
                tl.to(step2, { opacity: 1, duration: 0.15 }, 0.78);
              }

              tl.to(
                drawLeft,
                { drawSVG: "100%", duration: 0.65, stagger: 0.08, ease: EASE.inOut },
                0.74,
              );
              if (wallTones) {
                tl.to(wallTones, { opacity: 1, duration: 0.55, ease: EASE.out }, 1.02);
              }

              // ACT III (1.34 -> 2.10): Right Alcoves, Hearth Breast, Coffered Ceiling & Double Halo Luminaire
              if (step2 && step3) {
                tl.to(step2, { opacity: 0.45, duration: 0.15 }, 1.34);
                tl.to(step3, { opacity: 1, duration: 0.15 }, 1.34);
              }

              tl.to(
                drawRight,
                { drawSVG: "100%", duration: 0.62, stagger: 0.08, ease: EASE.inOut },
                1.32,
              );
              tl.to(
                drawCeiling,
                { drawSVG: "100%", duration: 0.48, stagger: 0.08, ease: EASE.out },
                1.56,
              );
              if (chandelier) {
                tl.to(chandelier, { opacity: 1, duration: 0.28, ease: EASE.out }, 1.72);
              }
              if (chanRings) {
                tl.to(
                  chanRings,
                  { scale: 1, y: 0, duration: 0.45, ease: EASE.out },
                  1.72,
                );
              }

              // ACT IV (2.06 -> 2.74): Hang Wall Art & Sconces, Unfurl Bordered Rug, Stage Furnishings & Warm Sunbeam
              if (step3 && step4) {
                tl.to(step3, { opacity: 0.45, duration: 0.15 }, 2.06);
                tl.to(step4, { opacity: 1, duration: 0.15 }, 2.06);
              }

              if (wallStyling) {
                tl.to(
                  wallStyling,
                  { opacity: 1, y: 0, duration: 0.45, ease: EASE.out },
                  2.04,
                );
              }
              if (rug) {
                tl.to(
                  rug,
                  { clipPath: "inset(0 0% 0 0)", duration: 0.48, ease: EASE.inOut },
                  2.12,
                );
              }
              if (furnishings) {
                tl.to(
                  furnishings,
                  { opacity: 1, y: 0, duration: 0.48, ease: EASE.out },
                  2.24,
                );
              }
              // Dim blueprint guides softly as afternoon sunbeam warms finished room
              tl.to(drawDatum, { opacity: 0.22, duration: 0.35 }, 2.42);
              if (daylightBeam) {
                tl.to(
                  daylightBeam,
                  { opacity: 1, duration: 0.45, ease: "power1.out" },
                  2.44,
                );
              }

              // ACT V (2.74 -> 3.04): Architectural Hold & Gentle Pull-Back into Scope
              tl.to(
                model,
                {
                  scale: () => camera.targetScale * 0.96,
                  duration: 0.3,
                  ease: "power2.out",
                },
                2.72,
              );
              if (hud) {
                tl.to(hud, { opacity: 0, duration: 0.24, ease: "power1.in" }, 2.76);
              }

              syncPinnedHeroScroll(ScrollTrigger);

              return () => {
                delete el.dataset.heroLocked;
              };
            },
          );

          // Mobile & tablet: non-pinned scroll draw creating wall reliefs & room finishes cleanly
          mm.add("(max-width: 959px) and (prefers-reduced-motion: no-preference)", () => {
            const mobileDecor: SVGElement[] = [
              wallTones,
              wallStyling,
              rug,
              chandelier,
              furnishings,
              daylightBeam,
            ].filter((node): node is SVGGElement | SVGPathElement => node !== null);

            gsap.set([drawDatum, drawLeft, drawRight, drawCeiling], {
              drawSVG: "0%",
              opacity: 1,
            });
            gsap.set(mobileDecor, { opacity: 0 });

            const mobileTl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom 15%",
                scrub: 0.55,
              },
            });

            mobileTl
              .to(drawDatum, { drawSVG: "100%", duration: 0.25 }, 0)
              .to(
                [drawLeft, drawRight],
                { drawSVG: "100%", duration: 0.45, stagger: 0.08 },
                0.14,
              )
              .to(drawCeiling, { drawSVG: "100%", duration: 0.3 }, 0.48)
              .to(
                mobileDecor.filter((node) => node !== wallTones),
                { opacity: 1, duration: 0.35, stagger: 0.08 },
                0.58,
              );
            if (wallTones) {
              mobileTl.to(wallTones, { opacity: 1, duration: 0.3 }, 0.35);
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
      id="interior-hero"
      className="arrival"
      data-surface="white"
      aria-labelledby="hero-heading"
    >
      {children}

      <div className="hero-stage-hud" aria-hidden="true">
        <ul className="machine-stage-steps">
          {INTERIOR_STAGES.map((step) => (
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
