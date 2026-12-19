"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { usePageReady } from "@/motion/hooks/usePageReady";
import {
  ensureScrollTrigger,
  preserveFocus,
  registerGsap,
  syncPinnedHeroScroll,
} from "@/motion/registerGsap";
import { DUR, EASE, STUDIO } from "@/motion/tokens";

const MACHINE_STAGES = [
  { numeral: "01", label: "Pour Plinth & Structure" },
  { numeral: "02", label: "Glaze Ground Pavilion" },
  { numeral: "03", label: "Hoist First-Floor Deck" },
  { numeral: "04", label: "Set Crown & Penthouse" },
] as const;

interface ConstructionHeroStageProps {
  children: React.ReactNode;
}

/**
 * Scroll-locked Works Site Stage for /construction Hero:
 * - Zero manual toggle buttons; clean calm site composition on arrival
 * - Locking scroll centers the construction theater into dead-center viewport
 * - Articulated Hydraulic Boom Pump + Top-Slewing Lattice Tower Crane actively build
 *   VVA's signature two-story cantilevered luxury glass villa in 5 choreographed tiers,
 *   then release seamlessly downward into Execution Governance & Quality Gates.
 */
export function ConstructionHeroStage({ children }: ConstructionHeroStageProps) {
  const root = useRef<HTMLElement>(null);
  const ready = usePageReady();
  const revealed = useRef(false);

  // Subtle initial architectural shutter reveal on page arrival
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
        const machine = root.current?.querySelector<SVGSVGElement>(".crane-machine");
        if (!machine) return;
        revealed.current = true;
        gsap.from(machine, {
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

  // Scroll-locked dual-machine luxury villa erection sequence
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

          // Machine 1: Tower Crane elements
          const trolley = el.querySelector<SVGGElement>("[data-crane-trolley]");
          const cable = el.querySelector<SVGGElement>("[data-hoist-cable]");
          const hook = el.querySelector<SVGGElement>("[data-hoist-hook]");
          const payloadSlab = el.querySelector<SVGGElement>("[data-payload-slab]");
          const payloadRoof = el.querySelector<SVGGElement>("[data-payload-roof]");
          const lasers = el.querySelector<SVGGElement>("[data-laser-guides]");

          // Machine 2: Articulated Boom Concrete Pump elements
          const arm1 = el.querySelector<SVGGElement>("[data-pump-arm-1]");
          const arm2 = el.querySelector<SVGGElement>("[data-pump-arm-2]");
          const pumpPour = el.querySelector<SVGPathElement>("[data-pump-pour]");

          // Progressive VVA Luxury Villa tiers
          const stFoundation = el.querySelector<SVGGElement>("[data-stage-foundation]");
          const stGroundCore = el.querySelector<SVGGElement>("[data-stage-ground-core]");
          const stGroundFacade = el.querySelector<SVGGElement>(
            "[data-stage-ground-facade]",
          );
          const stStoreySlab = el.querySelector<SVGGElement>("[data-stage-storey-slab]");
          const stStoreyCore = el.querySelector<SVGGElement>("[data-stage-storey-core]");
          const stStoreyFacade = el.querySelector<SVGGElement>(
            "[data-stage-storey-facade]",
          );
          const stRoofCanopy = el.querySelector<SVGGElement>("[data-stage-roof-canopy]");
          const stPenthouse = el.querySelector<SVGGElement>("[data-stage-penthouse]");

          // HUD telemetry elements
          const hud = el.querySelector<HTMLElement>(".hero-stage-hud");
          const captions = el.querySelectorAll<HTMLElement>("[data-machine-step]");
          const progressBar = el.querySelector<HTMLElement>(".hero-stage-progress");

          if (
            !model ||
            !trolley ||
            !cable ||
            !hook ||
            !payloadSlab ||
            !payloadRoof ||
            !arm1 ||
            !arm2
          )
            return;

          // Desktop: lock viewport, glide stage center-screen, erect luxury home step-by-step
          mm.add(
            "(min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
            () => {
              el.dataset.heroLocked = "true";

              // Initial arrival state: active VVA construction site with raft, RCC columns & core standing
              gsap.set([stFoundation, stGroundCore], { opacity: 1, y: 0 });
              gsap.set(
                [
                  stGroundFacade,
                  stStoreySlab,
                  stStoreyCore,
                  stStoreyFacade,
                  stRoofCanopy,
                  stPenthouse,
                ],
                { opacity: 0 },
              );
              gsap.set(stGroundFacade, { y: 14 });
              gsap.set(stStoreyCore, { y: 20 });
              gsap.set(stStoreyFacade, { y: 14 });
              gsap.set(stPenthouse, { y: 16 });

              // Crane idle parked right over staging apron with empty retracted hook
              gsap.set(trolley, { x: 185 });
              gsap.set(cable, { scaleY: 0.18, svgOrigin: "0 0" });
              gsap.set(hook, { y: 54 });
              gsap.set([payloadSlab, payloadRoof, lasers], { opacity: 0 });

              // Concrete pump poised over left frame ready to sweep & complete ground finish
              gsap.set(arm1, { rotation: 10, svgOrigin: "0 0" });
              gsap.set(arm2, { rotation: -16, svgOrigin: "0 0" });
              if (pumpPour) gsap.set(pumpPour, { opacity: 0 });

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
                    end: "+=330%",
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

              // ACT I (0.00 -> 0.52): Clear copy/rail & sweep construction site to center frame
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
                  duration: 0.52,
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

              // ACT II (0.46 -> 1.18): Concrete Boom Pump articulates across bay & finishes Ground Glazing/Louvers
              tl.to(
                arm1,
                { rotation: 22, svgOrigin: "0 0", duration: 0.36, ease: EASE.inOut },
                0.46,
              );
              tl.to(
                arm2,
                { rotation: -24, svgOrigin: "0 0", duration: 0.36, ease: EASE.inOut },
                0.46,
              );
              if (pumpPour) {
                tl.to(pumpPour, { opacity: 0.9, duration: 0.14 }, 0.56);
              }
              // Sweep pump delivery nozzle smoothly across structural bay
              tl.to(
                arm2,
                { rotation: -4, svgOrigin: "0 0", duration: 0.36, ease: "power1.inOut" },
                0.68,
              );
              tl.to(
                stGroundFacade,
                { opacity: 1, y: 0, duration: 0.38, ease: EASE.out },
                0.68,
              );

              // Ground Glazing, Vertical Louvers, Entry Door & Courtyard Steps lock cleanly
              if (step1 && step2) {
                tl.to(step1, { opacity: 0.45, duration: 0.15 }, 0.88);
                tl.to(step2, { opacity: 1, duration: 0.15 }, 0.88);
              }
              if (pumpPour) {
                tl.to(pumpPour, { opacity: 0, duration: 0.14 }, 0.96);
              }

              // Retract Boom Pump arm cleanly back out of crane swing envelope & completely left of villa
              tl.to(
                arm1,
                { rotation: -34, svgOrigin: "0 0", duration: 0.36, ease: EASE.inOut },
                1.04,
              );
              tl.to(
                arm2,
                { rotation: 122, svgOrigin: "0 0", duration: 0.36, ease: EASE.inOut },
                1.04,
              );

              // ACT III (1.18 -> 1.92): Tower Crane slews trolley center, hooks & seats Cantilevered First-Floor Deck
              if (step2 && step3) {
                tl.to(step2, { opacity: 0.45, duration: 0.15 }, 1.24);
                tl.to(step3, { opacity: 1, duration: 0.15 }, 1.24);
              }
              tl.to(trolley, { x: 0, duration: 0.42, ease: EASE.inOut }, 1.12);
              tl.to(lasers, { opacity: 0.85, duration: 0.25, ease: "power1.out" }, 1.24);

              // Stage suspended First-Floor Slab seamlessly under pulley hook before controlled descent
              tl.to(
                cable,
                { scaleY: 0.16, svgOrigin: "0 0", duration: 0.18, ease: "power1.out" },
                1.28,
              );
              tl.to(hook, { y: 48, duration: 0.18, ease: "power1.out" }, 1.28);
              tl.to(payloadSlab, { opacity: 1, duration: 0.16, ease: EASE.out }, 1.38);

              // Laser-plumbed descent down to exact First-Floor elevation (hookY = 193.6, cable scaleY = 0.6453)
              tl.to(
                cable,
                { scaleY: 0.6453, svgOrigin: "0 0", duration: 0.46, ease: EASE.inOut },
                1.5,
              );
              tl.to(hook, { y: 193.6, duration: 0.46, ease: EASE.inOut }, 1.5);

              // Lock permanent First-Floor Deck & immediately release crane rigging
              tl.set(stStoreySlab, { opacity: 1 }, 1.96);
              tl.set(payloadSlab, { opacity: 0 }, 1.96);

              // ACT IV (1.96 -> 2.74): Upper Private Suites + Glass Terrace rise -> Crane lowers Crown Canopy
              tl.to(
                cable,
                { scaleY: 0.08, svgOrigin: "0 0", duration: 0.28, ease: "power2.out" },
                1.98,
              );
              tl.to(hook, { y: 24, duration: 0.28, ease: "power2.out" }, 1.98);
              tl.to(
                stStoreyCore,
                { opacity: 1, y: 0, duration: 0.34, ease: EASE.out },
                1.98,
              );
              tl.to(
                stStoreyFacade,
                { opacity: 1, y: 0, duration: 0.34, ease: EASE.out },
                2.08,
              );

              if (step3 && step4) {
                tl.to(step3, { opacity: 0.45, duration: 0.15 }, 2.26);
                tl.to(step4, { opacity: 1, duration: 0.15 }, 2.26);
              }

              // Pick & Lower Giant Cantilevered Crown Roof Slab (hookY: 24 -> 86, cable scaleY: 0.08 -> 0.2867)
              tl.to(payloadRoof, { opacity: 1, duration: 0.18, ease: EASE.out }, 2.28);
              tl.to(
                cable,
                { scaleY: 0.2867, svgOrigin: "0 0", duration: 0.38, ease: EASE.inOut },
                2.38,
              );
              tl.to(hook, { y: 86, duration: 0.38, ease: EASE.inOut }, 2.38);

              // Seat Roof Canopy -> retract crane cleanly before crowning with Penthouse Pavilion
              tl.set(stRoofCanopy, { opacity: 1 }, 2.76);
              tl.set(payloadRoof, { opacity: 0 }, 2.76);

              // ACT V (2.76 -> 3.12): Hoist retracts to standby, Penthouse Pavilion crowns the Home & unlocks
              tl.to(lasers, { opacity: 0, duration: 0.2 }, 2.76);
              tl.to(
                cable,
                { scaleY: 0.06, svgOrigin: "0 0", duration: 0.24, ease: "power2.out" },
                2.76,
              );
              tl.to(hook, { y: 18, duration: 0.24, ease: "power2.out" }, 2.76);
              tl.to(trolley, { x: 165, duration: 0.34, ease: EASE.inOut }, 2.8);
              tl.to(
                stPenthouse,
                { opacity: 1, y: 0, duration: 0.32, ease: EASE.out },
                2.82,
              );

              // Architectural release zoom-back cleanly into Scope
              tl.to(
                model,
                {
                  scale: () => camera.targetScale * 0.96,
                  duration: 0.3,
                  ease: "power2.out",
                },
                2.84,
              );
              if (hud) {
                tl.to(hud, { opacity: 0, duration: 0.24, ease: "power1.in" }, 2.88);
              }

              syncPinnedHeroScroll(ScrollTrigger);

              return () => {
                delete el.dataset.heroLocked;
              };
            },
          );

          // Mobile & tablet: non-pinned scroll-driven build erecting full VVA villa & parking machines cleanly
          mm.add("(max-width: 959px) and (prefers-reduced-motion: no-preference)", () => {
            gsap.set([stFoundation, stGroundCore], { opacity: 1, y: 0 });
            gsap.set(
              [
                stGroundFacade,
                stStoreySlab,
                stStoreyCore,
                stStoreyFacade,
                stRoofCanopy,
                stPenthouse,
                payloadSlab,
                payloadRoof,
                lasers,
              ],
              { opacity: 0 },
            );
            gsap.set(trolley, { x: 150 });
            gsap.set(cable, { scaleY: 0.18, svgOrigin: "0 0" });
            gsap.set(hook, { y: 54 });
            gsap.set(arm1, { rotation: 10, svgOrigin: "0 0" });
            gsap.set(arm2, { rotation: -16, svgOrigin: "0 0" });

            const mobileTl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom 12%",
                scrub: 0.55,
              },
            });

            mobileTl
              .to(arm1, { rotation: 22, svgOrigin: "0 0", duration: 0.24 }, 0)
              .to(arm2, { rotation: -4, svgOrigin: "0 0", duration: 0.24 }, 0)
              .to(stGroundFacade, { opacity: 1, duration: 0.24 }, 0.12)
              .to(arm1, { rotation: -34, svgOrigin: "0 0", duration: 0.25 }, 0.36)
              .to(arm2, { rotation: 122, svgOrigin: "0 0", duration: 0.25 }, 0.36)
              .to(trolley, { x: 0, duration: 0.28, ease: EASE.inOut }, 0.25)
              .to(cable, { scaleY: 0.6453, svgOrigin: "0 0", duration: 0.25 }, 0.45)
              .to(hook, { y: 193.6, duration: 0.25 }, 0.45)
              .set(stStoreySlab, { opacity: 1 }, 0.7)
              .to(cable, { scaleY: 0.18, svgOrigin: "0 0", duration: 0.25 }, 0.72)
              .to(hook, { y: 54, duration: 0.25 }, 0.72)
              .to(
                [stStoreyCore, stStoreyFacade, stRoofCanopy, stPenthouse],
                { opacity: 1, duration: 0.25, stagger: 0.07 },
                0.72,
              )
              .to(trolley, { x: 165, duration: 0.25, ease: EASE.inOut }, 0.82);
          });
        },
      );

      void ensureScrollTrigger().then((ScrollTrigger) => {
        if (!disposed) setup(ScrollTrigger);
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
      id="construction-hero"
      className="arrival"
      data-surface="beige"
      aria-labelledby="hero-heading"
    >
      {children}

      <div className="hero-stage-hud" aria-hidden="true">
        <ul className="machine-stage-steps">
          {MACHINE_STAGES.map((step) => (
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
