import { CustomEase } from "gsap/CustomEase";

export const EASE = {
  /** Reveals and settles: cubic-bezier(0.16, 1, 0.3, 1) */
  out: "vvaOut",
  /** Curtains, menus, pins: cubic-bezier(0.76, 0, 0.24, 1) */
  inOut: "vvaInOut",
  /** Small UI feedback */
  soft: "power3.out",
  hover: "power2.out",
  /** Scrubbed timelines remain linear */
  scrub: "none",
} as const;

export const DUR = {
  micro: 0.25,
  ui: 0.5,
  route: 0.9,
  reveal: 1.1,
  hero: 1.4,
} as const;

export const STAGGER = {
  words: 0.06,
  lines: 0.1,
  items: 0.12,
} as const;

/** Base motion distances in pixels; halve on mobile viewports */
export const DIST = {
  sm: 16,
  md: 32,
  lg: 64,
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
