import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import type { DrawSVGPlugin as DrawSVGPluginType } from "gsap/DrawSVGPlugin";
import type { Flip as FlipType } from "gsap/Flip";
import type { Observer as ObserverType } from "gsap/Observer";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SplitText as SplitTextType } from "gsap/SplitText";
import { registerEases } from "@/motion/tokens";

let coreRegistered = false;

declare global {
  interface Window {
    __vvaGetScrollTriggerCount?: () => number;
  }
}

let splitTextPromise: Promise<typeof SplitTextType> | null = null;
let flipPromise: Promise<typeof FlipType> | null = null;
let drawSvgPromise: Promise<typeof DrawSVGPluginType> | null = null;
let observerPromise: Promise<typeof ObserverType> | null = null;

export function registerGsap(): void {
  if (typeof window === "undefined" || coreRegistered) return;

  gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
  registerEases();
  ScrollTrigger.config({ ignoreMobileResize: true });
  window.__vvaGetScrollTriggerCount = () => ScrollTrigger.getAll().length;

  coreRegistered = true;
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
  await Promise.all([ensureSplitText(), ensureFlip(), ensureDrawSVG(), ensureObserver()]);
}
