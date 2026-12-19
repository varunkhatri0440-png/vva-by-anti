import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import type { DrawSVGPlugin as DrawSVGPluginType } from "gsap/DrawSVGPlugin";
import type { Flip as FlipType } from "gsap/Flip";
import type { Observer as ObserverType } from "gsap/Observer";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import type { SplitText as SplitTextType } from "gsap/SplitText";
import { scrollToTarget } from "@/motion/lenisStore";
import { registerEases } from "@/motion/tokens";

let coreRegistered = false;

declare global {
  interface Window {
    __vvaGetScrollTriggerCount?: () => number;
  }
}

let scrollTriggerPromise: Promise<typeof ScrollTriggerType> | null = null;
let refreshTimer: number | null = null;

export function preserveFocus(container: HTMLElement | Document, fn: () => void): void {
  const active =
    typeof document !== "undefined" &&
    document.activeElement instanceof HTMLElement &&
    (container === document || container.contains(document.activeElement))
      ? document.activeElement
      : null;
  fn();
  if (active && document.activeElement !== active) {
    active.focus({ preventScroll: true });
  }
}

export function scheduleScrollTriggerRefresh(delayMs = 90): void {
  if (typeof window === "undefined") return;
  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    void ensureScrollTrigger().then((ScrollTrigger) => {
      preserveFocus(document, () => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    });
  }, delayMs);
}

/** Resolves an in-page hash element and returns its exact document Y offset cleanly. */
export function resolveHashTargetY(hash: string): number | null {
  if (!hash || hash.length <= 1) return null;
  let id = hash.startsWith("#") ? hash.slice(1) : hash;
  try {
    id = decodeURIComponent(id);
  } catch {
    // Keep raw fragment if percent decoding fails
  }
  const target = document.getElementById(id);
  if (!target) return null;
  if (target.id === "main-content") return 0;
  const marginTop = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  return Math.max(
    0,
    Math.round(target.getBoundingClientRect().top + window.scrollY - marginTop),
  );
}

/**
 * Sorts and refreshes ScrollTriggers after a pinned hero mounts, and re-aligns
 * the viewport if a visitor landed mid-boot on a downstream #anchor target.
 */
export function syncPinnedHeroScroll(ScrollTrigger: typeof ScrollTriggerType): void {
  preserveFocus(document, () => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  });

  const targetY = resolveHashTargetY(window.location.hash);
  if (targetY === null) return;
  scrollToTarget(targetY, { immediate: true });
  ScrollTrigger.update();
}
let splitTextPromise: Promise<typeof SplitTextType> | null = null;
let flipPromise: Promise<typeof FlipType> | null = null;
let drawSvgPromise: Promise<typeof DrawSVGPluginType> | null = null;
let observerPromise: Promise<typeof ObserverType> | null = null;

export function registerGsap(): void {
  if (typeof window === "undefined" || coreRegistered) return;

  gsap.registerPlugin(CustomEase, useGSAP);
  registerEases();

  coreRegistered = true;
}

export async function ensureScrollTrigger(): Promise<typeof ScrollTriggerType> {
  registerGsap();
  if (!scrollTriggerPromise) {
    scrollTriggerPromise = import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      window.__vvaGetScrollTriggerCount = () => ScrollTrigger.getAll().length;
      return ScrollTrigger;
    });
  }
  return scrollTriggerPromise;
}

export async function ensureSplitText(): Promise<typeof SplitTextType> {
  registerGsap();
  if (!splitTextPromise) {
    splitTextPromise = import("gsap/SplitText").then(({ SplitText }) => {
      gsap.registerPlugin(SplitText);
      return SplitText;
    });
  }
  return splitTextPromise;
}

export async function ensureFlip(): Promise<typeof FlipType> {
  registerGsap();
  if (!flipPromise) {
    flipPromise = import("gsap/Flip").then(({ Flip }) => {
      gsap.registerPlugin(Flip);
      return Flip;
    });
  }
  return flipPromise;
}

export async function ensureDrawSVG(): Promise<typeof DrawSVGPluginType> {
  registerGsap();
  if (!drawSvgPromise) {
    drawSvgPromise = import("gsap/DrawSVGPlugin").then(({ DrawSVGPlugin }) => {
      gsap.registerPlugin(DrawSVGPlugin);
      return DrawSVGPlugin;
    });
  }
  return drawSvgPromise;
}

export async function ensureObserver(): Promise<typeof ObserverType> {
  registerGsap();
  if (!observerPromise) {
    observerPromise = import("gsap/Observer").then(({ Observer }) => {
      gsap.registerPlugin(Observer);
      return Observer;
    });
  }
  return observerPromise;
}

export async function registerAllGsap(): Promise<void> {
  registerGsap();
  await Promise.all([
    ensureScrollTrigger(),
    ensureSplitText(),
    ensureFlip(),
    ensureDrawSVG(),
    ensureObserver(),
  ]);
}
