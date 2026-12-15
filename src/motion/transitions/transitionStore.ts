export type TransitionVariant = "default" | "division" | "contact" | "frame" | "menu";

export interface SharedFrameRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface SharedFramePayload {
  id: string;
  src: string;
  alt: string;
  rect: SharedFrameRect;
}

let activeVariant: TransitionVariant = "default";
let sharedFramePayload: SharedFramePayload | null = null;
let menuCloseHandler: (() => void) | null = null;
let popstateFlag = false;

const ROUTE_TITLES: Record<string, string> = {
  "/": "VVA Interiors & Architects",
  "/about": "About VVA",
  "/interior-design": "Interior Design",
  "/architecture": "Architecture",
  "/construction": "Construction",
  "/projects": "Our Projects",
  "/process": "Our Process",
  "/sustainability": "Sustainability",
  "/insights": "Insights",
  "/contact": "Let's Create Something Exceptional.",
  "/privacy-policy": "Privacy Policy",
  "/terms": "Terms & Conditions",
};

export function setTransitionVariant(variant: TransitionVariant): void {
  activeVariant = variant;
  if (typeof document !== "undefined") {
    document.documentElement.dataset.variant = variant;
  }
}

export function getTransitionVariant(): TransitionVariant {
  return activeVariant;
}

export function clearTransitionVariant(): void {
  activeVariant = "default";
  if (typeof document !== "undefined") {
    delete document.documentElement.dataset.variant;
  }
}

export function setSharedFrame(payload: SharedFramePayload | null): void {
  sharedFramePayload = payload;
}

export function getSharedFrame(): SharedFramePayload | null {
  return sharedFramePayload;
}

export function registerMenuReset(handler: (() => void) | null): void {
  menuCloseHandler = handler;
}

export function runMenuResetIfRegistered(): void {
  menuCloseHandler?.();
}

export function markPopstate(): void {
  popstateFlag = true;
}

export function consumePopstate(): boolean {
  const wasPopstate = popstateFlag;
  popstateFlag = false;
  return wasPopstate;
}

export function isContactRoute(to?: string): boolean {
  if (!to) return false;
  const cleanPath = to.split("?")[0]?.split("#")[0] ?? "";
  return cleanPath === "/contact" || cleanPath.startsWith("/contact/");
}

export function isDivisionRoute(to?: string): boolean {
  if (!to) return false;
  const cleanPath = to.split("?")[0]?.split("#")[0] ?? "";
  return (
    cleanPath.startsWith("/interior-design") ||
    cleanPath.startsWith("/architecture") ||
    cleanPath.startsWith("/construction")
  );
}

export function eyebrowForRoute(to?: string): string {
  if (!to) return "VVA Interiors & Architects";
  const cleanPath = to.split("?")[0]?.split("#")[0] ?? "";
  if (cleanPath.startsWith("/interior-design")) return "Division 01 · Interior Design";
  if (cleanPath.startsWith("/architecture")) return "Division 02 · Architecture";
  if (cleanPath.startsWith("/construction")) return "Division 03 · Construction";
  if (cleanPath.startsWith("/contact")) return "Private Consultation";
  if (cleanPath.startsWith("/projects")) return "Selected Portfolio";
  if (cleanPath.startsWith("/process")) return "Studio Methodology";
  return "VVA Interiors & Architects";
}

export function titleForRoute(to?: string): string {
  if (!to) return "VVA Interiors & Architects";
  const cleanPath = to.split("?")[0]?.split("#")[0] ?? "/";
  const exact = ROUTE_TITLES[cleanPath];
  if (exact) return exact;

  const segments = cleanPath.split("/").filter(Boolean);
  const last = segments[segments.length - 1];
  if (!last) return "VVA Interiors & Architects";

  return last
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
