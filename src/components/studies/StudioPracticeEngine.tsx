import { polyPath, repeatSvg, STUDY_INK, type Point3 } from "./projection";

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;

const CX = 590;
const CY = 312;
const HORIZON_Y = 308;
const VILLA_SCALE = 0.56;
const VILLA_REF_X = 419;
const VILLA_REF_Y = 338;

function sPt(pt: Point3): [number, number] {
  const [x, y, z] = pt;
  const a = x / 1440;
  const b = z / 880;
  const k = 1 + a + b;
  const rx = (451 - 1250 * a + 1670 * b) / k;
  const ry = HORIZON_Y + (y - HORIZON_Y) / k;
  return [CX + (rx - VILLA_REF_X) * VILLA_SCALE, CY + (ry - VILLA_REF_Y) * VILLA_SCALE];
}

function sIso(pt: Point3): string {
  const [px, py] = sPt(pt);
  return `${px.toFixed(1)} ${py.toFixed(1)}`;
}

function sPoly(pts: readonly Point3[], close = true): string {
  return polyPath(pts, sIso, close);
}

function sEdge(a: Point3, b: Point3): string {
  return `M${sIso(a)}L${sIso(b)}`;
}

function sBox(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const leftFace = sPoly([
    [x1, y0, z0],
    [x0, y0, z0],
    [x0, y1, z0],
    [x1, y1, z0],
  ]);
  const rightFace = sPoly([
    [x0, y0, z0],
    [x0, y0, z1],
    [x0, y1, z1],
    [x0, y1, z0],
  ]);
  const topFace = sPoly([
    [x0, y0, z0],
    [x1, y0, z0],
    [x1, y0, z1],
    [x0, y0, z1],
  ]);
  const soffitFace = sPoly([
    [x0, y1, z0],
    [x1, y1, z0],
    [x1, y1, z1],
    [x0, y1, z1],
  ]);

  return { leftFace, rightFace, topFace, soffitFace };
}

/** Translucent cutaway glazing showing interior salon furnishings cleanly inside. */
function CutawayGlazing({
  plane,
  axisPos,
  a0,
  a1,
  y0,
  y1,
  bays,
  fillOpacity = ".24",
}: {
  plane: "left" | "right";
  axisPos: number;
  a0: number;
  a1: number;
  y0: number;
  y1: number;
  bays: number;
  fillOpacity?: string;
}) {
  const pt = (a: number, y: number): Point3 =>
    plane === "left" ? [a, y, axisPos] : [axisPos, y, a];

  const glassD = sPoly([pt(a0, y0), pt(a1, y0), pt(a1, y1), pt(a0, y1)]);
  const span = a1 - a0;
  const sheenA = sPoly([
    pt(a0 + span * 0.12, y0),
    pt(a0 + span * 0.27, y0),
    pt(a0 + span * 0.52, y1),
    pt(a0 + span * 0.37, y1),
  ]);
  const sheenB = sPoly([
    pt(a0 + span * 0.61, y0),
    pt(a0 + span * 0.7, y0),
    pt(a0 + span * 0.9, y1),
    pt(a0 + span * 0.81, y1),
  ]);
  const mullionsD =
    repeatSvg(bays - 1, (i) => {
      const a = a0 + ((i + 1) * span) / bays;
      return sEdge(pt(a, y0), pt(a, y1));
    }) + sEdge(pt(a0, y0 + (y1 - y0) * 0.26), pt(a1, y0 + (y1 - y0) * 0.26));

  return (
    <g>
      <path
        d={glassD}
        fill={deep}
        fillOpacity={fillOpacity}
        stroke={forest}
        strokeWidth=".85"
      />
      <path d={sheenA + sheenB} fill="#FFFFFF" fillOpacity=".18" stroke="none" />
      <path d={mullionsD} stroke={brass} strokeWidth=".75" strokeOpacity=".82" />
    </g>
  );
}

/** Vertical architectural brise-soleil timber/bronze fin screen. */
function LouverScreen({
  plane,
  axisPos,
  a0,
  a1,
  y0,
  y1,
  count,
}: {
  plane: "left" | "right";
  axisPos: number;
  a0: number;
  a1: number;
  y0: number;
  y1: number;
  count: number;
}) {
  const pt = (a: number, y: number): Point3 =>
    plane === "left" ? [a, y, axisPos] : [axisPos, y, a];

  const backD = sPoly([pt(a0, y0), pt(a1, y0), pt(a1, y1), pt(a0, y1)]);
  const finsD = repeatSvg(count, (i) => {
    const a = a0 + ((i + 0.5) * (a1 - a0)) / count;
    return sEdge(pt(a, y0), pt(a, y1));
  });

  return (
    <g>
      <path d={backD} fill={forest} fillOpacity=".2" stroke={forest} strokeWidth=".8" />
      <path d={finsD} stroke={forest} strokeWidth="1.2" />
      <path d={finsD} stroke={brass} strokeWidth=".6" strokeOpacity=".72" />
    </g>
  );
}

/** Frameless glass terrace balustrade with minimal bronze cap rail & stanchions. */
function GlassBalustrade({
  ptsBottom,
  height,
  posts,
}: {
  ptsBottom: readonly Point3[];
  height: number;
  posts: number;
}) {
  const topPts: Point3[] = ptsBottom.map(([x, y, z]) => [x, y - height, z]);
  const [b0, b1] = [ptsBottom[0]!, ptsBottom[ptsBottom.length - 1]!];
  const [t0, t1] = [topPts[0]!, topPts[topPts.length - 1]!];

  const panelD = sPoly([t0, t1, b1, b0]);
  const railD = sPoly(topPts, false);
  const stanchionsD = repeatSvg(posts, (i) => {
    const frac = i / (posts - 1);
    const bx = b0[0] + (b1[0] - b0[0]) * frac;
    const by = b0[1] + (b1[1] - b0[1]) * frac;
    const bz = b0[2] + (b1[2] - b0[2]) * frac;
    return sEdge([bx, by, bz], [bx, by - height, bz]);
  });

  return (
    <g>
      <path d={panelD} fill={forest} fillOpacity=".15" stroke="none" />
      <path d={stanchionsD} stroke={forest} strokeWidth=".65" strokeOpacity=".62" />
      <path d={railD} stroke={brass} strokeWidth="1.1" />
    </g>
  );
}

/** Minimal geometric specimen olive tree anchored on garden terraces. */
function OliveTree({
  x,
  y,
  z,
  scale = 1,
}: {
  x: number;
  y: number;
  z: number;
  scale?: number;
}) {
  const trunk = sEdge([x, y, z], [x, y - 34 * scale, z]);
  const crownMain = sPoly([
    [x + 14 * scale, y - 28 * scale, z - 8 * scale],
    [x, y - 56 * scale, z - 6 * scale],
    [x - 16 * scale, y - 30 * scale, z + 10 * scale],
    [x, y - 22 * scale, z + 14 * scale],
  ]);
  const crownAccent = sPoly([
    [x + 8 * scale, y - 42 * scale, z + 12 * scale],
    [x - 6 * scale, y - 62 * scale, z + 4 * scale],
    [x - 14 * scale, y - 38 * scale, z - 8 * scale],
  ]);

  return (
    <g>
      <path d={trunk} stroke={forest} strokeWidth="1.15" />
      <path
        d={crownMain}
        fill={shade}
        fillOpacity=".88"
        stroke={forest}
        strokeWidth=".75"
      />
      <path
        d={crownAccent}
        fill={sand}
        fillOpacity=".68"
        stroke={forest}
        strokeWidth=".65"
      />
    </g>
  );
}

/**
 * Tri-Discipline Integrated Studio Practice Model (`viewBox="0 0 1120 680"`):
 * Explodes four non-colliding architectural strata on arrival along vertical and
 * salon cutaway axes, then draws precision CAD datum guides before docking each
 * discipline in sequential slow motion into VVA's unified luxury residence:
 * - [data-disc-construction]: Honed concrete raft, pile footings, MEP loop & columns (bottom -> up)
 * - [data-disc-interiors]: Arched salon wall, walnut louvers, bouclé seating & stairs (left -> inside)
 * - [data-disc-architecture]: Cutaway translucent glazing, louvers, upper cantilever & rail (center)
 * - [data-disc-canopy]: Floating knife-edge overhanging roof & rooftop clerestory crown (top -> down)
 */
export function StudioPracticeEngine({ className = "" }: { className?: string }) {
  // Primary Structural Masses in Unified Horizon Perspective
  const foundationSlab = sBox(52, 468, 452, 472, 42, 338);
  const rearWall = sBox(132, 408, 356, 444, 232, 244);
  const leftPier = sBox(406, 434, 356, 444, 76, 244);
  const upperDeckSlab = sBox(90, 428, 344, 356, 54, 248);
  const upperSuite = sBox(134, 404, 274, 344, 88, 248);
  const roofCanopy = sBox(68, 444, 256, 274, 42, 296);
  const penthouseLantern = sBox(164, 318, 214, 256, 108, 210);
  const penthouseCap = sBox(148, 334, 204, 214, 98, 222);

  // Overhang Soffit Eaves visible from HORIZON_Y = 308
  const deckSoffitFront = sPoly([
    [90, 356, 54],
    [406, 356, 54],
    [406, 356, 92],
    [90, 356, 92],
  ]);
  const roofSoffitLeft = sPoly([
    [68, 274, 42],
    [444, 274, 42],
    [444, 274, 88],
    [68, 274, 88],
  ]);
  const roofSoffitRight = sPoly([
    [68, 274, 88],
    [134, 274, 88],
    [134, 274, 296],
    [68, 274, 296],
  ]);

  // Interiors Living Salon Diorama Elements (Strictly inside salon enclosure x: 112..392, z: 102..228)
  const archPortalWall = sBox(238, 384, 366, 444, 204, 218);
  const walnutDivider = sBox(192, 200, 360, 444, 134, 206);
  const salonSofa = sBox(118, 186, 420, 444, 118, 152);
  const salonOttoman = sBox(122, 158, 424, 444, 162, 192);
  const marbleDrum = sBox(148, 178, 428, 444, 146, 174);
  const chandelierPt = sPt([208, 386, 152]);

  // Reference plumb/track coordinates for CAD convergence guides
  const salonCenterConverged = sPt([240, 412, 160]);
  const plinthAnchorTop = sPt([260, 452, 42]);
  const canopyCenter = sPt([240, 265, 160]);

  return (
    <svg
      className={`residence studio-practice-engine ${className}`}
      viewBox="0 0 1120 680"
      fill="none"
      stroke={forest}
      strokeWidth=".95"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* =====================================================================
          1. ARCHITECTURAL COMPASS DIAL & RADIAL SCALE
      ===================================================================== */}
      <g stroke={brass}>
        <circle
          cx={CX}
          cy={CY}
          r="204"
          fill={brass}
          fillOpacity=".055"
          strokeWidth=".8"
        />
        <g transform={`translate(${CX}, ${CY})`}>
          <g data-disc-compass="true" style={{ transformOrigin: "0px 0px" }}>
            <circle
              cx="0"
              cy="0"
              r="242"
              strokeWidth=".65"
              strokeDasharray="4 6"
              opacity=".65"
            />
            <path d="M-262 0H262M0 -256V256" opacity=".4" strokeWidth=".65" />
            <path d="M-10 242h20M-10 -242h20M-242 -10v20M242 -10v20" strokeWidth="1.1" />
            <path
              strokeWidth=".65"
              opacity=".55"
              d={repeatSvg(36, (i) => {
                const rad = (i * Math.PI * 2) / 36;
                const rIn = i % 3 === 0 ? 194 : 199;
                return `M${(Math.cos(rad) * rIn).toFixed(1)} ${(Math.sin(rad) * rIn).toFixed(1)}L${(Math.cos(rad) * 206).toFixed(1)} ${(Math.sin(rad) * 206).toFixed(1)}`;
              })}
            />
          </g>
        </g>

        {/* Bottom Architectural Measure Scale */}
        <path strokeWidth=".85" d="M160 606H960M176 596v20M590 596v20M944 596v20" />
        <path
          strokeWidth=".6"
          d={repeatSvg(76, (i) => `M${176 + i * 10} 606v${i % 5 === 0 ? 5 : 2.5}`)}
        />
      </g>

      {/* =====================================================================
          2. PLUMB ALIGNMENT & TRI-AXIS CONVERGENCE GUIDES (DRAWN VIA DRAWSVG)
      ===================================================================== */}
      <g data-disc-guides="true" stroke={brass} strokeWidth=".85" strokeDasharray="4 4">
        {/* Horizontal salon docking track from left wing (x - 185) into center atrium */}
        <path
          data-disc-draw="true"
          d={`M${(salonCenterConverged[0] - 185).toFixed(1)} ${(salonCenterConverged[1] + 8).toFixed(1)}L${salonCenterConverged[0].toFixed(1)} ${salonCenterConverged[1].toFixed(1)}`}
        />
        {/* Vertical structural plinth-to-canopy plumb rails */}
        <path
          data-disc-draw="true"
          d={`M${plinthAnchorTop[0].toFixed(1)} ${(plinthAnchorTop[1] + 112).toFixed(1)}V${(plinthAnchorTop[1] - 48).toFixed(1)}M${canopyCenter[0].toFixed(1)} ${(canopyCenter[1] - 102).toFixed(1)}V${canopyCenter[1].toFixed(1)}`}
        />
        {/* Perimeter structural corner drop guides linking exploded strata */}
        <path
          data-disc-draw="true"
          d={
            sEdge([86, 560, 92], [86, 260, 92]) +
            sEdge([406, 560, 92], [406, 260, 92]) +
            sEdge([86, 560, 242], [86, 260, 242])
          }
        />
      </g>

      {/* =====================================================================
          3. DISCIPLINE 03: CONSTRUCTION — PODIUM, FOOTINGS, COLUMNS & WATER COURT
      ===================================================================== */}
      <g data-disc-construction="true">
        {/* Deep Corner Concrete Pile Caps */}
        {(
          [
            [62, 54],
            [436, 54],
            [62, 312],
          ] as const
        ).map(([px, pz], idx) => {
          const cap = sBox(px, px + 24, 472, 486, pz, pz + 24);
          return (
            <g key={idx}>
              <path d={cap.leftFace} fill={shade} stroke={forest} strokeWidth=".7" />
              <path d={cap.rightFace} fill={deep} stroke={forest} strokeWidth=".7" />
            </g>
          );
        })}

        {/* Honed Travertine Engineered Foundation Plinth Slab */}
        <path d={foundationSlab.topFace} fill={paper} stroke={forest} strokeWidth=".8" />
        <path d={foundationSlab.leftFace} fill={shade} stroke={forest} strokeWidth=".8" />
        <path
          d={foundationSlab.rightFace}
          fill={forest}
          stroke={forest}
          strokeWidth=".8"
        />

        {/* Hydro-Tested Concealed Brass MEP Spine & Slab Reinforcement Joints */}
        <path
          stroke={brass}
          strokeWidth=".6"
          strokeOpacity=".5"
          d={repeatSvg(5, (i) =>
            sEdge([105 + i * 74, 452, 48], [105 + i * 74, 452, 224]),
          )}
        />
        <path
          stroke={brass}
          strokeWidth="1.65"
          d={sPoly(
            [
              [124, 451, 96],
              [378, 451, 96],
              [378, 451, 206],
              [220, 451, 206],
            ],
            false,
          )}
        />

        {/* Infinity Reflecting Pool Basin + Stepping Stones */}
        <path
          d={sPoly([
            [70, 451, 224],
            [232, 451, 224],
            [232, 451, 324],
            [70, 451, 324],
          ])}
          fill={deep}
          fillOpacity=".24"
          stroke={brass}
          strokeWidth=".95"
        />
        {([104, 150, 196] as const).map((sx) => (
          <path
            key={sx}
            d={sPoly([
              [sx, 450, 260],
              [sx + 22, 450, 260],
              [sx + 22, 450, 286],
              [sx, 450, 286],
            ])}
            fill={paper}
            stroke={forest}
            strokeWidth=".65"
          />
        ))}

        {/* Floating Approach Courtyard Steps */}
        {([0, 1, 2] as const).map((step) => {
          const zStart = 28 + step * 7;
          const yTop = 463 - step * 5;
          const stepBox = sBox(222, 298, yTop, yTop + 5, zStart, zStart + 8);
          return (
            <g key={step}>
              <path d={stepBox.topFace} fill={paper} stroke={forest} strokeWidth=".65" />
              <path d={stepBox.leftFace} fill={shade} stroke={forest} strokeWidth=".65" />
              <path d={stepBox.rightFace} fill={sand} stroke={forest} strokeWidth=".65" />
            </g>
          );
        })}

        {/* Primary Steel & RCC Column Grid rising to First-Floor Cantilever Beam */}
        {(
          [
            [92, 96],
            [238, 96],
            [394, 96],
            [92, 186],
            [92, 238],
          ] as const
        ).map(([cx, cz], idx) => (
          <path
            key={idx}
            stroke={forest}
            strokeWidth="2.1"
            d={sEdge([cx, 452, cz], [cx, 358, cz])}
          />
        ))}

        {/* Sculpted Garden Olive Trees anchored on Terrace */}
        <OliveTree x={426} y={451} z={74} scale={0.95} />
        <OliveTree x={84} y={451} z={296} scale={0.8} />
      </g>

      {/* =====================================================================
          4. REAR ARCHITECTURAL SPINE (BEHIND INTERIOR LIVING SALON)
      ===================================================================== */}
      <g data-disc-architecture-back="true">
        <path d={leftPier.leftFace} fill={paper} stroke={forest} strokeWidth=".8" />
        <path d={leftPier.rightFace} fill={shade} stroke={forest} strokeWidth=".8" />
        <path d={rearWall.leftFace} fill={sand} stroke={forest} strokeWidth=".8" />
        <path d={rearWall.rightFace} fill={shade} stroke={forest} strokeWidth=".8" />
      </g>

      {/* =====================================================================
          5. DISCIPLINE 01: INTERIOR DESIGN — BESPOKE LIVING SALON DIORAMA
          Slides smoothly from exploded left wing (x - 185) INSIDE glass bay
      ===================================================================== */}
      <g data-disc-interiors="true">
        {/* Woven Warm Carpet Datum anchoring furniture pod */}
        <path
          d={sPoly([
            [114, 444, 108],
            [374, 444, 108],
            [374, 444, 224],
            [114, 444, 224],
          ])}
          fill={sand}
          fillOpacity=".85"
          stroke={brass}
          strokeWidth=".75"
        />

        {/* Arched Limestone Feature Wall & Deep Bronze Portal Niche */}
        <path d={archPortalWall.topFace} fill={sand} stroke={forest} strokeWidth=".75" />
        <path
          d={archPortalWall.leftFace}
          fill={paper}
          stroke={forest}
          strokeWidth=".75"
        />
        <path
          d={archPortalWall.rightFace}
          fill={shade}
          stroke={forest}
          strokeWidth=".75"
        />
        <path
          d={sPoly([
            [292, 444, 203.5],
            [334, 444, 203.5],
            [334, 384, 203.5],
            [292, 384, 203.5],
          ])}
          fill={forest}
          stroke={brass}
          strokeWidth=".9"
        />

        {/* Fluted Vertical Walnut Partition Screen */}
        <path d={walnutDivider.topFace} fill={brass} stroke={forest} strokeWidth=".7" />
        <path d={walnutDivider.leftFace} fill={forest} stroke={forest} strokeWidth=".7" />
        <path d={walnutDivider.rightFace} fill={deep} stroke={forest} strokeWidth=".7" />
        <path
          stroke={brass}
          strokeWidth=".65"
          strokeOpacity=".75"
          d={repeatSvg(6, (i) =>
            sEdge([192, 366, 142 + i * 11], [192, 442, 142 + i * 11]),
          )}
        />

        {/* Floating Walnut Open-Tread Staircase rising cleanly along salon bay */}
        <path
          d={repeatSvg(5, (i) => {
            const yStep = 434 - i * 14;
            const zStep = 122 + i * 15;
            return sPoly([
              [342, yStep, zStep],
              [374, yStep, zStep],
              [374, yStep + 4, zStep + 10],
              [342, yStep + 4, zStep + 10],
            ]);
          })}
          fill={brass}
          fillOpacity=".35"
          stroke={forest}
          strokeWidth=".75"
        />

        {/* Bouclé Modular Salon Sofa & Honed Travertine Drum Coffee Table */}
        <path d={salonOttoman.topFace} fill={paper} stroke={forest} strokeWidth=".7" />
        <path d={salonOttoman.leftFace} fill={sand} stroke={forest} strokeWidth=".7" />
        <path d={salonOttoman.rightFace} fill={shade} stroke={forest} strokeWidth=".7" />
        <path d={salonSofa.topFace} fill="#FFFFFF" stroke={forest} strokeWidth=".7" />
        <path d={salonSofa.leftFace} fill={paper} stroke={forest} strokeWidth=".7" />
        <path d={salonSofa.rightFace} fill={sand} stroke={forest} strokeWidth=".7" />
        <path d={marbleDrum.topFace} fill={paper} stroke={forest} strokeWidth=".7" />
        <path d={marbleDrum.leftFace} fill={shade} stroke={forest} strokeWidth=".7" />
        <path d={marbleDrum.rightFace} fill={forest} stroke={forest} strokeWidth=".7" />

        {/* Brass Ring Chandelier poised delicately overhead */}
        <line
          x1={chandelierPt[0]}
          y1={chandelierPt[1] - 24}
          x2={chandelierPt[0]}
          y2={chandelierPt[1]}
          stroke={brass}
          strokeWidth="1.15"
        />
        <ellipse
          cx={chandelierPt[0]}
          cy={chandelierPt[1]}
          rx="18"
          ry="5.5"
          fill={brass}
          fillOpacity=".26"
          stroke={brass}
          strokeWidth="1.15"
        />
      </g>

      {/* =====================================================================
          6. DISCIPLINE 02: ARCHITECTURE — CUTAWAY GLASS ENVELOPE & CANTILEVER
          Painted IN FRONT of interior salon so furniture reveals visibly inside!
      ===================================================================== */}
      <g data-disc-architecture="true">
        {/* Ground Cutaway Translucent Curtain Glazing + Bronze Pivot Door */}
        <CutawayGlazing
          plane="left"
          axisPos={91}
          a0={96}
          a1={236}
          y0={360}
          y1={444}
          bays={3}
        />
        <CutawayGlazing
          plane="left"
          axisPos={91}
          a0={286}
          a1={402}
          y0={360}
          y1={444}
          bays={2}
        />
        <path
          d={sPoly([
            [244, 370, 91],
            [278, 370, 91],
            [278, 444, 91],
            [244, 444, 91],
          ])}
          fill={forest}
          stroke={brass}
          strokeWidth=".9"
        />
        <path
          d={sEdge([251, 392, 90.5], [251, 424, 90.5])}
          stroke={brass}
          strokeWidth="1.2"
        />
        <CutawayGlazing
          plane="right"
          axisPos={86}
          a0={96}
          a1={188}
          y0={360}
          y1={444}
          bays={2}
        />
        <LouverScreen
          plane="right"
          axisPos={86}
          a0={192}
          a1={238}
          y0={358}
          y1={444}
          count={6}
        />

        {/* Cantilevered First-Floor Balcony Slab & Overhang Soffit */}
        <path d={deckSoffitFront} fill={sand} stroke={forest} strokeWidth=".75" />
        <path
          d={sEdge([110, 355.5, 72], [386, 355.5, 72])}
          stroke={brass}
          strokeWidth=".9"
          strokeOpacity=".8"
        />
        <path
          d={sPoly([
            [90, 344, 54],
            [404, 344, 54],
            [404, 344, 88],
            [90, 344, 88],
          ])}
          fill={paper}
          stroke={forest}
          strokeWidth=".75"
        />
        <path d={upperDeckSlab.leftFace} fill={paper} stroke={forest} strokeWidth=".8" />
        <path
          d={upperDeckSlab.rightFace}
          fill={forest}
          stroke={forest}
          strokeWidth=".8"
        />

        {/* Upper Master Suite Volume + Timber Privacy Louvers */}
        <path d={upperSuite.leftFace} fill={sand} stroke={forest} strokeWidth=".8" />
        <path d={upperSuite.rightFace} fill={shade} stroke={forest} strokeWidth=".8" />
        <CutawayGlazing
          plane="left"
          axisPos={87.5}
          a0={142}
          a1={296}
          y0={279}
          y1={344}
          bays={3}
          fillOpacity=".75"
        />
        <LouverScreen
          plane="left"
          axisPos={87}
          a0={306}
          a1={398}
          y0={276}
          y1={344}
          count={8}
        />
        <CutawayGlazing
          plane="right"
          axisPos={133.5}
          a0={94}
          a1={194}
          y0={279}
          y1={344}
          bays={2}
          fillOpacity=".75"
        />

        {/* Panoramic Frameless Glass Balcony Balustrade */}
        <GlassBalustrade
          ptsBottom={[
            [90, 344, 54],
            [398, 344, 54],
          ]}
          height={23}
          posts={5}
        />
        <GlassBalustrade
          ptsBottom={[
            [90, 344, 54],
            [90, 344, 210],
          ]}
          height={23}
          posts={4}
        />
      </g>

      {/* =====================================================================
          7. FLOATING KNIFE-EDGE ROOF CANOPY & CLERESTORY PENTHOUSE (TOP -> DOWN)
      ===================================================================== */}
      <g data-disc-canopy="true">
        <path d={roofSoffitLeft} fill={sand} stroke={forest} strokeWidth=".75" />
        <path d={roofSoffitRight} fill={sand} stroke={forest} strokeWidth=".75" />
        <path
          stroke={brass}
          strokeOpacity=".55"
          strokeWidth=".6"
          d={repeatSvg(6, (i) => sEdge([96 + i * 56, 274, 46], [96 + i * 56, 274, 86]))}
        />
        <path d={roofCanopy.leftFace} fill={paper} stroke={forest} strokeWidth=".85" />
        <path d={roofCanopy.rightFace} fill={forest} stroke={forest} strokeWidth=".85" />
        <path
          d={sEdge([68, 274, 42], [444, 274, 42]) + sEdge([68, 274, 42], [68, 274, 296])}
          stroke={brass}
          strokeWidth="1"
        />

        {/* Rooftop Penthouse Clerestory Skylight Pavilion */}
        <path
          d={penthouseLantern.leftFace}
          fill={paper}
          stroke={forest}
          strokeWidth=".8"
        />
        <path
          d={penthouseLantern.rightFace}
          fill={shade}
          stroke={forest}
          strokeWidth=".8"
        />
        <CutawayGlazing
          plane="left"
          axisPos={107.5}
          a0={172}
          a1={310}
          y0={218}
          y1={251}
          bays={3}
          fillOpacity=".75"
        />
        <CutawayGlazing
          plane="right"
          axisPos={163.5}
          a0={114}
          a1={202}
          y0={218}
          y1={251}
          bays={2}
          fillOpacity=".75"
        />
        <path d={penthouseCap.soffitFace} fill={sand} stroke={forest} strokeWidth=".75" />
        <path d={penthouseCap.leftFace} fill={paper} stroke={forest} strokeWidth=".8" />
        <path d={penthouseCap.rightFace} fill={forest} stroke={forest} strokeWidth=".8" />
      </g>

      {/* =====================================================================
          8. UNIFIED STUDIO TWILIGHT GLOW & ARCHITECTURAL ANNOTATION TAGS
      ===================================================================== */}
      <g data-disc-sunlight="true">
        <path
          fill={brass}
          fillOpacity=".26"
          stroke="none"
          d={
            sPoly([
              [102, 366, 90.8],
              [232, 366, 90.8],
              [232, 442, 90.8],
              [102, 442, 90.8],
            ]) +
            sPoly([
              [290, 366, 90.8],
              [396, 366, 90.8],
              [396, 442, 90.8],
              [290, 442, 90.8],
            ]) +
            sPoly([
              [146, 284, 87.2],
              [292, 284, 87.2],
              [292, 342, 87.2],
              [146, 342, 87.2],
            ]) +
            sPoly([
              [174, 221, 107.2],
              [308, 221, 107.2],
              [308, 249, 107.2],
              [174, 249, 107.2],
            ])
          }
        />
        <path
          fill={brass}
          fillOpacity=".15"
          stroke="none"
          d={sPoly([
            [174, 220, 108],
            [290, 220, 108],
            [224, 451, 316],
            [82, 451, 316],
          ])}
        />
        <path
          stroke={brass}
          strokeOpacity=".8"
          strokeWidth=".85"
          d={
            sEdge([96, 451, 252], [188, 451, 252]) +
            sEdge([118, 451, 294], [214, 451, 294])
          }
        />
      </g>

      <g
        data-disc-callouts="true"
        fill={forest}
        stroke="none"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.16em"
      >
        {/* Top Left Discipline Tag — Interiors */}
        <line x1="120" y1="224" x2="296" y2="224" stroke={brass} strokeWidth=".9" />
        <circle cx="296" cy="224" r="3" fill={brass} />
        <text x="116" y="216" textAnchor="start">
          01 • INTERIOR DESIGN
        </text>
        <text x="116" y="240" fontSize="8.5" fontWeight="400" opacity=".78">
          MILLWORK, FINISHES &amp; LIGHT
        </text>

        {/* Top Right Discipline Tag — Architecture */}
        <line x1="816" y1="196" x2="994" y2="196" stroke={brass} strokeWidth=".9" />
        <circle cx="816" cy="196" r="3" fill={brass} />
        <text x="998" y="188" textAnchor="end">
          02 • ARCHITECTURE
        </text>
        <text
          x="998"
          y="212"
          textAnchor="end"
          fontSize="8.5"
          fontWeight="400"
          opacity=".78"
        >
          CLIMATE, CANTILEVER &amp; GLASS
        </text>

        {/* Bottom Right Discipline Tag — Construction */}
        <line x1="796" y1="494" x2="994" y2="494" stroke={brass} strokeWidth=".9" />
        <circle cx="796" cy="494" r="3" fill={brass} />
        <text x="998" y="486" textAnchor="end">
          03 • CONSTRUCTION
        </text>
        <text
          x="998"
          y="510"
          textAnchor="end"
          fontSize="8.5"
          fontWeight="400"
          opacity=".78"
        >
          RCC PODIUM, MEP &amp; STEWARDSHIP
        </text>
      </g>
    </svg>
  );
}
