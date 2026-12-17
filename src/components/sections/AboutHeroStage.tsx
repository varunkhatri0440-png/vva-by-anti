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
  scheduleScrollTriggerRefresh,
} from "@/motion/registerGsap";
import { DUR, EASE, STUDIO } from "@/motion/tokens";

const ABOUT_STAGES = [
  { numeral: "01", label: "Three Disciplines" },
  { numeral: "02", label: "Align Datum Axes" },
  { numeral: "03", label: "Converge Structure" },
  { numeral: "04", label: "One Studio Desk" },
] as const;

interface AboutHeroStageProps {
  children: React.ReactNode;
}

/**
 * Scroll-locked Tri-Discipline Studio Hero Stage for /about:
 * - Zero manual toggle buttons; clean separated 3-discipline triad on arrival
 * - Locking scroll centers the Studio Practice compass cleanly into viewport
 * - Draws structural convergence vectors, glides Interior Design, Architecture, and
 *   Construction seamlessly onto a single integrated VVA pavilion, bathes with warm sunlight,
 *   and releases smoothly down into Studio Story.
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

  // Scroll-locked convergence of all 3 VVA disciplines onto 1 desk
  useGSAP(
    (_, safe) => {
      const el = root.current;
      if (!el || !safe || document.documentElement.matches(".motion-lite,.motion-failed"))
        return;

      let disposed = false;
      const mm = gsap.matchMedia();

      const setup = safe(() => {
        const crumb = el.querySelector<HTMLElement>(".arrival-crumb");
        const copy = el.querySelector<HTMLElement>(".arrival-copy");
        const rail = el.querySelector<HTMLElement>(".arrival-index");
        const model = el.querySelector<HTMLElement>(".study-model");

        const interiors = el.querySelector<SVGGElement>("[data-disc-interiors]");
        const architecture = el.querySelector<SVGGElement>("[data-disc-architecture]");
        const construction = el.querySelector<SVGGElement>("[data-disc-construction]");
        const compass = el.querySelector<SVGGElement>("[data-disc-compass]");
        const drawGuides = el.querySelectorAll<SVGElement>("[data-disc-draw]");
        const callouts = el.querySelector<SVGGElement>("[data-disc-callouts]");
        const sunlight = el.querySelector<SVGPathElement>("[data-disc-sunlight]");

        const hud = el.querySelector<HTMLElement>(".hero-stage-hud");
        const captions = el.querySelectorAll<HTMLElement>("[data-machine-step]");
        const progressBar = el.querySelector<HTMLElement>(".hero-stage-progress");

        if (!model || !interiors || !architecture || !construction) return;

        // Desktop: lock viewport, trace plumb axes & unite 3 separate disciplines cleanly
        mm.add(
          "(min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
          () => {
            el.dataset.heroLocked = "true";

            // Arrival separated triad state
            gsap.set(interiors, { x: -74, y: -54, opacity: 1 });
            gsap.set(architecture, { x: 0, y: 0, opacity: 1 });
            gsap.set(construction, { x: 74, y: 54, opacity: 1 });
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
                  end: "+=295%",
                  pin: true,
                  pinSpacing: true,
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
              tl.to(progressBar, { scaleX: 1, duration: 2.86, ease: "none" }, 0);
            }

            // ACT I (0.00 -> 0.50): Fade hero editorial text & center separated triad
            if (crumb) {
              tl.to(crumb, { opacity: 0, y: -16, duration: 0.28, ease: "power2.in" }, 0);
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
              tl.to(hud, { opacity: 1, duration: 0.24, ease: "power1.out" }, 0.36);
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

            // ACT II (0.48 -> 1.15): Draw Triangulation Datum Axes & Label All Three Disciplines
            if (step1 && step2) {
              tl.to(step1, { opacity: 0.45, duration: 0.15 }, 0.62);
              tl.to(step2, { opacity: 1, duration: 0.15 }, 0.62);
            }
            tl.to(
              drawGuides,
              { drawSVG: "100%", duration: 0.55, stagger: 0.06, ease: EASE.out },
              0.48,
            );
            if (callouts) {
              tl.to(callouts, { opacity: 1, duration: 0.4, ease: EASE.out }, 0.66);
            }

            // ACT III (1.15 -> 2.18): Synchronized Convergence of Interior, Architecture & Construction
            if (step2 && step3) {
              tl.to(step2, { opacity: 0.45, duration: 0.15 }, 1.15);
              tl.to(step3, { opacity: 1, duration: 0.15 }, 1.15);
            }
            if (compass) {
              tl.to(
                compass,
                { rotation: 24, svgOrigin: "0 0", duration: 0.96, ease: EASE.inOut },
                1.18,
              );
            }
            tl.to(construction, { x: 0, y: 0, duration: 0.85, ease: EASE.inOut }, 1.18);
            tl.to(interiors, { x: 0, y: 0, duration: 0.92, ease: EASE.inOut }, 1.24);

            // ACT IV (2.14 -> 2.66): Soften construction guides, bathe unified pavilion in sunlight
            if (step3 && step4) {
              tl.to(step3, { opacity: 0.45, duration: 0.15 }, 2.12);
              tl.to(step4, { opacity: 1, duration: 0.15 }, 2.12);
            }
            tl.to(drawGuides, { opacity: 0.25, duration: 0.35 }, 2.14);
            if (sunlight) {
              tl.to(sunlight, { opacity: 1, duration: 0.45, ease: EASE.out }, 2.16);
            }

            // ACT V (2.60 -> 2.90): Calm architectural hold & release down to Studio Story
            tl.to(
              model,
              {
                scale: () => camera.targetScale * 0.96,
                duration: 0.3,
                ease: "power2.out",
              },
              2.6,
            );
            if (hud) {
              tl.to(hud, { opacity: 0, duration: 0.24, ease: "power1.in" }, 2.64);
            }

            scheduleScrollTriggerRefresh();

            return () => {
              delete el.dataset.heroLocked;
            };
          },
        );

        // Mobile & tablet: clean non-pinned scroll convergence without pin overhead
        mm.add("(max-width: 959px) and (prefers-reduced-motion: no-preference)", () => {
          gsap.set(interiors, { x: -46, y: -32 });
          gsap.set(construction, { x: 46, y: 32 });
          gsap.set(drawGuides, { drawSVG: "0%", opacity: 1 });
          if (callouts) gsap.set(callouts, { opacity: 0 });
          if (sunlight) gsap.set(sunlight, { opacity: 0 });

          const mobileTl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom 15%",
              scrub: 0.55,
            },
          });

          mobileTl
            .to(drawGuides, { drawSVG: "100%", duration: 0.3, stagger: 0.06 }, 0)
            .to(construction, { x: 0, y: 0, duration: 0.45, ease: EASE.inOut }, 0.2)
            .to(interiors, { x: 0, y: 0, duration: 0.45, ease: EASE.inOut }, 0.26);
          if (callouts) mobileTl.to(callouts, { opacity: 1, duration: 0.25 }, 0.4);
          if (sunlight) mobileTl.to(sunlight, { opacity: 1, duration: 0.25 }, 0.65);
        });
      });

      void Promise.all([ensureScrollTrigger(), ensureDrawSVG()]).then(() => {
        if (!disposed) setup();
      });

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
