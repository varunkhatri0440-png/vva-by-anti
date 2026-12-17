import {
  isoProject,
  isoVolume,
  polyPath,
  repeatSvg,
  STUDY_INK,
  type Point3,
} from "./projection";

const { brass } = STUDY_INK;
const darkWall = "color-mix(in srgb, white 11%, var(--color-forest))";
const midWall = "color-mix(in srgb, white 21%, var(--color-forest))";
const roofWash = "color-mix(in srgb, white 17%, var(--color-forest))";
const glassWash = "color-mix(in srgb, white 7%, var(--color-forest))";
const ivory = "rgba(255,255,255,0.92)";
const warmWhite = "var(--color-beige)";

function aIso(pt: Point3): string {
  const scaled: Point3 = [pt[0] * 0.86, pt[1] * 0.86, pt[2] * 0.86];
  return isoProject(scaled, 490, 408);
}

function aPoly(pts: readonly Point3[], close = true): string {
  return polyPath(pts, aIso, close);
}

function aVol(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  fills: { top: string; left: string; right: string },
) {
  const s: Point3 = [x * 0.86, y * 0.86, z * 0.86];
  return isoVolume(
    s[0],
    s[1],
    s[2],
    w * 0.86,
    h * 0.86,
    d * 0.86,
    fills,
    undefined,
    490,
    408,
  );
}

/**
 * Scroll-Interactive Masterplanning & Climate Section Study (`viewBox="0 0 1120 680"` on Forest):
 * - Drawn 2D spatial blueprint floorplan extruded live into a multi-wing cantilevered pavilion
 * - Architectural plumb guide lines connecting floorplan axes directly to upper structural volumes
 * - Heliodon circular solar path sweeping passive shading louvers, courtyard water court & sunlight shafts
 */
export function ArchitectureMasterplan({ className = "" }: { className?: string }) {
  const plinth = aVol(-180, -36, -150, 360, 22, 300, {
    top: roofWash,
    left: darkWall,
    right: midWall,
  });
  const groundMain = aVol(-138, -14, -108, 198, 114, 204, {
    top: roofWash,
    left: darkWall,
    right: midWall,
  });
  const glassBay = aVol(-72, -14, -108, 110, 102, 16, {
    top: roofWash,
    left: glassWash,
    right: glassWash,
  });
  const studioWing = aVol(68, -14, -84, 96, 86, 134, {
    top: roofWash,
    left: midWall,
    right: darkWall,
  });
  const upperSuite = aVol(-112, 100, -88, 184, 96, 164, {
    top: roofWash,
    left: darkWall,
    right: midWall,
  });
  const roofCanopy = aVol(-158, 196, -128, 286, 20, 244, {
    top: midWall,
    left: darkWall,
    right: roofWash,
  });

  // Key blueprint plan-to-volume extrusion plumb corners
  const plumbPts: readonly [number, number][] = [
    [-138, 96],
    [60, 96],
    [164, -84],
    [72, 76],
  ];

  // Heliodon Solar Arc anchored cleanly in upper right sky (`cx=850, cy=204, r=128`)
  const helioCx = 850;
  const helioCy = 204;

  // Compute elevation callout leader coordinates cleanly via aIso
  const [roofLabelX, roofLabelY] = aIso([-158, 216, -128]).split(",").map(Number);
  const [waterLabelX, waterLabelY] = aIso([112, -12, 116]).split(",").map(Number);
  const [cantLabelX, cantLabelY] = aIso([72, 132, 76]).split(",").map(Number);

  return (
    <svg
      className={`residence architecture-masterplan ${className}`}
      viewBox="0 0 1120 680"
      fill="none"
      stroke={ivory}
      strokeWidth="1.05"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* =====================================================================
          1. SITE DATUM PERIMETER GRID, SCALE RULER & HELIODON TRACK BASE
      ===================================================================== */}
      <g stroke={brass} opacity=".52" strokeWidth=".75">
        <path
          d={
            repeatSvg(9, (i) =>
              aPoly(
                [
                  [-215, -38, -175 + i * 44],
                  [215, -38, -175 + i * 44],
                ],
                false,
              ),
            ) +
            repeatSvg(11, (i) =>
              aPoly(
                [
                  [-215 + i * 43, -38, -175],
                  [-215 + i * 43, -38, 175],
                ],
                false,
              ),
            )
          }
        />
        {/* Scale Bar Datum Ruler */}
        <path strokeWidth=".9" d="M140 612H890M152 602v20M490 602v20M878 602v20" />
        <path
          strokeWidth=".65"
          d={repeatSvg(72, (i) => `M${152 + i * 10} 612v${i % 5 === 0 ? 5.5 : 2.5}`)}
        />
        {/* Base Heliodon Compass Axes & Dashed Equinox Ring */}
        <circle
          cx={helioCx}
          cy={helioCy}
          r="142"
          strokeWidth=".55"
          strokeDasharray="4 5"
          opacity=".55"
        />
        <path
          d={`M${helioCx - 156} ${helioCy}H${helioCx + 156}M${helioCx} ${helioCy - 154}V${helioCy + 28}`}
        />
        <path d={`M${helioCx} ${helioCy - 142}l7 14h-14z`} fill={brass} stroke="none" />
      </g>

      {/* =====================================================================
          2. ARCHITECTURAL SITE PLINTH, WATER COURT & 2D FLOORPLAN BLUEPRINT (ARRIVAL VISIBLE)
      ===================================================================== */}
      <g data-arch-plinth="true">
        <path fill={roofWash} d={plinth.topD} />
        <path fill={darkWall} d={plinth.leftD} />
        <path fill={midWall} d={plinth.rightD} />

        {/* Reflecting Water Court Basin recessed in Plinth */}
        <path
          fill={glassWash}
          stroke={brass}
          strokeWidth="1.25"
          d={aPoly([
            [72, -13, 56],
            [162, -13, 56],
            [162, -13, 128],
            [72, -13, 128],
          ])}
        />
        {/* Crisp architectural stepped entry terraces on South axis */}
        {[0, 1, 2].map((step) => (
          <path
            key={step}
            stroke={ivory}
            strokeWidth=".85"
            d={aPoly(
              [
                [-142 - step * 10, -14 - step * 7, -38],
                [-142 - step * 10, -14 - step * 7, 36],
              ],
              false,
            )}
          />
        ))}
      </g>

      {/* Crisp 2D Masterplan Blueprint Footprint drawn on Site Plinth (Always visible as base drafting plan!) */}
      <g data-arch-plan="true" stroke={ivory} strokeWidth=".9" opacity=".88">
        {/* Main Villa Wing Plan Wall Footprints */}
        <path
          stroke={brass}
          strokeWidth="1.05"
          d={aPoly([
            [-138, -13, -108],
            [60, -13, -108],
            [60, -13, 96],
            [-138, -13, 96],
          ])}
        />
        {/* Internal Room Partitioning Grid */}
        <path
          strokeDasharray="4 3"
          d={
            aPoly(
              [
                [-40, -13, -108],
                [-40, -13, 96],
              ],
              false,
            ) +
            aPoly(
              [
                [-138, -13, -8],
                [60, -13, -8],
              ],
              false,
            ) +
            aPoly(
              [
                [68, -13, -84],
                [164, -13, -84],
                [164, -13, 50],
                [68, -13, 50],
              ],
              true,
            )
          }
        />
        {/* Structural Column Axis Nodes */}
        {([-138, -40, 60] as const).map((cx) =>
          ([-108, -8, 96] as const).map((cz) => {
            const [nx, ny] = aIso([cx, -13, cz]).split(",").map(Number);
            return (
              <circle
                key={`${cx}_${cz}`}
                cx={nx}
                cy={ny}
                r="2.6"
                fill={brass}
                stroke="none"
              />
            );
          }),
        )}
      </g>

      {/* =====================================================================
          3. ACT II (SCROLL): TOPOGRAPHIC SITE CONTOURS, BREEZE FLOW & EXTRUSION PLUMB LINES
      ===================================================================== */}
      <g data-arch-contours="true">
        {/* Organic Stepped Topographic Site Elevation Contours surrounding the Villa Plot */}
        <path
          data-arch-draw="contours"
          stroke={brass}
          strokeWidth=".9"
          opacity=".75"
          d={
            aPoly([
              [-205, -38, -165],
              [195, -38, -165],
              [195, -38, 165],
              [-205, -38, 165],
            ]) +
            aPoly([
              [-225, -40, -180],
              [210, -40, -140],
              [210, -40, 178],
              [-190, -40, 178],
            ])
          }
        />
        {/* Prevailing Cross-Ventilation Monsoon Wind Flow Streamlines */}
        <path
          data-arch-draw="contours"
          stroke={warmWhite}
          strokeWidth="1.2"
          opacity=".7"
          strokeDasharray="6 4"
          d={
            aPoly(
              [
                [-260, 28, 70],
                [-140, 28, 30],
                [85, 28, 78],
                [195, 28, 96],
              ],
              false,
            ) +
            aPoly(
              [
                [-245, 52, 115],
                [-120, 52, 74],
                [95, 52, 116],
              ],
              false,
            )
          }
        />
      </g>

      {/* Vertical Plumb Alignment Guides Shooting Upward from Floorplan Axes */}
      <g data-arch-plumbs="true" stroke={brass} strokeWidth=".85" strokeDasharray="4 4">
        {plumbPts.map(([px, pz], idx) => (
          <path
            key={idx}
            data-arch-draw="plumbs"
            d={aPoly(
              [
                [px, -14, pz],
                [px, 224, pz],
              ],
              false,
            )}
          />
        ))}
      </g>

      {/* =====================================================================
          4. ACT III (SCROLL): MASSING VOLUMES EXTRUDE VERTICALLY FROM FLOORPLAN
      ===================================================================== */}
      {/* Ground Pavilion, Curtain Atrium Glazing, Studio Pavilion & Floating Exterior Stair */}
      <g data-arch-ground="true" data-pre-hide="arch-stage">
        <path fill={roofWash} d={groundMain.topD} />
        <path fill={darkWall} d={groundMain.leftD} />
        <path fill={midWall} d={groundMain.rightD} />

        {/* Glazed Two-Story Double-Height Atrium Curtain Bay + Glass Mullions */}
        <path fill={glassWash} d={glassBay.leftD} />
        <path fill={glassWash} d={glassBay.rightD} />
        <path
          stroke={ivory}
          strokeWidth="1.2"
          d={repeatSvg(6, (i) =>
            aPoly(
              [
                [-72 + i * 22, -14, -108],
                [-72 + i * 22, 88, -108],
              ],
              false,
            ),
          )}
        />
        <path
          stroke={brass}
          strokeWidth="1.1"
          opacity=".65"
          d={repeatSvg(5, (i) =>
            aPoly(
              [
                [-62 + i * 20, 62, -108],
                [-40 + i * 20, 26, -108],
              ],
              false,
            ),
          )}
        />

        {/* Connected Courtyard Garden Studio Pavilion */}
        <path fill={roofWash} d={studioWing.topD} />
        <path fill={midWall} d={studioWing.leftD} />
        <path fill={darkWall} d={studioWing.rightD} />
        <path
          stroke={brass}
          strokeWidth=".9"
          d={repeatSvg(5, (i) =>
            aPoly(
              [
                [76 + i * 18, 0, -84],
                [76 + i * 18, 70, -84],
              ],
              false,
            ),
          )}
        />

        {/* Cantilevered Floating External Stair climbing alongside Garden Wing */}
        {Array.from({ length: 6 }, (_, i) => {
          const tread = aVol(52, -4 + i * 16, 48 + i * 10, 26, 6, 12, {
            top: ivory,
            left: midWall,
            right: darkWall,
          });
          return (
            <g key={i}>
              <path fill={ivory} fillOpacity=".9" d={tread.topD} />
              <path fill={darkWall} d={tread.leftD} />
            </g>
          );
        })}

        {/* Slim Courtyard Structural Pilotis Supporting Cantilever */}
        {(
          [
            [-132, 92],
            [54, 92],
            [68, 46],
          ] as const
        ).map(([cx, cz], idx) => (
          <path
            key={idx}
            stroke={brass}
            strokeWidth="2.1"
            d={aPoly(
              [
                [cx, -14, cz],
                [cx, 102, cz],
              ],
              false,
            )}
          />
        ))}
      </g>

      {/* Cantilevered Upper Private Pavilion + Wrap-Around Glass Terrace Balustrade */}
      <g data-arch-upper="true" data-pre-hide="arch-stage">
        <path fill={roofWash} d={upperSuite.topD} />
        <path fill={darkWall} d={upperSuite.leftD} />
        <path fill={midWall} d={upperSuite.rightD} />
        {/* Upper Glass Strip Mullions & Balcony Railing Guard */}
        <path
          stroke={ivory}
          strokeWidth=".9"
          d={repeatSvg(7, (i) =>
            aPoly(
              [
                [-100 + i * 24, 112, -88],
                [-100 + i * 24, 186, -88],
              ],
              false,
            ),
          )}
        />
        <path
          fill={ivory}
          fillOpacity=".18"
          stroke={ivory}
          strokeWidth="1.25"
          d={aPoly([
            [58, 100, -86],
            [156, 100, -86],
            [156, 134, -86],
            [58, 134, -86],
          ])}
        />
      </g>

      {/* Overhanging Architectural Roof Canopy + Central Skylight Aperture + Brise-Soleil Shading Fins */}
      <g data-arch-canopy="true" data-pre-hide="arch-stage">
        {/* Soft passive architectural shading shadow tucked directly beneath the roof overhang */}
        <path
          data-passive-shadow="true"
          fill="#0d261c"
          fillOpacity=".48"
          stroke="none"
          d={aPoly([
            [-148, 194, -118],
            [122, 194, -118],
            [122, 194, 112],
            [-148, 194, 112],
          ])}
        />
        <path fill={midWall} d={roofCanopy.topD} />
        <path fill={darkWall} d={roofCanopy.leftD} />
        <path fill={roofWash} d={roofCanopy.rightD} />

        {/* Central Recessed Atrium Skylight Aperture */}
        <path
          fill={brass}
          fillOpacity=".22"
          stroke={brass}
          strokeWidth="1.4"
          d={aPoly([
            [-74, 217, -54],
            [38, 217, -54],
            [38, 217, 44],
            [-74, 217, 44],
          ])}
        />
        <path
          stroke={ivory}
          strokeWidth=".85"
          d={repeatSvg(4, (i) =>
            aPoly(
              [
                [-54 + i * 24, 217, -54],
                [-54 + i * 24, 217, 44],
              ],
              false,
            ),
          )}
        />

        {/* Projected Vertical Timber/Aluminum Solar Brise-Soleil Louver Fins on Eaves */}
        <path
          stroke={brass}
          strokeWidth="1.35"
          d={repeatSvg(13, (i) =>
            aPoly(
              [
                [-140 + i * 21, 174, -128],
                [-140 + i * 21, 196, -128],
              ],
              false,
            ),
          )}
        />
      </g>

      {/* =====================================================================
          5. ACT IV (SCROLL): HELIODON SOLAR ARC, ROTATING SUN ORB, RAYS & ANNOTATIONS
      ===================================================================== */}
      {/* Heliodon Semi-Circular Sky Track & Traveling Solar Orb (`rotation` around (0,0) = 0px drift) */}
      <g transform={`translate(${helioCx}, ${helioCy})`}>
        <path
          data-arch-draw="sun"
          stroke={brass}
          strokeWidth="1.65"
          d="M-128 0A128 128 0 0 1 128 0"
        />
        <g data-heliodon-rotor="true" style={{ transformOrigin: "0px 0px" }}>
          <line
            x1="0"
            y1="-128"
            x2="0"
            y2="-92"
            stroke={brass}
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <circle cx="0" cy="-128" r="14" fill={brass} fillOpacity=".22" stroke="none" />
          <circle
            cx="0"
            cy="-128"
            r="6.5"
            fill={brass}
            stroke={ivory}
            strokeWidth="1.2"
          />
        </g>
      </g>

      {/* Golden Zenith Daylight Beam pouring through Atrium Skylight & Annotations */}
      <g data-arch-climate="true" data-pre-hide="arch-stage">
        <path
          data-sun-beam="true"
          fill={brass}
          fillOpacity=".15"
          stroke="none"
          d={aPoly([
            [-74, 214, -54],
            [38, 214, -54],
            [115, -13, 98],
            [72, -13, 98],
          ])}
        />

        {/* Subtle Architectural Climate & Dimension Callouts (Crisp Beige/Ivory per WCAG Contrast) */}
        <g stroke={brass} strokeWidth=".9">
          <path
            d={`M${roofLabelX} ${roofLabelY}L${(roofLabelX ?? 300) - 34} ${(roofLabelY ?? 150) - 24}H${(roofLabelX ?? 300) - 115}`}
          />
          <path
            d={`M${cantLabelX} ${cantLabelY}L${(cantLabelX ?? 600) + 40} ${(cantLabelY ?? 300) - 22}H${(cantLabelX ?? 600) + 130}`}
          />
          <path
            d={`M${waterLabelX} ${waterLabelY}L${(waterLabelX ?? 600) + 38} ${(waterLabelY ?? 450) + 18}H${(waterLabelX ?? 600) + 128}`}
          />
        </g>
        <g
          fill={warmWhite}
          stroke="none"
          fontSize="10"
          fontWeight="500"
          letterSpacing="0.16em"
        >
          <text
            x={(roofLabelX ?? 300) - 118}
            y={(roofLabelY ?? 150) - 31}
            textAnchor="end"
          >
            +7.4M SKYLIGHT CANOPY
          </text>
          <text x={(cantLabelX ?? 600) + 136} y={(cantLabelY ?? 300) - 19}>
            SOLAR BRISE-SOLEIL
          </text>
          <text x={(waterLabelX ?? 600) + 134} y={(waterLabelY ?? 450) + 21}>
            REFLECTING COURT
          </text>
          <text x={helioCx} y={helioCy + 22} textAnchor="middle">
            HELIODON SUN PATH
          </text>
        </g>
      </g>
    </svg>
  );
}
