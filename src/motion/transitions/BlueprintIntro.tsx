"use client";

import { useRef, useSyncExternalStore } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { setPageReady } from "@/motion/hooks/usePageReady";
import { startLenis, stopLenis } from "@/motion/lenisStore";
import { ensureDrawSVG, registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

const INTRO_SESSION_KEY = "vva-intro-played";

let introDone = false;
const introListeners = new Set<() => void>();

function markIntroDone(): void {
  if (introDone) return;
  introDone = true;
  if (typeof document !== "undefined") {
    document.documentElement.dataset.introState = "done";
  }
  for (const listener of introListeners) {
    listener();
  }
}

function subscribeIntro(listener: () => void): () => void {
  introListeners.add(listener);
  return () => {
    introListeners.delete(listener);
  };
}

function getIntroDoneClient(): boolean {
  if (introDone) return true;
  if (
    typeof window !== "undefined" &&
    window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches
  ) {
    return true;
  }
  return false;
}

async function waitForRealReadiness(): Promise<void> {
  const fontsTask =
    "fonts" in document ? document.fonts.ready.catch(() => undefined) : Promise.resolve();

  const heroImg = document.querySelector<HTMLImageElement>("[data-hero-media] img");
  const imgTask =
    heroImg && !heroImg.complete
      ? Promise.race([
          heroImg.decode().catch(() => undefined),
          new Promise<void>((resolve) => window.setTimeout(resolve, DUR.decodeTimeoutMs)),
        ])
      : Promise.resolve();

  await Promise.all([fontsTask, imgTask]);
}

export function BlueprintIntro() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const framePathRef = useRef<SVGRectElement>(null);
  const innerLineRef = useRef<SVGLineElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const isDone = useSyncExternalStore(subscribeIntro, getIntroDoneClient, () => false);

  useGSAP(
    () => {
      if (isDone) return;

      registerGsap();
      const overlay = overlayRef.current;
      if (!overlay) return;

      const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;
      if (reduced) {
        setPageReady(true);
        markIntroDone();
        return;
      }

      const alreadyPlayed = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
      document.documentElement.dataset.introState = "active";
      setPageReady(false);
      stopLenis();

      if (alreadyPlayed) {
        const tl = gsap.timeline({
          onComplete: () => {
            setPageReady(true);
            startLenis();
            markIntroDone();
          },
        });
        tl.to(overlay, {
          opacity: 0,
          duration: DUR.menuClose,
          ease: EASE.out,
        });
        return () => {
          tl.kill();
          startLenis();
        };
      }

      let cancelled = false;
      let exitTl: gsap.core.Timeline | null = null;
      let drawTl: gsap.core.Timeline | null = null;

      const runFull = async () => {
        const mainEl = document.querySelector<HTMLElement>("main");
        const heroMedia = document.querySelector<HTMLElement>("[data-hero-media]");
        const isLite = document.documentElement.classList.contains("motion-lite");
        const isCompact = isLite || window.innerWidth < 768;

        if (isCompact) {
          setPageReady(true);
          window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
          exitTl = gsap.timeline({
            onComplete: () => {
              if (cancelled) return;
              startLenis();
              markIntroDone();
            },
          });
          exitTl.to(overlay, {
            opacity: 0,
            duration: DUR.reducedFade * 2,
            ease: EASE.out,
          });
          return;
        }

        await ensureDrawSVG();
        if (cancelled) return;

        const frame = framePathRef.current;
        const innerLine = innerLineRef.current;
        const counterEl = counterRef.current;
        const wordmarkEl = wordmarkRef.current;

        const counter = { value: 0 };
        const minDurationMs = DUR.introMin * 1000;
        const maxDurationMs = DUR.introMax * 1000;
        const startTs = performance.now();

        drawTl = gsap.timeline();
        if (frame) {
          drawTl.fromTo(
            frame,
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: DUR.hairline, ease: EASE.inOut },
            0,
          );
        }
        if (innerLine) {
          drawTl.fromTo(
            innerLine,
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: DUR.fade, ease: EASE.inOut },
            0.25,
          );
        }
        if (wordmarkEl) {
          drawTl.fromTo(
            wordmarkEl,
            { yPercent: 110 },
            { yPercent: 0, duration: DUR.reveal, ease: EASE.out },
            0.4,
          );
        }

        const countTween = gsap.to(counter, {
          value: 92,
          duration: minDurationMs / 1000,
          ease: EASE.scrub,
          onUpdate: () => {
            if (counterEl) {
              counterEl.textContent = String(Math.round(counter.value)).padStart(3, "0");
            }
          },
        });

        await Promise.race([
          Promise.all([
            waitForRealReadiness(),
            new Promise<void>((resolve) => {
              const elapsed = performance.now() - startTs;
              window.setTimeout(resolve, Math.max(0, minDurationMs - elapsed));
            }),
          ]),
          new Promise<void>((resolve) => window.setTimeout(resolve, maxDurationMs)),
        ]);

        if (cancelled) return;
        countTween.kill();

        exitTl = gsap.timeline({
          onComplete: () => {
            if (cancelled) return;
            window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
            if (mainEl) gsap.set(mainEl, { clearProps: "clipPath" });
            startLenis();
            markIntroDone();
          },
        });

        exitTl.to(
          counter,
          {
            value: 100,
            duration: DUR.micro,
            ease: EASE.scrub,
            onUpdate: () => {
              if (counterEl) {
                counterEl.textContent = String(Math.round(counter.value)).padStart(
                  3,
                  "0",
                );
              }
            },
          },
          0,
        );

        exitTl.to(
          [counterEl, wordmarkEl].filter(Boolean),
          {
            yPercent: -110,
            duration: DUR.ui,
            ease: EASE.inOut,
          },
          0.15,
        );

        exitTl.to(
          overlay,
          {
            opacity: 0,
            duration: isCompact ? DUR.reducedFade * 2 : DUR.ui,
            ease: EASE.inOut,
          },
          isCompact ? 0.05 : 0.3,
        );

        if (mainEl && !isCompact) {
          exitTl.fromTo(
            mainEl,
            { clipPath: "inset(46% 42% 46% 42%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: DUR.hairline,
              ease: EASE.inOut,
            },
            0.3,
          );
        }

        if (heroMedia && !isCompact) {
          exitTl.fromTo(
            heroMedia,
            { scale: MOTION_CONFIG.heroScaleFrom },
            { scale: 1, duration: DUR.heroMedia, ease: EASE.out },
            0.3,
          );
        }

        exitTl.call(
          () => {
            setPageReady(true);
          },
          [],
          isCompact ? 0.05 : 0.3,
        );
      };

      void runFull();

      return () => {
        cancelled = true;
        drawTl?.kill();
        exitTl?.kill();
        startLenis();
      };
    },
    { scope: overlayRef, dependencies: [isDone] },
  );

  if (isDone) return null;

  return (
    <div
      ref={overlayRef}
      data-blueprint-intro=""
      aria-hidden="true"
      className="bg-forest fixed inset-0 z-50 flex flex-col justify-between p-6 text-white md:p-12"
    >
      <div className="flex items-center justify-between">
        <span className="text-beige font-sans text-xs tracking-[0.18em] uppercase">
          VVA Interiors &amp; Architects
        </span>
      </div>

      <div className="relative mx-auto flex w-full max-w-md flex-col items-center justify-center">
        <svg
          viewBox="0 0 320 200"
          fill="none"
          className="text-gold h-auto w-full max-w-[320px]"
        >
          <rect
            ref={framePathRef}
            x="12"
            y="12"
            width="296"
            height="176"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line
            ref={innerLineRef}
            x1="12"
            y1="100"
            x2="308"
            y2="100"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.65"
          />
        </svg>
        <div className="mt-6 overflow-hidden">
          <span
            ref={wordmarkRef}
            className="text-h2 inline-block font-serif tracking-[0.06em] text-white"
          >
            VVA
          </span>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div className="overflow-hidden">
          <span
            ref={counterRef}
            className="inline-block font-serif text-3xl tracking-tight text-white tabular-nums"
          >
            000
          </span>
        </div>
      </div>
    </div>
  );
}
