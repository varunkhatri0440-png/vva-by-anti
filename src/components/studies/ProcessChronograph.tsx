import { polyPath, repeatSvg, STUDY_INK, type Point3 } from "./projection";

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;

const PROCESS_NODES = [
  { numeral: "01", label: "DISCOVERY", deg: -90 },
  { numeral: "02", label: "BRIEF", deg: -45 },
  { numeral: "03", label: "CONCEPT", deg: 0 },
  { numeral: "04", label: "DESIGN DEV", deg: 45 },
  { numeral: "05", label: "COSTING BOQ", deg: 90 },
  { numeral: "06", label: "EXECUTION", deg: 135 },
  { numeral: "07", label: "HANDOVER", deg: 180 },
  { numeral: "08", label: "AFTERCARE", deg: -135 },
] as const;

const CX = 560;
const CY = 286;
const R_ARC = 202;
const R_SPOKE = 230;
const HORIZON_Y = 308;
const VILLA_SCALE = 0.455;
const VILLA_REF_X = 419;
const VILLA_REF_Y = 338;

function vPt(pt: Point3): [number, number] {
  const [x, y, z] = pt;
  const a = x / 1440;
  const b = z / 880;
  const k = 1 + a + b;
  const rx = (451 - 1250 * a + 1670 * b) / k;
  const ry = HORIZON_Y + (y - HORIZON_Y) / k;
  return [CX + (rx - VILLA_REF_X) * VILLA_SCALE, CY + (ry - VILLA_REF_Y) * VILLA_SCALE];
}

function vIso(pt: Point3): string {
  const [px, py] = vPt(pt);
  return `${px.toFixed(1)} ${py.toFixed(1)}`;
}

function vPoly(pts: readonly Point3[], close = true): string {
  return polyPath(pts, vIso, close);
}

function vEdge(a: Point3, b: Point3): string {
  return `M${vIso(a)}L${vIso(b)}`;
}

/**
 * Computes two-point perspective elevation planes + cap for an axis-aligned
 * volume `[x0..x1] x [y0..y1] x [z0..z1]`, where `x` recedes left and `z`
 * recedes right around the `y = 364` eye-level architectural horizon.
 */
function vBox(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const leftFace = vPoly([
    [x1, y0, z0],
    [x0, y0, z0],
    [x0, y1, z0],
    [x1, y1, z0],
  ]);
  const rightFace = vPoly([
    [x0, y0, z0],
    [x0, y0, z1],
    [x0, y1, z1],
    [x0, y1, z0],
  ]);
  const topFace = vPoly([
    [x0, y0, z0],
    [x1, y0, z0],
    [x1, y0, z1],
    [x0, y0, z1],
  ]);
  const soffitFace = vPoly([
    [x0, y1, z0],
    [x1, y1, z0],
    [x1, y1, z1],
    [x0, y1, z1],
  ]);
  const outlineD =
    vPoly(
      [
        [x1, y1, z0],
        [x0, y1, z0],
        [x0, y1, z1],
      ],
      false,
    ) +
    vPoly(
      [
        [x1, y0, z0],
        [x0, y0, z0],
        [x0, y0, z1],
      ],
      false,
    ) +
    vEdge([x1, y0, z0], [x1, y1, z0]) +
    vEdge([x0, y0, z0], [x0, y1, z0]) +
    vEdge([x0, y0, z1], [x0, y1, z1]);

  return { leftFace, rightFace, topFace, soffitFace, outlineD };
}

/** Architectural reflective curtain wall with mullions and diagonal glass sheen. */
function GlazingBay({
  plane,
  axisPos,
  a0,
  a1,
  y0,
  y1,
  bays,
}: {
  plane: "left" | "right";
  axisPos: number;
  a0: number;
  a1: number;
  y0: number;
  y1: number;
  bays: number;
}) {
  const pt = (a: number, y: number): Point3 =>
    plane === "left" ? [a, y, axisPos] : [axisPos, y, a];

  const glassD = vPoly([pt(a0, y0), pt(a1, y0), pt(a1, y1), pt(a0, y1)]);
  const span = a1 - a0;
  const sheenA = vPoly([
    pt(a0 + span * 0.14, y0),
    pt(a0 + span * 0.31, y0),
    pt(a0 + span * 0.56, y1),
    pt(a0 + span * 0.39, y1),
  ]);
  const sheenB = vPoly([
    pt(a0 + span * 0.62, y0),
    pt(a0 + span * 0.72, y0),
    pt(a0 + span * 0.91, y1),
    pt(a0 + span * 0.81, y1),
  ]);
  const mullionsD =
    repeatSvg(bays - 1, (i) => {
      const a = a0 + ((i + 1) * span) / bays;
      return vEdge(pt(a, y0), pt(a, y1));
    }) + vEdge(pt(a0, y0 + (y1 - y0) * 0.28), pt(a1, y0 + (y1 - y0) * 0.28));

  return (
    <g>
      <path d={glassD} fill={deep} fillOpacity=".88" stroke={forest} strokeWidth=".8" />
      <path d={sheenA + sheenB} fill="#FFFFFF" fillOpacity=".15" stroke="none" />
      <path d={mullionsD} stroke={brass} strokeWidth=".65" strokeOpacity=".78" />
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

  const backD = vPoly([pt(a0, y0), pt(a1, y0), pt(a1, y1), pt(a0, y1)]);
  const finsD = repeatSvg(count, (i) => {
    const a = a0 + ((i + 0.5) * (a1 - a0)) / count;
    return vEdge(pt(a, y0), pt(a, y1));
  });

  return (
    <g>
      <path d={backD} fill={forest} fillOpacity=".18" stroke={forest} strokeWidth=".75" />
      <path d={finsD} stroke={forest} strokeWidth="1.15" />
      <path d={finsD} stroke={brass} strokeWidth=".55" strokeOpacity=".7" />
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

  const panelD = vPoly([t0, t1, b1, b0]);
  const railD = vPoly(topPts, false);
  const stanchionsD = repeatSvg(posts, (i) => {
    const frac = i / (posts - 1);
    const bx = b0[0] + (b1[0] - b0[0]) * frac;
    const by = b0[1] + (b1[1] - b0[1]) * frac;
    const bz = b0[2] + (b1[2] - b0[2]) * frac;
    return vEdge([bx, by, bz], [bx, by - height, bz]);
  });

  return (
    <g>
      <path d={panelD} fill={forest} fillOpacity=".14" stroke="none" />
      <path d={stanchionsD} stroke={forest} strokeWidth=".6" strokeOpacity=".6" />
      <path d={railD} stroke={brass} strokeWidth="1.05" />
    </g>
  );
}

/** Architectural sculpted specimen olive tree placed in courtyard corners. */
function CourtyardTree({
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
  const trunk = vEdge([x, y, z], [x, y - 34 * scale, z]);
  const crownMain = vPoly([
    [x + 14 * scale, y - 28 * scale, z - 8 * scale],
    [x, y - 56 * scale, z - 6 * scale],
    [x - 16 * scale, y - 30 * scale, z + 10 * scale],
    [x, y - 22 * scale, z + 14 * scale],
  ]);
  const crownAccent = vPoly([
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
        fillOpacity=".86"
        stroke={forest}
        strokeWidth=".7"
      />
      <path
        d={crownAccent}
        fill={sand}
        fillOpacity=".65"
        stroke={forest}
        strokeWidth=".65"
      />
    </g>
  );
}

/**
 * Architectural 8-Stage Process Chronograph (`viewBox="0 0 1120 680"`):
 * Sweeps clockwise from 12 o'clock (01 Discovery -> 08 Aftercare) while evolving
 * a two-point luxury cantilevered courtyard villa from 2D architectural plan ->
 * 3D CAD structural wireframe -> 4-tier solid materialization -> golden twilight handover.
 */
export function ProcessChronograph({ className = "" }: { className?: string }) {
  // Primary Two-Point Residence Structural Coordinates
  const plinth = vBox(52, 468, 452, 470, 42, 338);
  const deckPad = vBox(105, 442, 444, 452, 72, 224);
  const leftPier = vBox(406, 434, 356, 444, 76, 244);
  const groundSalon = vBox(86, 408, 356, 444, 92, 242);
  const upperDeckSlab = vBox(90, 428, 344, 356, 54, 248);
  const upperSuite = vBox(134, 404, 274, 344, 88, 248);
  const roofCanopy = vBox(68, 444, 256, 274, 42, 296);
  const penthouseLantern = vBox(164, 318, 214, 256, 108, 210);
  const penthouseCap = vBox(148, 334, 204, 214, 98, 222);

  // Clean non-overdrawing cantilever soffit eaves visible from y = 364 eye level
  const deckSoffitFront = vPoly([
    [90, 356, 54],
    [406, 356, 54],
    [406, 356, 92],
    [90, 356, 92],
  ]);
  const roofSoffitLeft = vPoly([
    [68, 274, 42],
    [444, 274, 42],
    [444, 274, 88],
    [68, 274, 88],
  ]);
  const roofSoffitRight = vPoly([
    [68, 274, 88],
    [134, 274, 88],
    [134, 274, 296],
    [68, 274, 296],
  ]);

  // 2D Floorplan & Site Contours at Datum y = 452
  const planSiteBorder = vPoly([
    [44, 452, 34],
    [474, 452, 34],
    [474, 452, 346],
    [44, 452, 346],
  ]);
  const planSalonWalls =
    vPoly([
      [86, 445, 92],
      [408, 445, 92],
      [408, 445, 242],
      [86, 445, 242],
    ]) +
    vEdge([240, 445, 92], [240, 445, 242]) +
    vEdge([328, 445, 92], [328, 445, 196]) +
    repeatSvg(6, (i) => vEdge([118 + i * 11, 445, 108], [118 + i * 11, 445, 152]));
  const planPoolFootprint = vPoly([
    [70, 451, 224],
    [232, 451, 224],
    [232, 451, 324],
    [70, 451, 324],
  ]);
  const planCantileverProjection = vPoly([
    [68, 452, 42],
    [444, 452, 42],
    [444, 452, 296],
    [68, 452, 296],
  ]);

  return (
    <svg
      className={`residence process-chronograph ${className}`}
      viewBox="0 0 1120 680"
      fill="none"
      stroke={forest}
      strokeWidth=".9"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="vva-proc-lens-clip">
          <circle cx={CX} cy={CY} r="175" />
        </clipPath>
      </defs>

      {/* =====================================================================
          1. AMBIENT DRAFTING GRID, CHRONOGRAPH DIAL RINGS & VERNIER TICKS
      ===================================================================== */}
      <g stroke={brass}>
        <circle cx={CX} cy={CY} r="176" fill={brass} fillOpacity=".055" stroke="none" />
        <path
          opacity=".52"
          strokeWidth=".75"
          strokeDasharray="8 4 2 4"
          d={`M76 ${CY}H1044M${CX} 24V584`}
        />
        <circle
          cx={CX}
          cy={CY}
          r={R_ARC}
          strokeWidth=".75"
          opacity=".4"
          strokeDasharray="4 4"
        />
        <circle cx={CX} cy={CY} r="176" strokeWidth=".75" opacity=".48" />
        <circle cx={CX} cy={CY} r={R_SPOKE} strokeWidth=".6" opacity=".32" />

        {/* Radial Precision Degree Scale Ticks */}
        <path
          strokeWidth=".75"
          opacity=".55"
          d={repeatSvg(48, (i) => {
            const rad = (i * Math.PI * 2) / 48;
            const r1 = i % 6 === 0 ? 186 : 193;
            const r2 = 200;
            const x1 = (CX + Math.cos(rad) * r1).toFixed(1);
            const y1 = (CY + Math.sin(rad) * r1).toFixed(1);
            const x2 = (CX + Math.cos(rad) * r2).toFixed(1);
            const y2 = (CY + Math.sin(rad) * r2).toFixed(1);
            return `M${x1} ${y1}L${x2} ${y2}`;
          })}
        />

        {/* Lower Engineering Scale Rail */}
        <path strokeWidth=".85" d="M160 618H960M176 608v20M560 608v20M944 608v20" />
        <path
          strokeWidth=".65"
          d={repeatSvg(76, (i) => `M${176 + i * 10} 618v${i % 5 === 0 ? 5 : 2.5}`)}
        />
      </g>

      {/* =====================================================================
          2. ACTIVE ORBITAL PROGRESS ARC & ROTATING GOLD CHRONOGRAPH NEEDLE
      ===================================================================== */}
      <path
        data-proc-arc="true"
        stroke={brass}
        strokeWidth="2.2"
        d={`M${CX} ${CY - R_ARC}A${R_ARC} ${R_ARC} 0 1 1 ${CX - 0.1} ${CY - R_ARC}`}
      />

      <g transform={`translate(${CX}, ${CY})`}>
        <g data-proc-needle="true" style={{ transformOrigin: "0px 0px" }}>
          <line
            x1="0"
            y1={`-${R_ARC - 26}`}
            x2="0"
            y2={`-${R_ARC + 24}`}
            stroke={forest}
            strokeWidth="1.5"
          />
          <circle
            cx="0"
            cy={`-${R_ARC}`}
            r="5.5"
            fill={brass}
            stroke={forest}
            strokeWidth="1.2"
          />
        </g>
      </g>

      {/* =====================================================================
          3. ALL 8 RADIAL MILESTONE STATIONS (01 DISCOVERY -> 08 AFTERCARE)
      ===================================================================== */}
      {PROCESS_NODES.map((node, i) => {
        const rad = (node.deg * Math.PI) / 180;
        const nx = Number((CX + Math.cos(rad) * R_SPOKE).toFixed(1));
        const ny = Number((CY + Math.sin(rad) * R_SPOKE).toFixed(1));
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);

        let lx = nx;
        let ly = ny;
        let tx = nx;
        let ty = ny;
        let anchor: "start" | "end" | "middle" = "middle";

        if (Math.abs(cos) < 0.15) {
          ly = sin < 0 ? ny - 14 : ny + 14;
          tx = nx;
          ty = sin < 0 ? ly - 10 : ly + 16;
          anchor = "middle";
        } else if (cos > 0) {
          lx = nx + 24;
          ly = ny;
          tx = lx + 10;
          ty = ny + 4;
          anchor = "start";
        } else {
          lx = nx - 24;
          ly = ny;
          tx = lx - 10;
          ty = ny + 4;
          anchor = "end";
        }

        return (
          <g key={node.numeral} data-proc-station={i} data-pre-hide="proc-dim">
            <line x1={nx} y1={ny} x2={lx} y2={ly} stroke={brass} strokeWidth="1" />
            <circle cx={nx} cy={ny} r="7" fill={paper} stroke={brass} strokeWidth="1.4" />
            <circle cx={nx} cy={ny} r="2.8" fill={forest} stroke="none" />
            <text
              x={tx}
              y={ty}
              textAnchor={anchor}
              fill={forest}
              stroke="none"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.16em"
            >
              {node.numeral} • {node.label}
            </text>
          </g>
        );
      })}

      {/* =====================================================================
          4. CENTER ARCHITECTURAL LENS: PLAN -> CAD WIREFRAME -> 4-TIER VILLA -> TWILIGHT
      ===================================================================== */}
      <g clipPath="url(#vva-proc-lens-clip)">
        {/* STAGE 01-02: Site Contours & 2D Architectural Masterplan */}
        <g data-proc-contours="true">
          {/* Concentric polar topographic drafting rings */}
          <g stroke={brass} strokeWidth=".55" opacity=".42">
            <circle cx={CX} cy={CY + 46} r="74" strokeDasharray="3 5" />
            <circle cx={CX} cy={CY + 46} r="126" strokeDasharray="5 5" />
          </g>
          <path
            data-proc-draw="contours"
            stroke={brass}
            strokeWidth=".85"
            opacity=".85"
            d={planSiteBorder + planPoolFootprint}
          />
          <path
            data-proc-draw="contours"
            stroke={forest}
            strokeWidth=".8"
            opacity=".72"
            d={planSalonWalls}
          />
          <path
            data-proc-draw="contours"
            stroke={brass}
            strokeWidth=".7"
            strokeDasharray="3 3"
            opacity=".58"
            d={planCantileverProjection}
          />
        </g>

        {/* STAGE 03-04: Extruded 3D CAD Structural Wireframe & Curtain Grid (`DrawSVG`) */}
        <g data-proc-wireframe="true" stroke={forest} strokeWidth=".8" opacity=".88">
          <path
            data-proc-draw="wire"
            stroke={brass}
            d={plinth.outlineD + deckPad.outlineD}
          />
          <path data-proc-draw="wire" d={leftPier.outlineD + groundSalon.outlineD} />
          <path
            data-proc-draw="wire"
            stroke={brass}
            strokeWidth=".65"
            d={
              repeatSvg(5, (i) =>
                vEdge([116 + i * 56, 356, 92], [116 + i * 56, 444, 92]),
              ) +
              repeatSvg(4, (i) => vEdge([86, 356, 118 + i * 32], [86, 444, 118 + i * 32]))
            }
          />
          <path data-proc-draw="wire" d={upperDeckSlab.outlineD + upperSuite.outlineD} />
          <path
            data-proc-draw="wire"
            stroke={brass}
            d={roofCanopy.outlineD + penthouseLantern.outlineD + penthouseCap.outlineD}
          />
        </g>

        {/* STAGE 05-06: 4-Tier Materialized Luxury Cantilevered Villa */}
        <g data-proc-solid="true">
          {/* Tier 1: Honed Travertine Plinth, Reflecting Pool, Floating Steps & Specimen Trees */}
          <g data-proc-tier="plinth" data-pre-hide="proc-stage">
            <path d={plinth.topFace} fill={paper} stroke={forest} strokeWidth=".75" />
            <path d={plinth.leftFace} fill={shade} stroke={forest} strokeWidth=".75" />
            <path d={plinth.rightFace} fill={sand} stroke={forest} strokeWidth=".75" />

            {/* Subtle ashlar courtyard joint seams */}
            <path
              stroke={brass}
              strokeWidth=".5"
              strokeOpacity=".45"
              d={
                vEdge([175, 452, 42], [175, 452, 224]) +
                vEdge([310, 452, 42], [310, 452, 240]) +
                vEdge([52, 452, 165], [105, 452, 165])
              }
            />

            {/* Infinity Reflecting Water Court + Stepping Pads */}
            <path
              d={vPoly([
                [70, 451, 224],
                [232, 451, 224],
                [232, 451, 324],
                [70, 451, 324],
              ])}
              fill={deep}
              fillOpacity=".26"
              stroke={brass}
              strokeWidth=".9"
            />
            {([104, 150, 196] as const).map((sx) => (
              <path
                key={sx}
                d={vPoly([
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
            <path
              stroke="#FFFFFF"
              strokeOpacity=".55"
              strokeWidth=".6"
              d={
                vEdge([84, 451, 244], [198, 451, 244]) +
                vEdge([102, 451, 304], [218, 451, 304])
              }
            />

            {/* Sculpted Approach Entry Steps */}
            {([0, 1, 2] as const).map((step) => {
              const zStart = 28 + step * 7;
              const yTop = 463 - step * 5;
              const stepBox = vBox(222, 298, yTop, yTop + 5, zStart, zStart + 8);
              return (
                <g key={step}>
                  <path
                    d={stepBox.topFace}
                    fill={paper}
                    stroke={forest}
                    strokeWidth=".65"
                  />
                  <path
                    d={stepBox.leftFace}
                    fill={shade}
                    stroke={forest}
                    strokeWidth=".65"
                  />
                  <path
                    d={stepBox.rightFace}
                    fill={sand}
                    stroke={forest}
                    strokeWidth=".65"
                  />
                </g>
              );
            })}

            {/* Courtyard Deck Platform */}
            <path d={deckPad.topFace} fill="#FFFFFF" stroke={forest} strokeWidth=".7" />
            <path d={deckPad.leftFace} fill={shade} stroke={forest} strokeWidth=".7" />
            <path d={deckPad.rightFace} fill={sand} stroke={forest} strokeWidth=".7" />

            {/* Stylized Courtyard Olive Trees */}
            <CourtyardTree x={426} y={451} z={74} scale={0.95} />
            <CourtyardTree x={84} y={451} z={296} scale={0.8} />
          </g>

          {/* Tier 2: Ground Salon Pavilion, Reflective Curtain Glazing, Pivot Door & Louvers */}
          <g data-proc-tier="ground" data-pre-hide="proc-stage">
            {/* Anchoring Left Flank Stone Blade Pier */}
            <path d={leftPier.leftFace} fill={paper} stroke={forest} strokeWidth=".8" />
            <path d={leftPier.rightFace} fill={shade} stroke={forest} strokeWidth=".8" />

            {/* Main Ground Salon Mass */}
            <path d={groundSalon.leftFace} fill={sand} stroke={forest} strokeWidth=".8" />
            <path
              d={groundSalon.rightFace}
              fill={shade}
              stroke={forest}
              strokeWidth=".8"
            />

            {/* Left Panoramic Curtain Glazing */}
            <GlazingBay
              plane="left"
              axisPos={91}
              a0={98}
              a1={232}
              y0={362}
              y1={444}
              bays={3}
            />
            <GlazingBay
              plane="left"
              axisPos={91}
              a0={290}
              a1={398}
              y0={362}
              y1={444}
              bays={2}
            />

            {/* Double-Height Framed Foyer & Bronze Pivot Entry Door */}
            <path
              d={vPoly([
                [244, 372, 91],
                [278, 372, 91],
                [278, 444, 91],
                [244, 444, 91],
              ])}
              fill={forest}
              stroke={brass}
              strokeWidth=".85"
            />
            <path
              d={vEdge([251, 392, 90.5], [251, 424, 90.5])}
              stroke={brass}
              strokeWidth="1.2"
            />

            {/* Right Elevation overlooking Pool: Glazing + Interior Floating Stairs + Louvers */}
            <GlazingBay
              plane="right"
              axisPos={85}
              a0={98}
              a1={186}
              y0={362}
              y1={444}
              bays={2}
            />
            {/* Silhouette of floating staircase ascending inside corner glass */}
            <path
              stroke={brass}
              strokeOpacity=".65"
              strokeWidth=".9"
              d={repeatSvg(5, (i) =>
                vEdge([85, 434 - i * 13, 114 + i * 11], [85, 434 - i * 13, 130 + i * 11]),
              )}
            />
            <LouverScreen
              plane="right"
              axisPos={85}
              a0={192}
              a1={236}
              y0={358}
              y1={444}
              count={6}
            />
          </g>

          {/* Tier 3: Cantilevered First-Floor Deck, Timber Soffit, Glass Rail & Master Suite */}
          <g data-proc-tier="upper" data-pre-hide="proc-stage">
            {/* Visible Overhang Soffit projecting out above Ground Foyer */}
            <path d={deckSoffitFront} fill={sand} stroke={forest} strokeWidth=".7" />
            <path
              d={vEdge([110, 355.5, 72], [386, 355.5, 72])}
              stroke={brass}
              strokeWidth=".85"
              strokeOpacity=".8"
            />

            {/* Cantilevered Balcony Terrace Floor & Knife-Edge Fascia */}
            <path
              d={vPoly([
                [90, 344, 54],
                [404, 344, 54],
                [404, 344, 88],
                [90, 344, 88],
              ])}
              fill={paper}
              stroke={forest}
              strokeWidth=".7"
            />
            <path
              d={upperDeckSlab.leftFace}
              fill={paper}
              stroke={forest}
              strokeWidth=".8"
            />
            <path
              d={upperDeckSlab.rightFace}
              fill={forest}
              stroke={forest}
              strokeWidth=".8"
            />

            {/* Upper Master Suite Pavilion + Fluted Brise-Soleil Privacy Screen */}
            <path d={upperSuite.leftFace} fill={sand} stroke={forest} strokeWidth=".8" />
            <path
              d={upperSuite.rightFace}
              fill={shade}
              stroke={forest}
              strokeWidth=".8"
            />
            <GlazingBay
              plane="left"
              axisPos={87.5}
              a0={142}
              a1={296}
              y0={279}
              y1={344}
              bays={3}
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
            <GlazingBay
              plane="right"
              axisPos={133.5}
              a0={94}
              a1={194}
              y0={279}
              y1={344}
              bays={2}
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

          {/* Tier 4: Dramatic Knife-Edge Roof Canopy & Rooftop Clerestory Lantern */}
          <g data-proc-tier="roof" data-pre-hide="proc-stage">
            {/* Warm Cedar Soffit Underside Visible Above Horizon */}
            <path d={roofSoffitLeft} fill={sand} stroke={forest} strokeWidth=".7" />
            <path d={roofSoffitRight} fill={sand} stroke={forest} strokeWidth=".7" />
            <path
              stroke={brass}
              strokeOpacity=".55"
              strokeWidth=".55"
              d={repeatSvg(6, (i) =>
                vEdge([96 + i * 56, 274, 46], [96 + i * 56, 274, 86]),
              )}
            />

            {/* Knife-Edge Overhanging Roof Canopy */}
            <path
              d={roofCanopy.leftFace}
              fill={paper}
              stroke={forest}
              strokeWidth=".85"
            />
            <path
              d={roofCanopy.rightFace}
              fill={forest}
              stroke={forest}
              strokeWidth=".85"
            />
            <path
              d={
                vEdge([68, 274, 42], [444, 274, 42]) +
                vEdge([68, 274, 42], [68, 274, 296])
              }
              stroke={brass}
              strokeWidth=".95"
            />

            {/* Rooftop Penthouse Clerestory Lantern Pavilion */}
            <path
              d={penthouseLantern.leftFace}
              fill={paper}
              stroke={forest}
              strokeWidth=".75"
            />
            <path
              d={penthouseLantern.rightFace}
              fill={shade}
              stroke={forest}
              strokeWidth=".75"
            />
            <GlazingBay
              plane="left"
              axisPos={107.5}
              a0={172}
              a1={310}
              y0={218}
              y1={251}
              bays={3}
            />
            <GlazingBay
              plane="right"
              axisPos={163.5}
              a0={114}
              a1={202}
              y0={218}
              y1={251}
              bays={2}
            />

            {/* Hovering Penthouse Crown Cap */}
            <path
              d={penthouseCap.soffitFace}
              fill={sand}
              stroke={forest}
              strokeWidth=".7"
            />
            <path
              d={penthouseCap.leftFace}
              fill={paper}
              stroke={forest}
              strokeWidth=".8"
            />
            <path
              d={penthouseCap.rightFace}
              fill={forest}
              stroke={forest}
              strokeWidth=".8"
            />
          </g>
        </g>

        {/* STAGE 07-08: Golden Handover Warm Interior Glow & Care Halo */}
        <g data-proc-complete="true" data-pre-hide="proc-stage">
          {/* Interior golden luminance inside glazed bays & rooftop lantern */}
          <path
            fill={brass}
            fillOpacity=".34"
            stroke="none"
            d={
              vPoly([
                [102, 368, 90.8],
                [228, 368, 90.8],
                [228, 442, 90.8],
                [102, 442, 90.8],
              ]) +
              vPoly([
                [294, 368, 90.8],
                [394, 368, 90.8],
                [394, 442, 90.8],
                [294, 442, 90.8],
              ]) +
              vPoly([
                [146, 284, 87.2],
                [292, 284, 87.2],
                [292, 342, 87.2],
                [146, 342, 87.2],
              ]) +
              vPoly([
                [174, 221, 107.2],
                [308, 221, 107.2],
                [308, 249, 107.2],
                [174, 249, 107.2],
              ])
            }
          />
          {/* Sunbeam cascading over the courtyard reflecting pool */}
          <path
            fill={brass}
            fillOpacity=".14"
            stroke="none"
            d={vPoly([
              [174, 220, 108],
              [290, 220, 108],
              [224, 451, 316],
              [82, 451, 316],
            ])}
          />
          {/* Water court golden specular shimmer */}
          <path
            stroke={brass}
            strokeOpacity=".75"
            strokeWidth=".75"
            d={
              vEdge([96, 451, 252], [188, 451, 252]) +
              vEdge([118, 451, 294], [214, 451, 294])
            }
          />
        </g>
      </g>

      {/* Outer Handover Completion Halo Ring */}
      <g data-proc-complete="true" data-pre-hide="proc-stage">
        <circle
          cx={CX}
          cy={CY}
          r={R_ARC + 8}
          stroke={brass}
          strokeWidth=".9"
          strokeDasharray="3 5"
          opacity=".85"
        />
      </g>
    </svg>
  );
}
