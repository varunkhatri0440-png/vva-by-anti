import { CustomEase } from "gsap/CustomEase";

export const EASE = {
  /** Reveals and settles: cubic-bezier(0.16, 1, 0.3, 1) */
  out: "vvaOut",
  /** Curtains, menus, pins: cubic-bezier(0.76, 0, 0.24, 1) */
  inOut: "vvaInOut",
  /** Small UI feedback & magnetic return */
  soft: "power3.out",
  /** Transition leave push */
  leave: "power3.in",
  hover: "power2.out",
  /** Scrubbed timelines remain linear */
  scrub: "none",
} as const;

export const DUR = {
  micro: 0.25,
  stepOut: 0.35,
  panelTextOut: 0.4,
  ui: 0.5,
  menuClose: 0.6,
  panelShutter: 0.7,
  themeShift: 0.8,
  route: 0.9,
  fade: 0.9,
  check: 0.9,
  reveal: 1.1,
  flip: 1.1,
  hairline: 1.2,
  hoverImg: 1.2,
  hero: 1.4,
  heroMedia: 1.6,
  count: 1.6,
  introMin: 1.8,
  introMax: 4.0,
  failsafeMs: 4000,
  decodeTimeoutMs: 1000,
  reducedFade: 0.15,
  magneticReturn: 0.6,
  cursorFollow: 0.4,
  marqueeLoop: 40,
} as const;

export const STAGGER = {
  wordmark: 0.04,
  words: 0.06,
  shutters: 0.07,
  menuLinks: 0.08,
  lines: 0.1,
  items: 0.12,
} as const;

/** Base motion distances in pixels; halve on mobile viewports */
export const DIST = {
  sm: 16,
  step: 24,
  md: 32,
  leaveY: -40,
  lg: 64,
} as const;

export const MOTION_CONFIG = {
  magneticStrength: 0.25,
  magneticRadiusPx: 80,
  parallaxScale: 1.16,
  parallaxPercent: 8,
  revealScaleFrom: 1.25,
  heroScaleFrom: 1.3,
  hoverScale: 1.05,
  siblingDimOpacity: 0.6,
  wordScrubDimOpacity: 0.15,
  wordScrubLag: 0.5,
  pinScrubLag: 1,
  headerSolidScrollPx: 80,
  headerHideScrollPx: 120,
  desktopQuery: "(min-width: 1024px)",
  reducedMotionQuery: "(prefers-reduced-motion: reduce)",
  finePointerQuery: "(pointer: fine)",
} as const;

export const TRIGGER_START = {
  text: "top 85%",
  imagery: "top 80%",
  hairline: "top 90%",
  wordScrubStart: "top 75%",
  wordScrubEnd: "bottom 40%",
  pin: "top top",
} as const;

export type DistanceToken = keyof typeof DIST;

export function getMotionDistance(token: DistanceToken, isDesktop: boolean): number {
  const base = DIST[token];
  return isDesktop ? base : base / 2;
}

export function registerEases(): void {
  // CustomEase.create accepts 4-value CSS cubic-bezier strings directly (verified in gsap@3.15.1).
  CustomEase.create(EASE.out, "0.16, 1, 0.3, 1");
  CustomEase.create(EASE.inOut, "0.76, 0, 0.24, 1");
}
