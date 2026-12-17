import { repeatSvg, STUDY_INK } from "./projection";

type SpacePt = [number, number, number];

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;

/**
 * Calibrated two-point architectural cutaway projection framing two open, unobstructed
 * double-height feature walls (Left Gallery Wall & Right Alcove/Hearth Wall) meeting at
 * dead-center (x=355, z=255 => px=543) inside a 1120x680 viewBox.
 */
function iProj([x, y, z]: SpacePt): [number, number] {
  const a = x / 1440;
  const b = z / 880;
  const k = 1 + a + b;
  const rawX = (451 - 1250 * a + 1670 * b) / k;
  const rawY = 364 + (y - 364) / k;
  const px = Math.round((rawX * 1.12 + 86) * 10) / 10;
  const py = Math.round((rawY * 1.12 - 22) * 10) / 10;
  return [px, py];
}

function iStr(pt: SpacePt): string {
  const [px, py] = iProj(pt);
  return `${px},${py}`;
}

const iLine = (...pts: SpacePt[]) => "M" + pts.map(iStr).join("L");

function iPoly(...pts: SpacePt[]): string {
  return iLine(...pts) + "Z";
}

function iSolid(
  x: number,
  z: number,
  w: number,
  d: number,
  top: number,
  bottom: number,
  front: string = paper,
  side: string = shade,
  cap: string = sand,
) {
  return (
    <>
      <path
        fill={cap}
        d={iPoly([x, top, z], [x + w, top, z], [x + w, top, z + d], [x, top, z + d])}
      />
      <path
        fill={front}
        d={iPoly([x, top, z], [x + w, top, z], [x + w, bottom, z], [x, bottom, z])}
      />
      <path
        fill={side}
        d={iPoly([x, top, z], [x, top, z + d], [x, bottom, z + d], [x, bottom, z])}
      />
    </>
  );
}

/** Projects a rounded architectural arch path onto the Left Wall plane (constant x, sweeping z). */
function leftWallArchPath(
  x: number,
  zStart: number,
  width: number,
  topY: number,
  floorY: number,
): string {
  const zMid = zStart + width / 2;
  const springY = topY + width * 0.62;
  return (
    `M${iStr([x, floorY, zStart])}` +
    `L${iStr([x, springY, zStart])}` +
    `Q${iStr([x, topY, zStart])} ${iStr([x, topY, zMid])}` +
    `Q${iStr([x, topY, zStart + width])} ${iStr([x, springY, zStart + width])}` +
    `L${iStr([x, floorY, zStart + width])}`
  );
}

/** Projects a rounded architectural arch path onto the Right Wall plane (sweeping x, constant z). */
function rightWallArchPath(
  z: number,
  xStart: number,
  width: number,
  topY: number,
  floorY: number,
): string {
  const xMid = xStart + width / 2;
  const springY = topY + width * 0.62;
  return (
    `M${iStr([xStart, floorY, z])}` +
    `L${iStr([xStart, springY, z])}` +
    `Q${iStr([xStart, topY, z])} ${iStr([xMid, topY, z])}` +
    `Q${iStr([xStart + width, topY, z])} ${iStr([xStart + width, springY, z])}` +
    `L${iStr([xStart + width, floorY, z])}`
  );
}

/**
 * Interactive Interior Wall Atelier SVG (`viewBox="0 0 1120 680"`):
 * Designed for scroll-locked spatial choreography on /interior-design:
 * - Bare corner salon walls actively receive laser proportion grids, fluted timber slat walls,
 *   concentric VVA arch reliefs, boiserie wainscoting, illuminated display shelving, brass sconces,
 *   framed gallery relief artwork, coffered timber ceiling ribs, halo lighting & living furnishings.
 */
export function InteriorWallAtelier({ className = "" }: { className?: string }) {
  const [chanX, chanY] = iProj([175, 224, 128]);
  const [chanAnchorX, chanAnchorY] = iProj([175, 166, 128]);

  return (
    <svg
      className={`residence interior-atelier ${className}`}
      viewBox="0 0 1120 680"
      fill="none"
      stroke={forest}
      strokeWidth="1.05"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* =====================================================================
          1. COMPASS HALO, PERSPECTIVE SURVEY GRID & SCALE RULER
      ===================================================================== */}
      <g stroke={brass}>
        <circle cx="720" cy="204" r="144" fill={brass} fillOpacity=".1" stroke="none" />
        <circle cx="720" cy="204" r="158" strokeWidth=".65" opacity=".7" />
        <path
          opacity=".62"
          strokeWidth=".75"
          strokeDasharray="8 4 2 4"
          d="M52 152H1068M52 492H1068M543 32V618M892 48V592"
        />
        <path
          stroke={forest}
          strokeWidth=".65"
          opacity=".36"
          d={
            repeatSvg(10, (i) =>
              iLine([-45, 456, -20 + i * 33], [395, 456, -20 + i * 33]),
            ) +
            repeatSvg(11, (i) =>
              iLine([-45 + i * 44, 456, -20], [-45 + i * 44, 456, 280]),
            )
          }
        />
        {/* Scale Datum Bar */}
        <path strokeWidth=".9" d="M128 584H968M144 574v20M543 574v20M952 574v20" />
        <path
          strokeWidth=".65"
          d={repeatSvg(80, (i) => `M${144 + i * 10} 584v${i % 5 === 0 ? 5.5 : 2.5}`)}
        />
      </g>

      {/* =====================================================================
          2. ARCHITECTURAL ROOM SHELL (ALWAYS PRESENT: PLINTH & OPEN CORNER WALLS)
      ===================================================================== */}
      <g data-salon-shell="true">
        {/* Honed Terrazzo Plinth Platform */}
        {iSolid(-36, -16, 434, 294, 454, 480, paper, shade, sand)}
        {/* Bare Left Gallery Wall (facing into salon: x=355, z=-8..255) */}
        {iSolid(355, -8, 22, 265, 168, 454, paper, sand, shade)}
        {/* Bare Right Alcove & Hearth Wall (facing into salon: x=-4..355, z=255) */}
        {iSolid(-4, 255, 381, 22, 168, 454, sand, paper, paper)}
        {/* Corner Shadow Join Seam */}
        <path
          stroke={forest}
          strokeWidth="1.25"
          d={iLine([355, 168, 255], [355, 454, 255])}
        />
      </g>

      {/* =====================================================================
          3. SCROLL-CREATED WALL DESIGN LAYER — DATUMS, ARCHES, FLUTING, MOLDING
      ===================================================================== */}
      {/* 3A: Laser Elevation Crosshairs & Proportion Ticks directly on Both Walls */}
      <g data-wall-datum="true" stroke={brass} strokeWidth=".9" strokeDasharray="5 4">
        <path data-wall-draw="datum" d={iLine([354, 372, 2], [354, 372, 250])} />
        <path data-wall-draw="datum" d={iLine([354, 214, 2], [354, 214, 250])} />
        <path data-wall-draw="datum" d={iLine([354, 174, 124], [354, 452, 124])} />
        <path data-wall-draw="datum" d={iLine([8, 372, 254], [350, 372, 254])} />
        <path data-wall-draw="datum" d={iLine([184, 172, 254], [184, 452, 254])} />
      </g>

      {/* 3B: Recessed Soft Wall Tone Fills (Left Arch Niche, Wainscot Tones & Right Shelves) */}
      <g data-wall-tones="true" data-pre-hide="wall-decor">
        {/* Soft recessed sandstone shadow inside Left Wall concentric arch */}
        <path
          fill={sand}
          fillOpacity=".75"
          stroke="none"
          d={leftWallArchPath(354, 82, 86, 206, 453) + "Z"}
        />
        <path
          fill={deep}
          fillOpacity=".11"
          stroke="none"
          d={leftWallArchPath(354, 96, 58, 232, 453) + "Z"}
        />
        {/* Warm Walnut Backer Zones flanking Central Arch on Left Wall */}
        <path
          fill={deep}
          fillOpacity=".09"
          stroke="none"
          d={iPoly([354, 184, 12], [354, 184, 68], [354, 368, 68], [354, 368, 12])}
        />
        <path
          fill={deep}
          fillOpacity=".09"
          stroke="none"
          d={iPoly([354, 184, 180], [354, 184, 238], [354, 368, 238], [354, 368, 180])}
        />
        {/* Right Wall Sculptural Hearth Breast Extrusion + Twin Niche Shading */}
        {iSolid(128, 236, 110, 19, 170, 453, paper, shade, sand)}
        <path
          fill={deep}
          fillOpacity=".14"
          stroke="none"
          d={rightWallArchPath(254, 254, 74, 212, 405) + "Z"}
        />
        <path
          fill={deep}
          fillOpacity=".14"
          stroke="none"
          d={rightWallArchPath(254, 30, 74, 212, 405) + "Z"}
        />
      </g>

      {/* 3C: Drawn Architecture on Left Wall — Boiserie Wainscot, Concentric Arches & Fluted Slat Panels */}
      <g data-wall-left-draw="true">
        {/* Continuous Chair-Rail & Baseboard Plinth */}
        <path
          data-wall-draw="left"
          stroke={forest}
          strokeWidth="1.35"
          d={iLine([354, 372, 2], [354, 372, 250])}
        />
        <path
          data-wall-draw="left"
          stroke={forest}
          strokeWidth="1.1"
          d={iLine([354, 444, 2], [354, 444, 250])}
        />

        {/* Twin Raised Boiserie Picture-Frame Molding Boxes below dado rail */}
        <path
          data-wall-draw="left"
          stroke={brass}
          strokeWidth="1.1"
          d={iPoly([354, 386, 16], [354, 386, 66], [354, 434, 66], [354, 434, 16])}
        />
        <path
          data-wall-draw="left"
          stroke={brass}
          strokeWidth="1.1"
          d={iPoly([354, 386, 182], [354, 386, 234], [354, 434, 234], [354, 434, 182])}
        />

        {/* Triple Concentric Architectural Portal Relief on Left Feature Wall */}
        <path
          data-wall-draw="left"
          stroke={forest}
          strokeWidth="1.45"
          d={leftWallArchPath(354, 82, 86, 206, 453)}
        />
        <path
          data-wall-draw="left"
          stroke={brass}
          strokeWidth="1.2"
          d={leftWallArchPath(354, 96, 58, 232, 453)}
        />
        <path
          data-wall-draw="left"
          stroke={brass}
          strokeWidth=".95"
          d={leftWallArchPath(354, 110, 30, 260, 453)}
        />

        {/* Precision Vertical Fluted Timber Millwork Battens Flanking Left & Right of Central Arch */}
        <path
          data-wall-draw="left"
          stroke={forest}
          strokeWidth=".95"
          d={
            repeatSvg(9, (i) =>
              iLine([354, 368, 16 + i * 6.5], [354, 184, 16 + i * 6.5]),
            ) +
            repeatSvg(9, (i) =>
              iLine([354, 368, 184 + i * 6.5], [354, 184, 184 + i * 6.5]),
            )
          }
        />
        {/* Brass Top Trim Frame enclosing Fluted Timber Sections */}
        <path
          data-wall-draw="left"
          stroke={brass}
          strokeWidth="1.15"
          d={
            iPoly([354, 184, 12], [354, 184, 68], [354, 368, 68], [354, 368, 12]) +
            iPoly([354, 184, 180], [354, 184, 238], [354, 368, 238], [354, 368, 180])
          }
        />
      </g>

      {/* 3D: Drawn Architecture on Right Wall — Twin Bookcase Arches, Hearth Monolith & Brass Trim */}
      <g data-wall-right-draw="true">
        {/* Horizontal Shelf Display Lines & Dado Trim */}
        <path
          data-wall-draw="right"
          stroke={forest}
          strokeWidth="1.25"
          d={iLine([8, 372, 254], [128, 372, 254])}
        />
        <path
          data-wall-draw="right"
          stroke={forest}
          strokeWidth="1.25"
          d={iLine([238, 372, 254], [350, 372, 254])}
        />

        {/* Twin Illuminated Arched Library Alcoves + Internal Floating Shelves */}
        <path
          data-wall-draw="right"
          stroke={brass}
          strokeWidth="1.35"
          d={rightWallArchPath(254, 254, 74, 212, 405)}
        />
        <path
          data-wall-draw="right"
          stroke={brass}
          strokeWidth="1.35"
          d={rightWallArchPath(254, 30, 74, 212, 405)}
        />
        <path
          data-wall-draw="right"
          stroke={forest}
          strokeWidth="1.1"
          d={
            repeatSvg(3, (i) =>
              iLine([258, 272 + i * 44, 254], [324, 272 + i * 44, 254]),
            ) +
            repeatSvg(3, (i) => iLine([34, 272 + i * 44, 254], [100, 272 + i * 44, 254]))
          }
        />

        {/* Chimney Breast Fluting + Carved Fireplace Hearth Frame & Mantle Shelf */}
        <path
          data-wall-draw="right"
          stroke={brass}
          strokeWidth="1.2"
          d={iPoly([144, 198, 235], [222, 198, 235], [222, 314, 235], [144, 314, 235])}
        />
        <path
          data-wall-draw="right"
          stroke={forest}
          strokeWidth="1.4"
          d={iLine([122, 352, 232], [244, 352, 232])}
        />
        <path
          data-wall-draw="right"
          stroke={brass}
          strokeWidth="1.1"
          d={iPoly([152, 376, 235], [214, 376, 235], [214, 434, 235], [152, 434, 235])}
        />
      </g>

      {/* =====================================================================
          4. CURATED WALL ARTWORK, BRASS SCONCES, VASES & LIGHT FIXTURES
      ===================================================================== */}
      <g data-wall-styling="true" data-pre-hide="wall-decor">
        {/* Fireplace Hearth Opening, Marble Bench & Warm Brass Ember Line */}
        <path
          fill={forest}
          fillOpacity=".85"
          stroke="none"
          d={iPoly([154, 380, 235], [212, 380, 235], [212, 434, 235], [154, 434, 235])}
        />
        <path
          stroke={brass}
          strokeWidth="2.2"
          d={iLine([164, 424, 235], [202, 424, 235])}
        />
        {iSolid(108, 210, 148, 26, 434, 453, paper, shade, sand)}

        {/* Centerpiece Relief Geometric Canvas & Picture Light over Chimney Mantle */}
        <path
          fill={paper}
          stroke={forest}
          strokeWidth="1.15"
          d={iPoly([152, 208, 235], [214, 208, 235], [214, 304, 235], [152, 304, 235])}
        />
        <circle
          cx={iProj([183, 248, 235])[0]}
          cy={iProj([183, 248, 235])[1]}
          r="14"
          fill={brass}
          fillOpacity=".28"
          stroke={brass}
        />
        <path
          stroke={forest}
          strokeWidth=".95"
          d={iLine([166, 286, 235], [183, 262, 235], [200, 286, 235])}
        />
        <path
          stroke={brass}
          strokeWidth="2"
          d={iLine([166, 192, 232], [200, 192, 232])}
        />

        {/* Twin Linear Brass Tube Wall Sconces on Left Fluted Panels */}
        <g stroke={brass} strokeWidth="2.1">
          <path d={iLine([352, 250, 40], [352, 308, 40])} />
          <path d={iLine([352, 250, 208], [352, 308, 208])} />
        </g>
        <circle
          cx={iProj([352, 279, 40])[0]}
          cy={iProj([352, 279, 40])[1]}
          r="11"
          fill={brass}
          fillOpacity=".2"
          stroke="none"
        />
        <circle
          cx={iProj([352, 279, 208])[0]}
          cy={iProj([352, 279, 208])[1]}
          r="11"
          fill={brass}
          fillOpacity=".2"
          stroke="none"
        />

        {/* Curated Minimalist Vessels inside Right Wall Illuminated Alcove Shelves */}
        <path
          stroke={forest}
          strokeWidth="1.2"
          fill={sand}
          d={iPoly([274, 252, 252], [284, 252, 252], [287, 271, 252], [271, 271, 252])}
        />
        <path
          stroke={forest}
          strokeWidth="1.2"
          fill={paper}
          d={iPoly([300, 294, 252], [312, 294, 252], [312, 315, 252], [300, 315, 252])}
        />
        <path
          stroke={forest}
          strokeWidth="1.2"
          fill={sand}
          d={iPoly([52, 292, 252], [64, 292, 252], [67, 315, 252], [49, 315, 252])}
        />

        {/* Floating Timber Gallery Credenza against Left Arch Wall + Relief Plinth Object */}
        {iSolid(318, 72, 34, 108, 408, 444, sand, shade, paper)}
        <path
          strokeWidth=".65"
          d={repeatSvg(7, (i) => iLine([318, 412, 80 + i * 14], [318, 442, 80 + i * 14]))}
        />
        {iSolid(326, 114, 16, 22, 384, 408, paper, sand, brass)}
      </g>

      {/* =====================================================================
          5. COFFERED CEILING CANOPY & DOUBLE BRASS HALO CHANDELIER
      ===================================================================== */}
      <g data-ceiling-canopy="true">
        {iSolid(-24, -14, 418, 286, 136, 168, paper, sand, paper)}
        <path
          strokeWidth="2.8"
          d={iLine([394, 168, -14], [-24, 168, -14], [-24, 168, 272])}
        />
        {/* Coffered Timber Grid & LED Cove Shadow Reveal (`DrawSVG`) */}
        <path
          data-wall-draw="ceiling"
          stroke={brass}
          strokeWidth=".95"
          d={repeatSvg(6, (i) => iLine([22 + i * 64, 168, 0], [22 + i * 64, 168, 248]))}
        />
        <path
          data-wall-draw="ceiling"
          stroke={brass}
          strokeWidth="1.2"
          d={iPoly([2, 168, 8], [352, 168, 8], [352, 168, 248], [2, 168, 248])}
        />
      </g>

      {/* Suspended Double-Halo Brass Ring Chandelier */}
      <g data-chandelier="true" data-pre-hide="wall-decor">
        <line
          data-wall-draw="ceiling"
          x1={chanAnchorX}
          y1={chanAnchorY}
          x2={chanX}
          y2={chanY}
          stroke={brass}
          strokeWidth="1.5"
        />
        <g
          data-chandelier-rings="true"
          style={{ transformOrigin: `${chanX}px ${chanY}px` }}
        >
          <ellipse
            cx={chanX}
            cy={chanY}
            rx="56"
            ry="17"
            stroke={brass}
            strokeWidth="2"
            fill={paper}
            fillOpacity=".35"
          />
          <ellipse
            cx={chanX}
            cy={chanY + 14}
            rx="34"
            ry="10"
            stroke={forest}
            strokeWidth="1.35"
            fill={brass}
            fillOpacity=".18"
          />
        </g>
      </g>

      {/* =====================================================================
          6. TACTILE FLOOR STYLING — RUG, MODULAR BOUCLE SOFA, COFFEE MONOLITHS & SUNBEAM
      ===================================================================== */}
      {/* Wool-Silk Bordered Area Rug (`clipPath` unfurl) */}
      <g data-interior-rug="true" data-pre-hide="wall-decor">
        <path
          fill={sand}
          fillOpacity=".75"
          stroke={forest}
          strokeWidth="1"
          d={iPoly([64, 453, 38], [294, 453, 38], [294, 453, 212], [64, 453, 212])}
        />
        <path
          stroke={brass}
          strokeWidth="1.15"
          d={iPoly([74, 453, 48], [284, 453, 48], [284, 453, 202], [74, 453, 202])}
        />
      </g>

      {/* Foreground Low-Profile Luxury Furnishings (Painter's Order: Back-to-Front!) */}
      <g data-interior-furnishings="true" data-pre-hide="wall-decor">
        {/* 1. Minimal Brass Floor Lamp (deepest corner behind lounge seating) */}
        <path
          stroke={brass}
          strokeWidth="1.8"
          d={iLine([276, 453, 186], [276, 338, 186])}
        />
        <path
          fill={paper}
          stroke={brass}
          strokeWidth="1.2"
          d={iPoly([264, 326, 174], [288, 326, 174], [284, 342, 194], [268, 342, 194])}
        />

        {/* 2. Single Sculptural Lounge Chair & Left Return Wing of Modular Sofa */}
        {iSolid(252, 124, 44, 42, 416, 453, sand, shade, paper)}
        {iSolid(82, 96, 46, 86, 412, 453, paper, shade, sand)}
        {iSolid(82, 96, 16, 86, 396, 412, sand, shade, paper)}

        {/* 3. Sculpted Two-Tier Travertine Stone & Timber Coffee Monoliths */}
        {iSolid(154, 122, 68, 44, 424, 453, paper, shade, sand)}
        {iSolid(182, 146, 34, 28, 414, 424, sand, deep, paper)}

        {/* 4. Nearest Low Modular Bouclé Sofa Spine + Brass Throw Cushion */}
        {iSolid(82, 54, 152, 42, 412, 453, paper, shade, sand)}
        {iSolid(82, 54, 152, 16, 396, 412, sand, shade, paper)}
        {iSolid(96, 66, 22, 14, 394, 412, brass, deep, brass)}
      </g>

      {/* Warm Diagonal Architectural Sunbeam Across Designed Wall & Floor */}
      <path
        data-daylight-beam="true"
        fill={brass}
        fillOpacity=".16"
        stroke="none"
        d={iPoly([354, 210, 62], [354, 453, 140], [120, 453, 195], [140, 200, 120])}
      />
    </svg>
  );
}
