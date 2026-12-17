import { repeatSvg, STUDY_INK } from "./projection";

type SpacePt = [number, number, number];

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;

/**
 * Calibrated two-point architectural cutaway projection framing two open, unobstructed
 * double-height feature walls (Left Gallery Wall & Right Alcove/Hearth Wall) meeting cleanly
 * at dead-center (x=355, z=255 => px=543) inside a 1120x680 viewBox.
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

/** Projects a smooth architectural arch path onto the Left Feature Wall plane. */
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

/** Projects a smooth architectural arch path onto the Right Feature Wall plane. */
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
 * Luxury Bespoke Wall & Living Salon Atelier (`viewBox="0 0 1120 680"`):
 * - Deep Forest (#173F30) recessed arch portal, fluted walnut paneling & hearth contrasts
 * - Zero sofa occlusion over hearth fireplace; open center court for curved seating & marble table
 * - Crisp coffered canopy cleanly overhanging outer wall corners with zero gaps
 * - Scroll-driven DrawSVG creation of wall datums, molding, flutes, shelving & ceiling beams
 */
export function InteriorWallAtelier({ className = "" }: { className?: string }) {
  const [chanX, chanY] = iProj([195, 198, 128]);
  const [chanAnchorX, chanAnchorY] = iProj([195, 166, 128]);
  const [artCx, artCy] = iProj([185, 244, 231]);
  const [sconce1X, sconce1Y] = iProj([352, 278, 42]);
  const [sconce2X, sconce2Y] = iProj([352, 278, 208]);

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
          1. SOLAR HALO DATUM, SURVEY GRID & ARCHITECTURAL SCALE RULER
      ===================================================================== */}
      <g stroke={brass}>
        <circle cx="718" cy="202" r="144" fill={brass} fillOpacity=".1" stroke="none" />
        <circle cx="718" cy="202" r="158" strokeWidth=".65" opacity=".72" />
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
        <path strokeWidth=".9" d="M128 584H968M144 574v20M543 574v20M952 574v20" />
        <path
          strokeWidth=".65"
          d={repeatSvg(80, (i) => `M${144 + i * 10} 584v${i % 5 === 0 ? 5.5 : 2.5}`)}
        />
      </g>

      {/* =====================================================================
          2. ARCHITECTURAL ROOM SHELL (OPEN CORNER SALON PLINTH & BARE WALLS)
      ===================================================================== */}
      <g data-salon-shell="true">
        {/* Honed Terrazzo Plinth Platform */}
        {iSolid(-36, -16, 434, 294, 454, 480, paper, shade, sand)}
        {/* Bare Left Feature Gallery Wall (x=355..377, z=-8..257) */}
        {iSolid(355, -8, 22, 265, 168, 454, paper, sand, shade)}
        {/* Bare Right Hearth & Niche Wall (x=-4..377, z=255..277) */}
        {iSolid(-4, 255, 381, 22, 168, 454, sand, paper, paper)}
        {/* Architectural Wall-Corner Plumb Shadow Seam */}
        <path
          stroke={forest}
          strokeWidth="1.3"
          d={iLine([355, 168, 255], [355, 454, 255])}
        />
      </g>

      {/* =====================================================================
          3. SCROLL-DRAWN WALL DESIGN LAYER — DATUMS, VVA FOREST ARCHES & MILLWORK
      ===================================================================== */}
      {/* 3A: Precision Laser Proportion Guides Directly Across Both Walls */}
      <g data-wall-datum="true" stroke={brass} strokeWidth=".9" strokeDasharray="5 4">
        <path data-wall-draw="datum" d={iLine([354, 372, 2], [354, 372, 250])} />
        <path data-wall-draw="datum" d={iLine([354, 214, 2], [354, 214, 250])} />
        <path data-wall-draw="datum" d={iLine([354, 174, 125], [354, 452, 125])} />
        <path data-wall-draw="datum" d={iLine([6, 372, 254], [350, 372, 254])} />
        <path data-wall-draw="datum" d={iLine([185, 172, 254], [185, 452, 254])} />
      </g>

      {/* 3B: Rich Material Tones Fading Into Recessed Arches, Flutes & Stone Chimney Breast */}
      <g data-wall-tones="true" data-pre-hide="wall-decor">
        {/* Stepped Concentric Arch Depth + Signature Deep Forest (#173F30) Inner Vault */}
        <path
          fill={sand}
          fillOpacity=".85"
          stroke="none"
          d={leftWallArchPath(354, 80, 90, 200, 453) + "Z"}
        />
        <path
          fill={brass}
          fillOpacity=".22"
          stroke="none"
          d={leftWallArchPath(354, 92, 66, 224, 453) + "Z"}
        />
        <path
          fill={forest}
          fillOpacity=".92"
          stroke="none"
          d={leftWallArchPath(354, 102, 46, 246, 453) + "Z"}
        />
        {/* Warm Walnut/Bronze Backer Behind Flanking Left Fluted Panels */}
        <path
          fill={deep}
          fillOpacity=".16"
          stroke="none"
          d={iPoly([354, 184, 12], [354, 184, 68], [354, 368, 68], [354, 368, 12])}
        />
        <path
          fill={deep}
          fillOpacity=".16"
          stroke="none"
          d={iPoly([354, 184, 180], [354, 184, 238], [354, 368, 238], [354, 368, 180])}
        />
        {/* Bookmatched Veined Travertine Chimney Breast + Recessed Dark Bookcase Alcoves */}
        {iSolid(130, 232, 110, 23, 168, 453, paper, shade, sand)}
        <path
          fill={deep}
          fillOpacity=".2"
          stroke="none"
          d={rightWallArchPath(254, 256, 74, 212, 405) + "Z"}
        />
        <path
          fill={deep}
          fillOpacity=".2"
          stroke="none"
          d={rightWallArchPath(254, 30, 74, 212, 405) + "Z"}
        />
      </g>

      {/* 3C: Drawn Architecture on Left Wall — Double-Miter Boiserie, Concentric Arch & Timber Flutes */}
      <g data-wall-left-draw="true">
        {/* Continuous Chair-Rail, Dado Cap & Baseboard Skirt */}
        <path
          data-wall-draw="left"
          stroke={forest}
          strokeWidth="1.45"
          d={iLine([354, 372, 2], [354, 372, 250])}
        />
        <path
          data-wall-draw="left"
          stroke={forest}
          strokeWidth="1.15"
          d={iLine([354, 444, 2], [354, 444, 250])}
        />

        {/* Classic Double-Nested Boiserie Picture-Frame Molding Boxes */}
        <path
          data-wall-draw="left"
          stroke={forest}
          strokeWidth="1.05"
          d={
            iPoly([354, 384, 14], [354, 384, 68], [354, 434, 68], [354, 434, 14]) +
            iPoly([354, 384, 180], [354, 384, 236], [354, 434, 236], [354, 434, 180])
          }
        />
        <path
          data-wall-draw="left"
          stroke={brass}
          strokeWidth="1"
          d={
            iPoly([354, 391, 20], [354, 391, 62], [354, 427, 62], [354, 427, 20]) +
            iPoly([354, 391, 186], [354, 391, 230], [354, 427, 230], [354, 427, 186])
          }
        />

        {/* Stepped Triple Concentric Portal Arch outlines */}
        <path
          data-wall-draw="left"
          stroke={forest}
          strokeWidth="1.5"
          d={leftWallArchPath(354, 80, 90, 200, 453)}
        />
        <path
          data-wall-draw="left"
          stroke={brass}
          strokeWidth="1.3"
          d={leftWallArchPath(354, 92, 66, 224, 453)}
        />
        <path
          data-wall-draw="left"
          stroke={brass}
          strokeWidth="1.15"
          d={leftWallArchPath(354, 102, 46, 246, 453)}
        />

        {/* Precision Alternating Forest & Brass Fluted Millwork Battens */}
        <path
          data-wall-draw="left"
          stroke={forest}
          strokeWidth="1.1"
          d={
            repeatSvg(9, (i) =>
              iLine([354, 368, 16 + i * 6.5], [354, 184, 16 + i * 6.5]),
            ) +
            repeatSvg(9, (i) =>
              iLine([354, 368, 184 + i * 6.5], [354, 184, 184 + i * 6.5]),
            )
          }
        />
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

      {/* 3D: Drawn Architecture on Right Wall — Veined Chimney Stone, Mantle & Arched Libraries */}
      <g data-wall-right-draw="true">
        {/* Continuous Wainscot Dado Cap flanking Chimney */}
        <path
          data-wall-draw="right"
          stroke={forest}
          strokeWidth="1.25"
          d={iLine([6, 372, 254], [130, 372, 254])}
        />
        <path
          data-wall-draw="right"
          stroke={forest}
          strokeWidth="1.25"
          d={iLine([240, 372, 254], [350, 372, 254])}
        />

        {/* Twin Recessed Library Arches + Floating Oak Shelves */}
        <path
          data-wall-draw="right"
          stroke={forest}
          strokeWidth="1.35"
          d={rightWallArchPath(254, 256, 74, 212, 405)}
        />
        <path
          data-wall-draw="right"
          stroke={forest}
          strokeWidth="1.35"
          d={rightWallArchPath(254, 30, 74, 212, 405)}
        />
        <path
          data-wall-draw="right"
          stroke={brass}
          strokeWidth="1.15"
          d={rightWallArchPath(254, 261, 64, 219, 405)}
        />
        <path
          data-wall-draw="right"
          stroke={brass}
          strokeWidth="1.15"
          d={rightWallArchPath(254, 35, 64, 219, 405)}
        />
        <path
          data-wall-draw="right"
          stroke={forest}
          strokeWidth="1.35"
          d={
            repeatSvg(3, (i) =>
              iLine([260, 268 + i * 44, 254], [326, 268 + i * 44, 254]),
            ) +
            repeatSvg(3, (i) => iLine([34, 268 + i * 44, 254], [100, 268 + i * 44, 254]))
          }
        />

        {/* Chimney Bookmatched Stone Slab Joints, Mantle Slab & Recessed Firebox Frame */}
        <path
          data-wall-draw="right"
          stroke={brass}
          strokeWidth=".85"
          d={
            iLine([134, 264, 231], [236, 264, 231]) +
            iLine([134, 326, 231], [236, 326, 231])
          }
        />
        <path
          data-wall-draw="right"
          stroke={forest}
          strokeWidth="1.5"
          d={iLine([120, 352, 224], [250, 352, 224])}
        />
        <path
          data-wall-draw="right"
          stroke={brass}
          strokeWidth="1.25"
          d={iPoly([150, 382, 231], [220, 382, 231], [220, 442, 231], [150, 442, 231])}
        />
      </g>

      {/* =====================================================================
          4. CURATED WALL ART, OPEN HEARTH FIREPLACE, ARCH TOTEM & GALLERY STYLING
      ===================================================================== */}
      <g data-wall-styling="true" data-pre-hide="wall-decor">
        {/* 100% OPEN Sculpted Travertine Fireplace Hearth & Forest Steel Hood */}
        {iSolid(108, 204, 154, 28, 438, 453, paper, shade, sand)}
        {iSolid(122, 223, 126, 9, 348, 356, forest, deep, shade)}
        <path
          fill={forest}
          stroke={brass}
          strokeWidth="1.1"
          d={iPoly([152, 384, 231], [218, 384, 231], [218, 438, 231], [152, 438, 231])}
        />
        {/* Glowing Architectural Brass Ember Line inside Firebox */}
        <path
          stroke={brass}
          strokeWidth="2.4"
          d={iLine([162, 426, 231], [208, 426, 231])}
        />
        <ellipse
          cx={iProj([185, 422, 231])[0]}
          cy={iProj([185, 422, 231])[1]}
          rx="18"
          ry="7"
          fill={brass}
          fillOpacity=".35"
          stroke="none"
        />

        {/* Framed VVA Abstract Relief Painting + Projecting Brass Picture Light */}
        <path
          fill={paper}
          stroke={forest}
          strokeWidth="1.4"
          d={iPoly([148, 194, 231], [222, 194, 231], [222, 316, 231], [148, 316, 231])}
        />
        <path
          fill={sand}
          fillOpacity=".5"
          stroke={brass}
          strokeWidth=".9"
          d={iPoly([155, 202, 231], [215, 202, 231], [215, 308, 231], [155, 308, 231])}
        />
        <circle
          cx={artCx}
          cy={artCy}
          r="15"
          fill={brass}
          fillOpacity=".5"
          stroke={brass}
        />
        <path
          fill={forest}
          fillOpacity=".9"
          stroke="none"
          d={iPoly([164, 294, 231], [186, 258, 231], [208, 294, 231])}
        />
        <path
          stroke={brass}
          strokeWidth="2.2"
          d={iLine([164, 184, 224], [206, 184, 224])}
        />

        {/* Forest & Limestone Totem Pedestal + Sculptural Vessel Framed Inside Deep Forest Arch! */}
        {iSolid(324, 114, 22, 22, 378, 453, sand, shade, paper)}
        {iSolid(328, 118, 14, 14, 344, 378, paper, brass, brass)}

        {/* Twin Linear Brass & Amber Sconces Centered Cleanly on Left Fluted Panels */}
        <circle
          cx={sconce1X}
          cy={sconce1Y}
          r="12"
          fill={brass}
          fillOpacity=".24"
          stroke="none"
        />
        <circle
          cx={sconce2X}
          cy={sconce2Y}
          r="12"
          fill={brass}
          fillOpacity=".24"
          stroke="none"
        />
        <path
          stroke={brass}
          strokeWidth="2.2"
          d={iLine([352, 248, 42], [352, 308, 42])}
        />
        <path
          stroke={brass}
          strokeWidth="2.2"
          d={iLine([352, 248, 208], [352, 308, 208])}
        />

        {/* Sleek Floating Walnut & Honed Stone Credenza under Left Fluted Bay 1 */}
        {iSolid(320, 14, 34, 62, 412, 444, forest, deep, paper)}
        <path stroke={brass} strokeWidth=".8" d={iLine([320, 428, 20], [320, 428, 70])} />
        {iSolid(328, 34, 14, 18, 392, 412, sand, brass, paper)}

        {/* Library Shelf Styling: Architectural Linen Books & Ribbed Vessels */}
        <path
          fill={forest}
          stroke={forest}
          d={iPoly([268, 248, 252], [284, 248, 252], [284, 267, 252], [268, 267, 252])}
        />
        <path
          fill={paper}
          stroke={brass}
          d={iPoly([298, 294, 252], [310, 294, 252], [313, 311, 252], [295, 311, 252])}
        />
        <path
          fill={sand}
          stroke={forest}
          d={iPoly([274, 336, 252], [288, 336, 252], [291, 355, 252], [271, 355, 252])}
        />
        <path
          fill={paper}
          stroke={forest}
          d={iPoly([48, 246, 252], [60, 246, 252], [63, 267, 252], [45, 267, 252])}
        />
        <path
          fill={forest}
          stroke={brass}
          d={iPoly([74, 294, 252], [88, 294, 252], [88, 311, 252], [74, 311, 252])}
        />
        <path
          fill={sand}
          stroke={forest}
          d={iPoly([52, 336, 252], [66, 336, 252], [68, 355, 252], [50, 355, 252])}
        />

        {/* Subtle Botanical Olive Planter in Far Right Corner */}
        {iSolid(6, 184, 26, 26, 412, 453, sand, shade, paper)}
        <path
          stroke={forest}
          strokeWidth="1.25"
          d={
            iLine([19, 412, 197], [19, 356, 197]) +
            iLine([19, 384, 197], [8, 368, 190]) +
            iLine([19, 374, 197], [28, 358, 202])
          }
        />
      </g>

      {/* =====================================================================
          5. SEAMLESS OVERHANGING COFFERED CEILING & SCULPTED HALO CHANDELIER
      ===================================================================== */}
      <g data-ceiling-canopy="true">
        {/* Clean continuous soffit overhanging all 4 outer edges (`x=-20..396, z=-20..284`) */}
        {iSolid(-20, -20, 416, 304, 134, 168, paper, sand, paper)}
        <path
          strokeWidth="3"
          d={iLine([396, 168, -20], [-20, 168, -20], [-20, 168, 284])}
        />
        {/* Recessed Timber Coffer Grid Ribs + Perimeter Cove Line (`DrawSVG`) */}
        <path
          data-wall-draw="ceiling"
          stroke={brass}
          strokeWidth="1"
          d={repeatSvg(6, (i) => iLine([20 + i * 64, 168, 0], [20 + i * 64, 168, 252]))}
        />
        <path
          data-wall-draw="ceiling"
          stroke={brass}
          strokeWidth="1.25"
          d={iPoly([2, 168, 8], [352, 168, 8], [352, 168, 250], [2, 168, 250])}
        />
      </g>

      {/* Sculpted Double-Halo Brass & Deep Forest Ring Chandelier (clear above wall arches!) */}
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
            ry="15"
            stroke={brass}
            strokeWidth="2.1"
            fill={paper}
            fillOpacity=".36"
          />
          <ellipse
            cx={chanX}
            cy={chanY + 12}
            rx="34"
            ry="9"
            stroke={forest}
            strokeWidth="1.45"
            fill={brass}
            fillOpacity=".22"
          />
        </g>
      </g>

      {/* =====================================================================
          6. OPEN EDITORIAL LIVING COURT (ZERO HEARTH OCCLUSION, BACK-TO-FRONT)
      ===================================================================== */}
      {/* Wool-Silk Bordered Gallery Carpet */}
      <g data-interior-rug="true" data-pre-hide="wall-decor">
        <path
          fill={sand}
          fillOpacity=".78"
          stroke={forest}
          strokeWidth="1.05"
          d={iPoly([46, 453, 36], [292, 453, 36], [292, 453, 206], [46, 453, 206])}
        />
        <path
          stroke={brass}
          strokeWidth="1.2"
          d={iPoly([56, 453, 46], [282, 453, 46], [282, 453, 196], [56, 453, 196])}
        />
      </g>

      {/* Open Living Furniture Composition (Right Bouclé Chaise Sofa, Center Pedestal Table, Front-Left Swivel Chairs) */}
      <g data-interior-furnishings="true" data-pre-hide="wall-decor">
        {/* 1. Open Bouclé Modular Sofa anchored on RIGHT court facing left toward Forest Arch & Center */}
        {iSolid(52, 88, 50, 110, 448, 453, forest, deep, forest)}
        {iSolid(48, 86, 56, 114, 424, 448, paper, shade, sand)}
        {iSolid(48, 86, 16, 114, 404, 424, sand, shade, paper)}
        {iSolid(64, 186, 40, 14, 410, 424, sand, forest, paper)}

        {/* 2. Centered Two-Tier Travertine Drum Coffee Table (only height 25 -> Fireplace 100% open!) */}
        {iSolid(152, 122, 68, 46, 434, 453, forest, deep, sand)}
        {iSolid(148, 118, 76, 54, 424, 434, paper, shade, paper)}
        {/* Overlapping side marble tray & Brass Art Book on coffee table */}
        {iSolid(172, 134, 28, 22, 418, 424, brass, forest, sand)}

        {/* 3. Paired Sculpted Bouclé Barrel Armchairs angled open at Left-Front */}
        {iSolid(228, 52, 44, 42, 424, 453, sand, shade, paper)}
        {iSolid(232, 52, 36, 14, 406, 424, paper, forest, sand)}

        {/* 4. Subtle Brass Reading Floor Lamp angled over Right Chaise Arm (clean low architectural silhouette) */}
        <path
          stroke={brass}
          strokeWidth="1.8"
          d={iLine([52, 453, 72], [52, 368, 72], [72, 372, 88])}
        />
        <ellipse
          cx={iProj([72, 372, 88])[0]}
          cy={iProj([72, 372, 88])[1]}
          rx="8"
          ry="4.5"
          fill={brass}
          stroke={forest}
        />
      </g>

      {/* Warm Afternoon Sunbeam Washing Diagonally Across Designed Walls & Center Coffee Table */}
      <path
        data-daylight-beam="true"
        fill={brass}
        fillOpacity=".15"
        stroke="none"
        d={iPoly([354, 204, 60], [354, 453, 148], [130, 453, 198], [150, 196, 125])}
      />
    </svg>
  );
}
