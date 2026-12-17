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

/** Architectural planimetric landscape tree canopy symbol rendered cleanly in brass & ivory. */
function archTree(cx: number, cy: number, cz: number, r: number) {
  const [px, py] = aIso([cx, cy, cz]).split(",").map(Number);
  if (px === undefined || py === undefined) return null;
  return (
    <g stroke={brass} strokeWidth=".85" opacity=".78">
      <circle
        cx={px}
        cy={py}
        r={r}
        fill="color-mix(in srgb, white 6%, var(--color-forest))"
      />
      <circle
        cx={px}
        cy={py}
        r={r * 0.62}
        strokeDasharray="3 3"
        stroke={ivory}
        opacity=".5"
      />
      <circle cx={px} cy={py} r={2} fill={brass} stroke="none" />
      <path
        stroke={brass}
        strokeWidth=".65"
        d={`M${px - r * 0.7} ${py}L${px + r * 0.7} ${py}M${px} ${py - r * 0.7}L${px} ${py + r * 0.7}`}
      />
    </g>
  );
}

/**
 * Expert Architectural Masterplan, Section Extrusion & Heliodon Climate Stage (`1120x680` on Forest):
 * - Arrives with calibrated 2D floorplan blueprint, section elevation ticks & water court basin
 * - Scroll draws topographic contours, cross-ventilation flow, plinth trees & vertical plumb lines
 * - Extrudes double-height glazed atrium, interior floor slab lines, floating stair & upper pavilion
 * - Seats cantilevered skylight canopy & 13 solar brise-soleil fins under an active orbiting
 *   Heliodon Sun Orb that sweeps its courtyard daylight patch and grows protective eave shading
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

  // Stepping stone basalt pads crossing the Reflecting Water Court
  const stone1 = aVol(88, -13, 80, 22, 4, 24, {
    top: ivory,
    left: darkWall,
    right: midWall,
  });
  const stone2 = aVol(122, -13, 80, 22, 4, 24, {
    top: ivory,
    left: darkWall,
    right: midWall,
  });

  const plumbPts: readonly [number, number][] = [
    [-138, 96],
    [60, 96],
    [164, -84],
    [72, 76],
  ];

  const helioCx = 850;
  const helioCy = 204;

  // Precision non-colliding elevation callout anchors
  const [roofLx, roofLy] = aIso([-158, 216, -128]).split(",").map(Number);
  const [eaveLx, eaveLy] = aIso([124, 194, -110]).split(",").map(Number);
  const [waterLx, waterLy] = aIso([162, -13, 128]).split(",").map(Number);

  // Elevation benchmark bar coordinates
  const [elBaseX, elBaseY] = aIso([-222, -14, 152]).split(",").map(Number);
  const [elMidX, elMidY] = aIso([-222, 100, 152]).split(",").map(Number);
  const [elTopX, elTopY] = aIso([-222, 216, 152]).split(",").map(Number);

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
          1. SITE DATUM PERIMETER GRID, ELEVATION SCALE & HELIODON COMPASS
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
        <path strokeWidth=".9" d="M140 612H890M152 602v20M490 602v20M878 602v20" />
        <path
          strokeWidth=".65"
          d={repeatSvg(72, (i) => `M${152 + i * 10} 612v${i % 5 === 0 ? 5.5 : 2.5}`)}
        />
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

        {/* Subtle Architectural Section A-A Cut Axis across Plinth */}
        <path
          strokeDasharray="10 4 2 4"
          d={aPoly(
            [
              [-212, -13, 0],
              [210, -13, 0],
            ],
            false,
          )}
        />
      </g>

      {/* Crisp Left Vertical Architectural Datum Ruler (+0.0m / +3.9m / +7.4m) */}
      <g
        data-arch-elevations="true"
        data-pre-hide="arch-stage"
        stroke={brass}
        strokeWidth=".85"
      >
        <line x1={elBaseX} y1={elBaseY} x2={elTopX} y2={elTopY} strokeDasharray="3 4" />
        <path
          d={`M${(elBaseX ?? 160) - 8} ${elBaseY}H${(elBaseX ?? 160) + 14}M${(elMidX ?? 160) - 8} ${elMidY}H${(elMidX ?? 160) + 14}M${(elTopX ?? 160) - 8} ${elTopY}H${(elTopX ?? 160) + 14}`}
        />
        <g
          fill={warmWhite}
          stroke="none"
          fontSize="10"
          fontWeight="500"
          letterSpacing="0.14em"
          textAnchor="end"
        >
          <text x={(elBaseX ?? 160) - 14} y={(elBaseY ?? 450) + 4}>
            +0.0M PLINTH
          </text>
          <text x={(elMidX ?? 160) - 14} y={(elMidY ?? 340) + 4}>
            +3.9M DECK
          </text>
          <text x={(elTopX ?? 160) - 14} y={(elTopY ?? 230) + 4}>
            +7.4M CANOPY
          </text>
        </g>
      </g>

      {/* =====================================================================
          2. SITE PLINTH, WATER COURT, STEPPING PADS & 2D BLUEPRINT FLOORPLAN
      ===================================================================== */}
      <g data-arch-plinth="true">
        <path fill={roofWash} d={plinth.topD} />
        <path fill={darkWall} d={plinth.leftD} />
        <path fill={midWall} d={plinth.rightD} />

        {/* Reflecting Water Court Basin + Floating Basalt Stepping Pads + Water Ripples */}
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
        <path fill={ivory} fillOpacity=".88" d={stone1.topD} />
        <path fill={darkWall} d={stone1.leftD} />
        <path fill={ivory} fillOpacity=".88" d={stone2.topD} />
        <path fill={darkWall} d={stone2.leftD} />
        <path
          stroke={brass}
          strokeWidth=".65"
          opacity=".65"
          d={
            aPoly(
              [
                [82, -13, 66],
                [148, -13, 66],
              ],
              false,
            ) +
            aPoly(
              [
                [88, -13, 114],
                [154, -13, 114],
              ],
              false,
            )
          }
        />

        {/* Stepped Entry Apron */}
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

      {/* Crisp 2D Blueprint Floorplan footprint */}
      <g data-arch-plan="true" stroke={ivory} strokeWidth=".9" opacity=".88">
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
            aPoly([
              [68, -13, -84],
              [164, -13, -84],
              [164, -13, 50],
              [68, -13, 50],
            ])
          }
        />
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
          3. ACT II (SCROLL): SITE CONTOURS, BREEZE FLOW, TREES & PLUMB AXES
      ===================================================================== */}
      <g data-arch-contours="true">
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
        {/* Monsoon Cross-Ventilation Airflow Arrows Entering Water Courtyard */}
        <path
          data-arch-draw="contours"
          stroke={warmWhite}
          strokeWidth="1.2"
          opacity=".72"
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
        {/* Planimetric Olive/Cypress Architectural Tree Canopies */}
        <g data-pre-hide="arch-stage" data-arch-trees="true">
          {archTree(-160, -12, 118, 22)}
          {archTree(145, -12, -114, 18)}
        </g>
      </g>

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
          4. ACT III (SCROLL): MASSING VOLUMES EXTRUDING FROM FLOORPLAN + INTERIOR GLOW
      ===================================================================== */}
      <g data-arch-ground="true" data-pre-hide="arch-stage">
        <path fill={roofWash} d={groundMain.topD} />
        <path fill={darkWall} d={groundMain.leftD} />
        <path fill={midWall} d={groundMain.rightD} />

        {/* Glazed Double-Height Living Atrium + Internal Floor Line & Warm Gallery Glow */}
        <path fill={glassWash} d={glassBay.leftD} />
        <path fill={glassWash} d={glassBay.rightD} />
        <path
          fill={brass}
          fillOpacity=".18"
          stroke="none"
          d={aPoly([
            [-68, 0, -107],
            [36, 0, -107],
            [36, 84, -107],
            [-68, 84, -107],
          ])}
        />
        {/* Internal Floor Datum + Crisp Curtain Mullions */}
        <path
          stroke={brass}
          strokeWidth=".9"
          opacity=".8"
          d={aPoly(
            [
              [-72, 46, -108],
              [38, 46, -108],
            ],
            false,
          )}
        />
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
          opacity=".6"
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

        {/* Garden Tea Studio Pavilion */}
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

        {/* Cantilevered Floating Exterior Stair Flight */}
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

        {/* Slim Courtyard Structural Pilotis */}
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

      {/* Cantilevered Upper Private Pavilion & Terrace Glass Guard */}
      <g data-arch-upper="true" data-pre-hide="arch-stage">
        <path fill={roofWash} d={upperSuite.topD} />
        <path fill={darkWall} d={upperSuite.leftD} />
        <path fill={midWall} d={upperSuite.rightD} />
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

      {/* Overhanging Roof Canopy, Central Skylight Aperture & 13 Solar Brise-Soleil Fins */}
      <g data-arch-canopy="true" data-pre-hide="arch-stage">
        <path
          data-passive-shadow="true"
          fill="#0a2017"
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

        {/* Central Atrium Skylight Coffer Opening */}
        <path
          fill={brass}
          fillOpacity=".24"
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

        {/* 13 Solar Brise-Soleil Louver Shading Fins Along Southern Overhang */}
        <path
          stroke={brass}
          strokeWidth="1.45"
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
          5. ACT IV (SCROLL): HELIODON SOLAR ARC, SWEEPING SUN-PATCH & ANNOTATIONS
      ===================================================================== */}
      <g transform={`translate(${helioCx}, ${helioCy})`}>
        <path
          data-arch-draw="sun"
          stroke={brass}
          strokeWidth="1.7"
          d="M-128 0A128 128 0 0 1 128 0"
        />
        <g data-heliodon-rotor="true" style={{ transformOrigin: "0px 0px" }}>
          <line
            x1="0"
            y1="-128"
            x2="0"
            y2="-88"
            stroke={brass}
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <circle cx="0" cy="-128" r="15" fill={brass} fillOpacity=".24" stroke="none" />
          <circle
            cx="0"
            cy="-128"
            r="6.5"
            fill={brass}
            stroke={ivory}
            strokeWidth="1.25"
          />
        </g>
      </g>

      {/* Moving Solar Floor Patch & Zenith Light Beam + Clear Architectural Labels */}
      <g data-arch-climate="true" data-pre-hide="arch-stage">
        <path
          data-sun-beam="true"
          fill={brass}
          fillOpacity=".14"
          stroke="none"
          d={aPoly([
            [-74, 214, -54],
            [38, 214, -54],
            [115, -13, 98],
            [72, -13, 98],
          ])}
        />
        {/* Live Translated Courtyard Sunlight Footprint linked to Heliodon Solar Angle */}
        <path
          data-sun-patch="true"
          fill={brass}
          fillOpacity=".26"
          stroke={brass}
          strokeWidth=".85"
          d={aPoly([
            [74, -12, 60],
            [118, -12, 60],
            [118, -12, 98],
            [74, -12, 98],
          ])}
        />

        {/* Non-Colliding Architectural Callout Leaders */}
        <g stroke={brass} strokeWidth=".9">
          <path
            d={`M${roofLx} ${roofLy}L${(roofLx ?? 300) - 34} ${(roofLy ?? 150) - 24}H${(roofLx ?? 300) - 115}`}
          />
          <path
            d={`M${eaveLx} ${eaveLy}L${(eaveLx ?? 664) + 52} ${(eaveLy ?? 247) + 12}H812`}
          />
          <path
            d={`M${waterLx} ${waterLy}L${(waterLx ?? 515) + 46} ${(waterLy ?? 526) + 22}H756`}
          />
        </g>
        <g
          fill={warmWhite}
          stroke="none"
          fontSize="10"
          fontWeight="500"
          letterSpacing="0.16em"
        >
          <text x={(roofLx ?? 300) - 118} y={(roofLy ?? 150) - 31} textAnchor="end">
            +7.4M SKYLIGHT CANOPY
          </text>
          <text x="818" y={(eaveLy ?? 247) + 16}>
            SOLAR BRISE-SOLEIL
          </text>
          <text x="762" y={(waterLy ?? 526) + 25}>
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
