import {
  isoProject,
  isoVolume,
  polyPath,
  repeatSvg,
  STUDY_INK,
  type Point3,
} from "./projection";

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

function pIso(pt: Point3): string {
  const scaled: Point3 = [pt[0] * 0.6, pt[1] * 0.6, pt[2] * 0.6];
  return isoProject(scaled, CX, CY + 30);
}

function pPoly(pts: readonly Point3[], close = true): string {
  return polyPath(pts, pIso, close);
}

function pVol(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  fills: { top: string; left: string; right: string },
) {
  const s: Point3 = [x * 0.6, y * 0.6, z * 0.6];
  return isoVolume(
    s[0],
    s[1],
    s[2],
    w * 0.6,
    h * 0.6,
    d * 0.6,
    fills,
    undefined,
    CX,
    CY + 30,
  );
}

/**
 * Architectural 8-Stage Process Chronograph (`viewBox="0 0 1120 680"`):
 * Sweeps clockwise from 12 o'clock (01 Discovery -> 08 Aftercare) while evolving
 * the central residence core from topographic contours -> CAD wireframes -> solid
 * built volumes -> sunlit handover & ongoing material care.
 */
export function ProcessChronograph({ className = "" }: { className?: string }) {
  const plinth = pVol(-165, -36, -135, 330, 20, 270, {
    top: paper,
    left: shade,
    right: sand,
  });
  const groundMain = pVol(-130, -16, -98, 184, 108, 190, {
    top: paper,
    left: sand,
    right: shade,
  });
  const gardenWing = pVol(64, -16, -74, 88, 82, 120, {
    top: paper,
    left: shade,
    right: sand,
  });
  const upperSuite = pVol(-106, 92, -80, 174, 90, 152, {
    top: sand,
    left: paper,
    right: shade,
  });
  const roofCanopy = pVol(-148, 182, -118, 266, 18, 224, {
    top: paper,
    left: forest,
    right: sand,
  });

  return (
    <svg
      className={`residence process-chronograph ${className}`}
      viewBox="0 0 1120 680"
      fill="none"
      stroke={forest}
      strokeWidth="1.05"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* =====================================================================
          1. AMBIENT DRAFTING GRID, CHRONOGRAPH DIAL RINGS & 60 VERNIER TICKS
      ===================================================================== */}
      <g stroke={brass}>
        <circle cx={CX} cy={CY} r="176" fill={brass} fillOpacity=".07" stroke="none" />
        <path
          opacity=".52"
          strokeWidth=".75"
          strokeDasharray="8 4 2 4"
          d={`M76 ${CY}H1044M${CX} 24V584`}
        />
        {/* Concentric Chronograph Structural Tracks */}
        <circle
          cx={CX}
          cy={CY}
          r={R_ARC}
          strokeWidth=".75"
          opacity=".4"
          strokeDasharray="4 4"
        />
        <circle cx={CX} cy={CY} r="176" strokeWidth=".7" opacity=".45" />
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
      {/* Full 360-degree clockwise circular path starting cleanly at 12 o'clock (560, CY - R_ARC) */}
      <path
        data-proc-arc="true"
        stroke={brass}
        strokeWidth="2.2"
        d={`M${CX} ${CY - R_ARC}A${R_ARC} ${R_ARC} 0 1 1 ${CX - 0.1} ${CY - R_ARC}`}
      />

      {/* Sweeping Architectural Pointer Arm anchored at dead-center (560, 286) */}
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
          // 12 o'clock (01) and 6 o'clock (05)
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
          4. PROGRESSIVE CENTER RESIDENCE EVOLUTION (STEPS 01 -> 08)
      ===================================================================== */}
      {/* STAGE 01-02 (Always visible foundation base on arrival + Contours & Brief Grid draw) */}
      <g data-proc-contours="true">
        <path
          data-proc-draw="contours"
          stroke={brass}
          strokeWidth=".9"
          opacity=".75"
          d={
            pPoly([
              [-195, -36, -155],
              [185, -36, -155],
              [185, -36, 155],
              [-195, -36, 155],
            ]) +
            pPoly([
              [-130, -16, -98],
              [54, -16, -98],
              [54, -16, 92],
              [-130, -16, 92],
            ]) +
            pPoly([
              [64, -16, -74],
              [152, -16, -74],
              [152, -16, 46],
              [64, -16, 46],
            ])
          }
        />
      </g>

      {/* STAGE 03-04: Concept Massing & GFC Working Drawings CAD Wireframe (`DrawSVG`) */}
      <g data-proc-wireframe="true" stroke={forest} strokeWidth="1" opacity=".88">
        {/* Plinth & Wing CAD Frame Lines */}
        <path data-proc-draw="wire" d={plinth.outlineD} />
        <path data-proc-draw="wire" d={groundMain.outlineD} />
        <path data-proc-draw="wire" d={gardenWing.outlineD} />
        <path data-proc-draw="wire" d={upperSuite.outlineD} />
        <path data-proc-draw="wire" stroke={brass} d={roofCanopy.outlineD} />
        {/* Window Curtain Grid Lines in GFC Draft */}
        <path
          data-proc-draw="wire"
          stroke={brass}
          strokeWidth=".8"
          d={repeatSvg(5, (i) =>
            pPoly(
              [
                [-110 + i * 32, -16, -98],
                [-110 + i * 32, 92, -98],
              ],
              false,
            ),
          )}
        />
      </g>

      {/* STAGE 05-06: Costing BOQ & Construction Execution Materializes Solid Volumes */}
      <g data-proc-solid="true" data-pre-hide="proc-stage">
        {/* Honed Plinth & Water Court */}
        <path fill={plinth.topD ? paper : "none"} d={plinth.topD} />
        <path fill={shade} d={plinth.leftD} />
        <path fill={sand} d={plinth.rightD} />
        <path
          fill={deep}
          fillOpacity=".22"
          stroke={brass}
          strokeWidth="1"
          d={pPoly([
            [68, -15, 52],
            [148, -15, 52],
            [148, -15, 118],
            [68, -15, 118],
          ])}
        />

        {/* Executed Ground Pavilion + Dark Glazed Atrium */}
        <path fill={paper} d={groundMain.topD} />
        <path fill={sand} d={groundMain.leftD} />
        <path fill={shade} d={groundMain.rightD} />
        <path
          fill={forest}
          fillOpacity=".85"
          d={pPoly([
            [-94, 0, -98],
            [36, 0, -98],
            [36, 86, -98],
            [-94, 86, -98],
          ])}
        />

        {/* Studio Garden Wing */}
        <path fill={paper} d={gardenWing.topD} />
        <path fill={shade} d={gardenWing.leftD} />
        <path fill={sand} d={gardenWing.rightD} />

        {/* Upper Private Suites & Cantilever Terrace */}
        <path fill={sand} d={upperSuite.topD} />
        <path fill={paper} d={upperSuite.leftD} />
        <path fill={shade} d={upperSuite.rightD} />
        <path
          fill={forest}
          fillOpacity=".22"
          stroke={brass}
          strokeWidth="1"
          d={repeatSvg(6, (i) =>
            pPoly(
              [
                [-90 + i * 24, 102, -80],
                [-90 + i * 24, 174, -80],
              ],
              false,
            ),
          )}
        />

        {/* Dramatic Cantilevered Dark-Forest & Sand Canopy */}
        <path fill={paper} d={roofCanopy.topD} />
        <path fill={forest} d={roofCanopy.leftD} />
        <path fill={sand} d={roofCanopy.rightD} />
        <path
          fill={brass}
          fillOpacity=".26"
          stroke={brass}
          strokeWidth="1.2"
          d={pPoly([
            [-68, 201, -48],
            [42, 201, -48],
            [42, 201, 42],
            [-68, 201, 42],
          ])}
        />
      </g>

      {/* STAGE 07-08: Handover Luminance & Ongoing Architectural Care Seal */}
      <g data-proc-complete="true" data-pre-hide="proc-stage">
        <path
          fill={brass}
          fillOpacity=".16"
          stroke="none"
          d={pPoly([
            [-68, 198, -48],
            [42, 198, -48],
            [115, -15, 96],
            [68, -15, 96],
          ])}
        />
        <circle
          cx={CX}
          cy={CY}
          r={R_ARC + 8}
          stroke={brass}
          strokeWidth=".85"
          strokeDasharray="3 5"
          opacity=".8"
        />
      </g>
    </svg>
  );
}
