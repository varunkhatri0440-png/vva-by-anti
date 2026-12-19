"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { FLOOR_CUTAWAYS, type FloorId } from "@/lib/data/floorCutaways";
import { usePageReady } from "@/motion/hooks/usePageReady";
import {
  ensureScrollTrigger,
  preserveFocus,
  registerGsap,
  syncPinnedHeroScroll,
} from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG, STUDIO } from "@/motion/tokens";

const FloorCutaway3D = dynamic(
  () => import("./FloorCutaway3D").then((mod) => mod.FloorCutaway3D),
  { ssr: false },
);

interface ModelControlsProps {
  children: React.ReactNode;
}

const VALID_FLOORS = new Set<FloorId>(["base", "storey", "roof"]);

function isFloorId(value: string | undefined): value is FloorId {
  return value !== undefined && VALID_FLOORS.has(value as FloorId);
}

/**
 * Scroll-locked flagship hero stage for HomeHero:
 * 1) Assembled facade on arrival (matching reference framing)
 * 2) Camera glides Residence onto main screen as copy recedes
 * 3) Telescopic floor explosion + facade fade exposing interior rooms & stair core
 * 4) Clicking any floor (in 3D SVG or level bar) isolates it & tilts into a true 3D vertical cutaway
 */
export function ModelControls({ children }: ModelControlsProps) {
  const root = useRef<HTMLElement>(null);
  const ready = usePageReady();
  const revealed = useRef(false);
  const [selectedFloor, setSelectedFloor] = useState<FloorId | null>(null);
  const [cutawayOpened, setCutawayOpened] = useState(false);
  const [cutawayReady, setCutawayReady] = useState(false);
  const prevFloor = useRef<FloorId | null>(null);
  const planTl = useRef<gsap.core.Timeline | null>(null);

  const selectFloor = useCallback((next: FloorId | null) => {
    if (next !== null) setCutawayOpened(true);
    setSelectedFloor((curr) => (next && curr === next ? null : next));
  }, []);

  const handleCutawayReady = useCallback(() => {
    setCutawayReady(true);
  }, []);

  // Subtle initial shutter clip entrance on load / transition completion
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
        const svg = root.current?.querySelector<SVGSVGElement>(".residence");
        if (!svg) return;
        revealed.current = true;
        gsap.from(svg, {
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

  // Scroll-locked camera centering + telescopic room reveal
  useGSAP(
    (_, safe) => {
      const el = root.current;
      if (!el || !safe || document.documentElement.matches(".motion-lite,.motion-failed"))
        return;

      let disposed = false;
      const mm = gsap.matchMedia();

      const setup = safe(
        (ScrollTrigger: Awaited<ReturnType<typeof ensureScrollTrigger>>) => {
          const copy = el.querySelector<HTMLElement>(".arrival-copy");
          const rail = el.querySelector<HTMLElement>(".arrival-index");
          const model = el.querySelector<HTMLElement>(".study-model");
          const base = el.querySelector<SVGGElement>('[data-level="base"]');
          const storey = el.querySelector<SVGGElement>('[data-level="storey"]');
          const roof = el.querySelector<SVGGElement>('[data-level="roof"]');
          const shells = el.querySelectorAll<SVGGElement>('[data-shell="front"]');
          const interiors = el.querySelectorAll<SVGGElement>("[data-interior]");
          const hud = el.querySelector<HTMLElement>(".hero-stage-hud");
          const captions = el.querySelectorAll<HTMLElement>("[data-stage-caption]");
          const progressBar = el.querySelector<HTMLElement>(".hero-stage-progress");

          if (!model || !base || !storey || !roof) return;

          // Desktop: full page lock -> center camera -> explode rooms -> calm release
          mm.add(
            "(min-width: 960px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
            () => {
              el.dataset.heroLocked = "true";
              gsap.set(interiors, { opacity: 0, y: 10 });
              gsap.set(shells, { opacity: 1 });
              if (hud) gsap.set(hud, { opacity: 0, pointerEvents: "none" });
              if (captions.length > 0) gsap.set(captions, { opacity: 0, y: 12 });
              if (progressBar) gsap.set(progressBar, { scaleX: 0 });

              const getCamera = () => {
                const navH =
                  parseFloat(
                    getComputedStyle(document.documentElement).getPropertyValue("--nav"),
                  ) || 88;
                const heroRect = el.getBoundingClientRect();
                const modelRect = model.getBoundingClientRect();
                const usableH = Math.max(heroRect.height - navH, 1);
                const maxScaleW = (heroRect.width * 0.72) / Math.max(modelRect.width, 1);
                const maxScaleH = (usableH * 0.6) / Math.max(modelRect.height, 1);
                const targetScale = Math.min(1.3, maxScaleW, maxScaleH);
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

              let tl!: gsap.core.Timeline;
              preserveFocus(el, () => {
                tl = gsap.timeline({
                  scrollTrigger: {
                    trigger: el,
                    start: "top top",
                    end: "+=250%",
                    pin: true,
                    pinSpacing: true,
                    refreshPriority: 1,
                    scrub: 0.65,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onLeave: () => {
                      setSelectedFloor(null);
                    },
                  },
                });
              });

              if (progressBar) {
                tl.to(progressBar, { scaleX: 1, duration: 2.3, ease: "none" }, 0);
              }

              // Phase 1 (0.00 -> 0.56): Copy clears calmly; camera glides building to center stage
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
                  x: () => getCamera().centerDx,
                  y: () => getCamera().centerDy,
                  scale: () => getCamera().targetScale,
                  duration: 0.56,
                  ease: EASE.inOut,
                },
                0.04,
              );

              if (hud) {
                tl.to(hud, { opacity: 1, duration: 0.25, ease: "power1.out" }, 0.42);
                tl.set(hud, { pointerEvents: "auto" }, 0.62);
              }

              // Phase 2 (0.56 -> 1.56): Floors explode apart + front glazing ghosts to unveil rooms
              tl.to(roof, { y: -60, duration: 0.85, ease: EASE.inOut }, 0.56);
              tl.to(storey, { y: -6, duration: 0.85, ease: EASE.inOut }, 0.56);
              tl.to(base, { y: 58, duration: 0.85, ease: EASE.inOut }, 0.56);

              tl.to(
                shells,
                { opacity: 0.14, duration: 0.52, ease: "power2.inOut" },
                0.62,
              );
              tl.to(
                interiors,
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.62,
                  stagger: 0.07,
                  ease: EASE.out,
                },
                0.68,
              );

              tl.to(
                model,
                {
                  scale: () => getCamera().targetScale * 1.045,
                  y: () => getCamera().centerDy - 4,
                  duration: 0.85,
                  ease: "sine.inOut",
                },
                0.6,
              );

              if (captions.length > 0) {
                tl.to(
                  captions,
                  { opacity: 1, y: 0, duration: 0.48, stagger: 0.1, ease: EASE.out },
                  0.78,
                );
              }

              // Phase 3 (1.98 -> 2.30): Calm camera pull-back & release into Philosophy
              tl.to(
                model,
                {
                  scale: () => getCamera().targetScale * 0.96,
                  duration: 0.32,
                  ease: "power2.out",
                },
                1.98,
              );
              if (hud) {
                tl.set(hud, { pointerEvents: "none" }, 2.0);
                tl.to(hud, { opacity: 0, duration: 0.28, ease: "power1.in" }, 2.02);
              }

              syncPinnedHeroScroll(ScrollTrigger);

              return () => {
                delete el.dataset.heroLocked;
              };
            },
          );

          // Mobile & tablet: non-pinned scroll-driven cutaway reveal with halved travel
          mm.add("(max-width: 959px) and (prefers-reduced-motion: no-preference)", () => {
            gsap.set(interiors, { opacity: 0, y: 6 });
            gsap.set(shells, { opacity: 1 });

            const mobileTl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom 20%",
                scrub: 0.55,
                onLeave: () => {
                  setSelectedFloor(null);
                },
              },
            });

            mobileTl
              .to(roof, { y: -36, duration: 1, ease: EASE.inOut }, 0)
              .to(storey, { y: -4, duration: 1, ease: EASE.inOut }, 0)
              .to(base, { y: 34, duration: 1, ease: EASE.inOut }, 0)
              .to(shells, { opacity: 0.2, duration: 0.7, ease: "power2.inOut" }, 0.15)
              .to(
                interiors,
                { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: EASE.out },
                0.2,
              );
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

  // Seamless 3D isolation & pitch transition into the floor's vertical 3D cutaway
  useGSAP(
    (_, safe) => {
      const el = root.current;
      if (!el || !safe) return;

      const camera = el.querySelector<HTMLElement>(".study-camera");
      const cutawayStage = el.querySelector<HTMLElement>(".cutaway-stage");
      const focusGroups = el.querySelectorAll<SVGGElement>("[data-focus]");
      const cutawayParts = el.querySelectorAll<SVGElement>(
        ".cutaway-stage [data-cutaway-part], .cutaway-stage [data-cutaway-label]",
      );
      if (!camera || !cutawayStage) return;

      const wasOpen = prevFloor.current;
      prevFloor.current = selectedFloor;

      if (wasOpen === null && selectedFloor === null) return;

      registerGsap();
      planTl.current?.kill();

      const reduced =
        window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches ||
        document.documentElement.matches(".motion-lite,.motion-failed");

      if (reduced) {
        if (selectedFloor) {
          gsap.set(camera, { opacity: 0 });
          gsap.set(cutawayStage, { opacity: 1, pointerEvents: "auto" });
        } else {
          gsap.set(cutawayStage, { opacity: 0, pointerEvents: "none" });
          gsap.set(camera, { opacity: 1, clearProps: "transform" });
          gsap.set(focusGroups, { opacity: 1, y: 0, clearProps: "transform" });
        }
        return;
      }

      const tl = gsap.timeline();
      planTl.current = tl;

      if (selectedFloor !== null) {
        if (wasOpen === null) {
          // 1) Push unselected floors outward & lift chosen floor cleanly into focus
          focusGroups.forEach((group) => {
            const id = group.dataset.focus;
            if (id === selectedFloor) {
              const centerShift =
                selectedFloor === "base" ? -42 : selectedFloor === "roof" ? 48 : 0;
              tl.to(
                group,
                { y: centerShift, opacity: 1, duration: 0.42, ease: EASE.inOut },
                0,
              );
            } else {
              const awayY = id === "roof" ? -105 : id === "base" ? 105 : 80;
              tl.to(
                group,
                { y: awayY, opacity: 0, duration: 0.36, ease: "power2.in" },
                0,
              );
            }
          });

          // 2) Pitch 3D stack down seamlessly into vertical overhead 3D cutaway
          tl.to(
            camera,
            {
              scale: 0.94,
              rotationX: 46,
              transformPerspective: 1300,
              opacity: 0,
              duration: 0.46,
              ease: EASE.inOut,
            },
            0.06,
          )
            .set(cutawayStage, { pointerEvents: "auto" }, 0.16)
            .fromTo(
              cutawayStage,
              {
                opacity: 0,
                rotationX: -28,
                scale: 0.92,
                transformPerspective: 1300,
              },
              {
                opacity: 1,
                rotationX: 0,
                scale: 1,
                duration: 0.68,
                ease: EASE.out,
              },
              0.16,
            );
        }

        // 3) Cascade 3D cutaway grid, plinth slab, cut walls, rooms, and labels in vertical relief
        if (cutawayParts.length > 0) {
          tl.fromTo(
            cutawayParts,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.045,
              ease: EASE.out,
            },
            wasOpen === null ? 0.28 : 0.02,
          );
        }
      } else {
        // Exit 3D vertical cutaway back into the exploded 3D stack
        tl.set(cutawayStage, { pointerEvents: "none" }, 0)
          .to(
            cutawayStage,
            {
              opacity: 0,
              rotationX: -24,
              scale: 0.94,
              transformPerspective: 1300,
              duration: 0.36,
              ease: "power2.in",
            },
            0,
          )
          .to(
            focusGroups,
            {
              y: 0,
              opacity: 1,
              duration: 0.54,
              ease: EASE.out,
              clearProps: "transform",
            },
            0.12,
          )
          .to(
            camera,
            {
              scale: 1,
              rotationX: 0,
              opacity: 1,
              duration: 0.58,
              ease: EASE.out,
              clearProps: "transform",
            },
            0.1,
          );
      }

      return () => {
        tl.kill();
      };
    },
    { scope: root, dependencies: [selectedFloor, cutawayReady], revertOnUpdate: false },
  );

  // Subtle interactive mouse-orbit 3D parallax on desktop when viewing a vertical 3D floor cutaway
  useEffect(() => {
    const el = root.current;
    if (!selectedFloor || !el) return;
    const finePointer = window.matchMedia(MOTION_CONFIG.finePointerQuery).matches;
    const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;
    if (!finePointer || reduced) return;

    const rig = el.querySelector<HTMLElement>(".cutaway-3d-tilt");
    if (!rig) return;

    const rx = gsap.quickTo(rig, "rotationX", { duration: 0.55, ease: "power3.out" });
    const ry = gsap.quickTo(rig, "rotationY", { duration: 0.55, ease: "power3.out" });
    gsap.set(rig, { transformPerspective: 1300 });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      rx(-ny * 6.5);
      ry(nx * 8);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.set(rig, { clearProps: "transform" });
    };
  }, [selectedFloor]);

  // Escape key & focus handoff cleanly into the 3D vertical floor bar
  useEffect(() => {
    if (!selectedFloor) return;
    const closeBtn = root.current?.querySelector<HTMLButtonElement>(".plan-close");
    const raf = requestAnimationFrame(() => {
      closeBtn?.focus({ preventScroll: true });
    });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedFloor(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedFloor]);

  // Direct click on any 3D SVG floor ([data-level]) launches its 3D vertical cutaway
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const residence = el.querySelector<SVGSVGElement>(".residence");
    if (!residence) return;

    const handleFloorClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const level = target?.closest<SVGGElement>("[data-level]")?.dataset.level;
      if (isFloorId(level)) {
        selectFloor(level);
      }
    };

    residence.addEventListener("click", handleFloorClick);
    return () => residence.removeEventListener("click", handleFloorClick);
  }, [selectFloor]);

  return (
    <section
      ref={root}
      className="arrival"
      data-surface="white"
      data-viewing-floor={selectedFloor ?? undefined}
      aria-labelledby="hero-heading"
    >
      {children}

      {/* Floor level buttons & scroll datum revealed when building explodes */}
      <div className="hero-stage-hud">
        <div
          className="hero-stage-levels"
          role="group"
          aria-label="Open 3D vertical cutaway of floor"
        >
          {FLOOR_CUTAWAYS.map((plan) => (
            <button
              key={plan.id}
              type="button"
              data-stage-caption={plan.id}
              aria-pressed={selectedFloor === plan.id}
              onClick={() => selectFloor(plan.id)}
            >
              <span>{plan.numeral}</span>
              {plan.label}
            </button>
          ))}
        </div>
        <div className="hero-stage-track" aria-hidden="true">
          <div className="hero-stage-progress" />
        </div>
      </div>

      {/* Seamless Frameless 3D Vertical Floor Cutaway View (loaded on first floor click) */}
      {cutawayOpened && (
        <FloorCutaway3D
          activeFloor={selectedFloor}
          onSelectFloor={(floor) => setSelectedFloor(floor)}
          onClose={() => setSelectedFloor(null)}
          onReady={handleCutawayReady}
        />
      )}
    </section>
  );
}
