"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { usePageReady } from "@/motion/hooks/usePageReady";
import {
  ensureScrollTrigger,
  registerGsap,
  scheduleScrollTriggerRefresh,
} from "@/motion/registerGsap";
import { DUR, EASE, STUDIO } from "@/motion/tokens";

const MACHINE_STAGES = [
  { numeral: "01", label: "Rig & Pick Deck" },
  { numeral: "02", label: "Lower & Seat Slab" },
  { numeral: "03", label: "Columns & MEP" },
  { numeral: "04", label: "Set Roof Crown" },
] as const;

interface ConstructionHeroStageProps {
  children: React.ReactNode;
}

/**
 * Scroll-locked interactive worksite machine stage for /construction Hero:
 * - Zero manual toggle buttons; clean assembled rig on arrival
 * - Locking scroll moves the crane stage to dead-center main viewport
 * - Scroll advances the trolley, lowers precast Slab 01, sets MEP & upper columns,
 *   seats the Roof Crown, and releases seamlessly down into scope & 5-stage gates.
 */
export function ConstructionHeroStage({ children }: ConstructionHeroStageProps) {
  const root = useRef<HTMLElement>(null);
  const ready = usePageReady();
  const revealed = useRef(false);

  // Subtle initial shutter entrance when route resolves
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

  // Scroll-locked active Tower Crane work sequence
  useGSAP(
    (_, safe) => {
      const el = root.current;
      if (
        !el ||
        !safe ||
        document.documentElement.matches(".motion-lite,.motion-failed")
      )
        return;

      let disposed = false;
      const mm = gsap.matchMedia();

      const setup = safe(() => {
        const crumb = el.querySelector<HTMLElement>(".arrival-crumb");
        const copy = el.querySelector<HTMLElement>(".arrival-copy");
        const rail = el.querySelector<HTMLElement>(".arrival-index");
        const model = el.querySelector<HTMLElement>(".study-model");
        const trolley = el.querySelector<SVGGElement>("[data-crane-trolley]");
        const cable = el.querySelector<SVGGElement>("[data-hoist-cable]");
        const payload = el.querySelector<SVGGElement>("[data-hoist-payload]");
        const slabItem = el.querySelector<SVGGElement>('[data-payload-item="slab"]');
        const crownItem = el.querySelector<SVGGElement>('[data-payload-item="crown"]');
        const seatedSlab = el.querySelector<SVGGElement>("[data-work-slab]");
        const workMep = el.querySelector<SVGGElement>("[data-work-mep]");
        const upperCols = el.querySelector<SVGGElement>("[data-work-upper]");
        const seatedCrown = el.querySelector<SVGGElement>("[data-work-crown]");
        const lasers = el.querySelector<SVGGElement>("[data-laser-guides]");
        const hud = el.querySelector<HTMLElement>(".hero-stage-hud");
        const captions = el.querySelectorAll<HTMLElement>("[data-machine-step]");
        const progressBar = el.querySelector<HTMLElement>(".hero-stage-progress");

        if (!model || !trolley || !cable || !payload || !slabItem || !crownItem) return;

        // Desktop: lock viewport, center crane, build multi-tier structure on scroll, release
        mm.add(
          "(min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
          () => {
            el.dataset.heroLocked = "true";

            // Arrival initial state: Crane holds Precast Slab 01 suspended left over staging bay
            gsap.set(trolley, { x: -125 });
            gsap.set(cable, { scaleY: 0.55 });
            gsap.set(payload, { y: 110 });
            gsap.set(slabItem, { opacity: 1 });
            gsap.set(crownItem, { opacity: 0 });
            gsap.set([seatedSlab, workMep, upperCols, seatedCrown, lasers], {
              opacity: 0,
            });
            gsap.set(upperCols, { y: 18 });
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
              const maxScaleW =
                (heroRect.width * 0.74) / Math.max(modelRect.width, 1);
              const maxScaleH = (usableH * 0.66) / Math.max(modelRect.height, 1);
              const targetScale = Math.min(1.28, maxScaleW, maxScaleH);
              const centerDx =
                heroRect.left +
                heroRect.width / 2 -
                (modelRect.left + modelRect.width / 2);
              const centerDy =
                heroRect.top +
                navH +
                usableH * 0.46 -
                (modelRect.top + modelRect.height / 2);
              return { centerDx, centerDy, targetScale };
            };

            let camera = measureCamera();

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "+=270%",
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

            if (progressBar) {
              tl.to(progressBar, { scaleX: 1, duration: 2.8, ease: "none" }, 0);
            }

            // Phase 1 (0.00 -> 0.55): Clear hero copy + move crane rig cleanly into main screen
            if (crumb) {
              tl.to(crumb, { opacity: 0, y: -16, duration: 0.28, ease: "power2.in" }, 0);
              tl.set(crumb, { pointerEvents: "none" }, 0.14);
            }
            if (copy) {
              tl.to(copy, { opacity: 0, y: -34, duration: 0.36, ease: "power2.in" }, 0);
              tl.set(copy, { pointerEvents: "none" }, 0.18);
            }
            if (rail) {
              tl.to(rail, { opacity: 0, y: 24, duration: 0.34, ease: "power2.in" }, 0);
              tl.set(rail, { pointerEvents: "none" }, 0.18);
            }

            tl.to(
              model,
              {
                x: () => camera.centerDx,
                y: () => camera.centerDy,
                scale: () => camera.targetScale,
                duration: 0.56,
                ease: EASE.inOut,
              },
              0.04,
            );
            if (hud) {
              tl.to(hud, { opacity: 1, duration: 0.25, ease: "power1.out" }, 0.4);
            }
            if (captions.length > 0) {
              tl.to(
                captions,
                { opacity: 0.46, y: 0, duration: 0.4, stagger: 0.08, ease: EASE.out },
                0.44,
              );
              const step1 = captions.item(0);
              const step2 = captions.item(1);
              const step3 = captions.item(2);
              const step4 = captions.item(3);
              if (step1) tl.to(step1, { opacity: 1, duration: 0.18 }, 0.52);
              if (step1 && step2) {
                tl.to(step1, { opacity: 0.46, duration: 0.18 }, 1.0);
                tl.to(step2, { opacity: 1, duration: 0.18 }, 1.0);
              }
              if (step2 && step3) {
                tl.to(step2, { opacity: 0.46, duration: 0.18 }, 1.52);
                tl.to(step3, { opacity: 1, duration: 0.18 }, 1.52);
              }
              if (step3 && step4) {
                tl.to(step3, { opacity: 0.46, duration: 0.18 }, 1.98);
                tl.to(step4, { opacity: 1, duration: 0.18 }, 1.98);
              }
            }

            // Phase 2 (0.55 -> 1.48): Machine glides trolley over columns & lowers Slab 01 cleanly
            tl.to(lasers, { opacity: 0.85, duration: 0.35, ease: "power1.out" }, 0.52);
            tl.to(
              trolley,
              { x: 0, duration: 0.48, ease: EASE.inOut },
              0.55,
            );
            tl.to(
              cable,
              { scaleY: 1.07, duration: 0.48, ease: EASE.inOut },
              1.02,
            );
            tl.to(
              payload,
              { y: 214, duration: 0.48, ease: EASE.inOut },
              1.02,
            );

            // Lock Slab 01 onto columns & illuminate hydro-tested MEP conduit loop
            tl.set(seatedSlab, { opacity: 1 }, 1.5);
            tl.set(slabItem, { opacity: 0 }, 1.5);
            tl.to(workMep, { opacity: 1, duration: 0.32, ease: EASE.out }, 1.52);

            // Phase 3 (1.55 -> 2.38): Hoist retracts, erects upper columns, & sets Crown Roof Canopy
            tl.to(
              cable,
              { scaleY: 0.42, duration: 0.34, ease: "power2.out" },
              1.54,
            );
            tl.to(
              payload,
              { y: 84, duration: 0.34, ease: "power2.out" },
              1.54,
            );
            tl.to(
              upperCols,
              { opacity: 1, y: 0, duration: 0.42, ease: EASE.out },
              1.66,
            );

            // Pick & Set Crown Deck
            tl.to(trolley, { x: -115, duration: 0.24, ease: "power1.inOut" }, 1.82);
            tl.set(crownItem, { opacity: 1 }, 1.98);
            tl.to(trolley, { x: 0, duration: 0.28, ease: EASE.inOut }, 2.0);
            tl.to(
              cable,
              { scaleY: 0.6235, duration: 0.34, ease: EASE.inOut },
              2.22,
            );
            tl.to(
              payload,
              { y: 124.7, duration: 0.34, ease: EASE.inOut },
              2.22,
            );

            // Lock Crown Canopy cleanly and retract hook slightly into proud architectural hold
            tl.set(seatedCrown, { opacity: 1 }, 2.54);
            tl.set(crownItem, { opacity: 0 }, 2.54);
            tl.to(lasers, { opacity: 0, duration: 0.25 }, 2.56);
            tl.to(
              cable,
              { scaleY: 0.42, duration: 0.24, ease: "power2.out" },
              2.56,
            );
            tl.to(
              payload,
              { y: 84, duration: 0.24, ease: "power2.out" },
              2.56,
            );

            // Phase 4 (2.56 -> 2.86): Dwell & gentle pull-back into Construction Scope below
            tl.to(
              model,
              {
                scale: () => camera.targetScale * 0.96,
                duration: 0.3,
                ease: "power2.out",
              },
              2.58,
            );
            if (hud) {
              tl.to(hud, { opacity: 0, duration: 0.26, ease: "power1.in" }, 2.6);
            }

            scheduleScrollTriggerRefresh();

            return () => {
              delete el.dataset.heroLocked;
            };
          },
        );

        // Mobile & tablet: non-pinned scroll-driven machine erection without pin friction
        mm.add("(max-width: 959px) and (prefers-reduced-motion: no-preference)", () => {
          gsap.set(trolley, { x: -110 });
          gsap.set(cable, { scaleY: 0.55 });
          gsap.set(payload, { y: 110 });
          gsap.set(slabItem, { opacity: 1 });
          gsap.set(crownItem, { opacity: 0 });
          gsap.set([seatedSlab, workMep, upperCols, seatedCrown, lasers], {
            opacity: 0,
          });

          const mobileTl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom 15%",
              scrub: 0.55,
            },
          });

          mobileTl
            .to(trolley, { x: 0, duration: 0.45, ease: EASE.inOut }, 0)
            .to(cable, { scaleY: 1.07, duration: 0.45, ease: EASE.inOut }, 0.35)
            .to(payload, { y: 214, duration: 0.45, ease: EASE.inOut }, 0.35)
            .set(seatedSlab, { opacity: 1 }, 0.8)
            .set(slabItem, { opacity: 0 }, 0.8)
            .to(
              [workMep, upperCols, seatedCrown],
              {
                opacity: 1,
                duration: 0.4,
                stagger: 0.08,
              },
              0.82,
            )
            .to(cable, { scaleY: 0.42, duration: 0.32, ease: "power2.out" }, 0.9)
            .to(payload, { y: 84, duration: 0.32, ease: "power2.out" }, 0.9);
        });
      });

      void ensureScrollTrigger().then(() => {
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
      id="construction-hero"
      className="arrival"
      data-surface="beige"
      aria-labelledby="hero-heading"
    >
      {children}

      {/* Minimal live machine sequence status & progress hairline */}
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
