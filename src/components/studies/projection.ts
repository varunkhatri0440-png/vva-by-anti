export type Point3 = [number, number, number];

export const STUDY_INK = {
  forest: "var(--color-forest)",
  brass: "var(--color-gold)",
  paper: "var(--paper)",
  shade: "var(--shade)",
  sand: "var(--color-beige)",
  deep: "var(--deep)",
  white: "var(--color-white)",
} as const;

/** Two-point architectural perspective projection calibrated for 860x620 viewBoxes. */
export function perspectiveProject([x, y, z]: Point3): string {
  const a = x / 1440;
  const b = z / 880;
  const k = 1 + a + b;
  const px = Math.round(((430 - 1180 * a + 1580 * b) / k) * 10) / 10;
  const py = Math.round((340 + (y - 340) / k) * 10) / 10;
  return `${px},${py}`;
}

/** True architectural axonometric/isometric projection centered in 860x620 viewBox. */
export function isoProject([x, y, z]: Point3, originX = 430, originY = 390): string {
  const cos = 0.866;
  const sin = 0.48;
  const px = Math.round((originX + (x - z) * cos) * 10) / 10;
  const py = Math.round((originY + (x + z) * sin - y) * 10) / 10;
  return `${px},${py}`;
}

export function polyPath(
  pts: readonly Point3[],
  proj: (pt: Point3) => string = perspectiveProject,
  close = false,
): string {
  return `M${pts.map((pt) => proj(pt)).join("L")}${close ? "Z" : ""}`;
}

export function repeatSvg(count: number, fn: (index: number) => string): string {
  return Array.from({ length: count }, (_, i) => fn(i)).join("");
}

/** Draws an isometric structural volume (top slab + front/side elevations) cleanly. */
export function isoVolume(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  fills: { top: string; left: string; right: string },
  stroke?: string,
  originX = 430,
  originY = 390,
): {
  topD: string;
  leftD: string;
  rightD: string;
  outlineD: string;
  strokeColor?: string;
} {
  const proj = (pt: Point3) => isoProject(pt, originX, originY);
  const topPts: Point3[] = [
    [x, y + h, z],
    [x + w, y + h, z],
    [x + w, y + h, z + d],
    [x, y + h, z + d],
  ];
  const leftPts: Point3[] = [
    [x, y, z + d],
    [x + w, y, z + d],
    [x + w, y + h, z + d],
    [x, y + h, z + d],
  ];
  const rightPts: Point3[] = [
    [x + w, y, z],
    [x + w, y, z + d],
    [x + w, y + h, z + d],
    [x + w, y + h, z],
  ];
  const outlinePts: Point3[] = [
    [x, y, z + d],
    [x + w, y, z + d],
    [x + w, y, z],
    [x + w, y + h, z],
    [x, y + h, z],
    [x, y + h, z + d],
  ];
  return {
    topD: `${polyPath(topPts, proj, true)}`,
    leftD: `${polyPath(leftPts, proj, true)}`,
    rightD: `${polyPath(rightPts, proj, true)}`,
    outlineD: `${polyPath(outlinePts, proj, true)}`,
    strokeColor: stroke ?? fills.top,
  };
}
