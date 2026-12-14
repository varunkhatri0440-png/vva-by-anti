import type { RefObject } from "react";
import { gsap } from "gsap";
import { ensureFlip } from "@/motion/registerGsap";
import {
  clearTransitionVariant,
  getSharedFrame,
  setSharedFrame,
} from "@/motion/transitions/transitionStore";
import { DUR, EASE } from "@/motion/tokens";

function getFrameLayer(): HTMLElement | null {
  return document.querySelector<HTMLElement>(".vva-frame-layer");
}

function clearFrameLayer(): void {
  const layer = getFrameLayer();
  if (layer) layer.replaceChildren();
}

export function runSharedFrameLeave(next: () => void, lockPage: () => void): () => void {
  const payload = getSharedFrame();
  const layer = getFrameLayer();

  if (!payload || !layer) {
    clearTransitionVariant();
    next();
    return () => {};
  }

  lockPage();
  clearFrameLayer();

  let clone: HTMLElement;
  if (payload.src) {
    const imgClone = document.createElement("img");
    imgClone.src = payload.src;
    imgClone.alt = payload.alt;
    imgClone.style.objectFit = "cover";
    clone = imgClone;
  } else {
    const placeholderClone = document.createElement("div");
    placeholderClone.style.backgroundColor = "#E8E2D6";
    placeholderClone.style.border = "1px solid rgba(23, 63, 48, 0.2)";
    clone = placeholderClone;
  }

  clone.dataset.flipClone = "true";
  Object.assign(clone.style, {
    position: "fixed",
    top: `${payload.rect.top}px`,
    left: `${payload.rect.left}px`,
    width: `${payload.rect.width}px`,
    height: `${payload.rect.height}px`,
    margin: "0",
    pointerEvents: "none",
  });
  layer.appendChild(clone);

  const sourceEl = document.querySelector<HTMLElement>(
    `[data-flip-card="${CSS.escape(payload.id)}"]`,
  );
  if (sourceEl) {
    gsap.set(sourceEl, { opacity: 0 });
  }

  const tl = gsap.timeline();
  tl.to(
    "main",
    {
      opacity: 0,
      duration: DUR.panelTextOut,
      ease: EASE.leave,
    },
    0,
  );
  tl.call(() => next(), [], 0.45);

  return () => {
    tl.kill();
  };
}

async function decodeWithTimeout(
  img: HTMLImageElement | null,
  timeoutMs: number,
): Promise<boolean> {
  if (!img) return true;
  if (img.complete && img.naturalWidth > 0) return true;

  try {
    await Promise.race([
      img.decode(),
      new Promise<never>((_, reject) =>
        window.setTimeout(() => reject(new Error("decode-timeout")), timeoutMs),
      ),
    ]);
    return true;
  } catch {
    return Boolean(img.complete && img.naturalWidth > 0);
  }
}

export function runSharedFrameEnter(
  next: () => void,
  options: {
    scrollToTopNow: () => void;
    unlockPage: () => void;
    setPageReady: (ready: boolean) => void;
    focusMainHeading: () => void;
    fallbackEnter: () => () => void;
  },
): () => void {
  const payload = getSharedFrame();
  const layer = getFrameLayer();
  const clone = layer?.querySelector<HTMLElement>("[data-flip-clone]");
  const heroWrapper = document.querySelector<HTMLElement>("[data-flip-hero]");

  if (!payload || !clone || !heroWrapper) {
    clearFrameLayer();
    setSharedFrame(null);
    clearTransitionVariant();
    return options.fallbackEnter();
  }

  let cancelled = false;
  let activeTween: gsap.core.Tween | null = null;
  const heroImg = heroWrapper.querySelector<HTMLImageElement>("img");

  options.scrollToTopNow();
  options.setPageReady(false);

  const execute = async () => {
    const [Flip, decoded] = await Promise.all([
      ensureFlip(),
      decodeWithTimeout(heroImg, DUR.decodeTimeoutMs),
    ]);

    if (cancelled) return;

    if (!decoded && heroImg) {
      clearFrameLayer();
      setSharedFrame(null);
      clearTransitionVariant();
      gsap.set(heroWrapper, { visibility: "visible" });
      options.setPageReady(true);
      options.unlockPage();
      options.focusMainHeading();
      next();
      return;
    }

    // Single documented exception to compositor-only rule: Flip.fit resizes one clone with object-fit: cover.
    activeTween = Flip.fit(clone, heroWrapper, {
      scale: false,
      duration: DUR.flip,
      ease: EASE.inOut,
      onComplete: () => {
        if (cancelled) return;
        gsap.set(heroWrapper, { visibility: "visible" });
        clearFrameLayer();
        setSharedFrame(null);
        clearTransitionVariant();
        options.setPageReady(true);
        options.unlockPage();
        options.focusMainHeading();
        next();
      },
    }) as gsap.core.Tween;
  };

  void execute();

  return () => {
    cancelled = true;
    activeTween?.kill();
    clearFrameLayer();
    setSharedFrame(null);
    clearTransitionVariant();
  };
}

export function captureFlipCardElement(
  id: string,
  cardElement: HTMLElement | null,
  fallbackRef?: RefObject<HTMLElement | null>,
): void {
  const target = cardElement ?? fallbackRef?.current;
  if (!target) return;

  const img = target.querySelector<HTMLImageElement>("img");
  if (img) {
    const rect = img.getBoundingClientRect();
    setSharedFrame({
      id,
      src: img.currentSrc || img.src,
      alt: img.alt,
      rect: {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      },
    });
    return;
  }

  const placeholder = target.querySelector<HTMLElement>('[data-placeholder="vva-image"]');
  if (placeholder) {
    const rect = placeholder.getBoundingClientRect();
    setSharedFrame({
      id,
      src: "",
      alt: "VVA project image placeholder",
      rect: {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      },
    });
  }
}
