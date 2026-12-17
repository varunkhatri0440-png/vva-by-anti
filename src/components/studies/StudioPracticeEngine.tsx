import {
  isoProject,
  isoVolume,
  polyPath,
  repeatSvg,
  STUDY_INK,
  type Point3,
} from "./projection";

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;

const CX = 560;
const CY = 310;

function sIso(pt: Point3): string {
  const scaled: Point3 = [pt[0] * 0.74, pt[1] * 0.74, pt[2] * 0.74];
  return isoProject(scaled, CX, CY);
}

function sPoly(pts: readonly Point3[], close = true): string {
  return polyPath(pts, sIso, close);
}

function sVol(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  fills: { top: string; left: string; right: string },
) {
  const s: Point3 = [x * 0.74, y * 0.74, z * 0.74];
  return isoVolume(
    s[0],
    s[1],
    s[2],
    w * 0.74,
    h * 0.74,
    d * 0.74,
    fills,
    undefined,
    CX,
    CY,
  );
}

/**
 * Tri-Discipline Integrated Studio Practice Model (`viewBox="0 0 1120 680"`):
 * Visually decomposes VVA Interiors & Architects into its 3 aligned disciplines:
 * - 03 Construction: Deep RCC foundation grid, stepped plinth, structural columns & MEP loop
 * - 02 Architecture: Double-height glass curtain atrium, courtyard water court & overhang canopy
 * - 01 Interior Design: Fluted walnut partitioning, portal arch wall, chandelier halo & living salon
 * Scroll locks viewport and seamlessly converges all 3 layers onto one unified residence.
 */
export function StudioPracticeEngine({ className = "" }: { className?: string }) {
  // Discipline 03: Construction Foundation Slab & Stepped Footing Anchors
  const foundationSlab = sVol(-155, -36, -125, 310, 22, 250, {
    top: sand,
    left: shade,
    right: forest,
  });
  const footing1 = sVol(-138, -44, 100, 26, 8, 26, {
    top: paper,
    left: shade,
    right: deep,
  });
  const footing2 = sVol(128, -44, 100, 26, 8, 26, {
    top: paper,
    left: shade,
    right: deep,
  });
  const footing3 = sVol(128, -44, -122, 26, 8, 26, {
    top: paper,
    left: shade,
    right: deep,
  });

  // Discipline 02: Architecture Core Structure, Studio Wing, Upper Pavilion & Overhang Roof
  const groundMass = sVol(-130, -14, -98, 184, 108, 190, {
    top: paper,
    left: shade,
    right: sand,
  });
  const studioMass = sVol(64, -14, -74, 88, 82, 120, {
    top: paper,
    left: sand,
    right: shade,
  });
  const upperMass = sVol(-106, 94, -80, 174, 90, 152, {
    top: sand,
    left: paper,
    right: shade,
  });
  const canopyMass = sVol(-148, 184, -118, 266, 18, 224, {
    top: paper,
    left: forest,
    right: sand,
  });

  // Discipline 01: Interior Design Spatial Finishings (Arched feature wall, fluted divider, salon sofa & table)
  const archWall = sVol(-122, -14, 72, 142, 102, 14, {
    top: sand,
    left: paper,
    right: deep,
  });
  const fluteDivider = sVol(34, -14, -22, 12, 100, 94, {
    top: brass,
    left: forest,
    right: deep,
  });
  const sofaSpine = sVol(-84, -14, -60, 88, 24, 34, {
    top: sand,
    left: paper,
    right: shade,
  });
  const coffeeDrum = sVol(-42, -14, -6, 36, 14, 28, {
    top: paper,
    left: shade,
    right: forest,
  });

  return (
    <svg
      className={`residence studio-practice-engine ${className}`}
      viewBox="0 0 1120 680"
      fill="none"
      stroke={forest}
      strokeWidth="1.05"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* =====================================================================
          1. COMPASS DIAL BASE & 120-DEGREE STUDIO TRIANGULATION AXES
      ===================================================================== */}
      <g stroke={brass}>
        <circle
          cx={CX}
          cy={CY - 12}
          r="204"
          fill={brass}
          fillOpacity=".06"
          strokeWidth=".85"
        />
        <g transform={`translate(${CX}, ${CY - 12})`}>
          <g data-disc-compass="true" style={{ transformOrigin: "0px 0px" }}>
            <circle
              cx="0"
              cy="0"
              r="236"
              strokeWidth=".65"
              strokeDasharray="4 6"
              opacity=".68"
            />
            <path d="M-254 0H254M0 -252V252" opacity=".45" strokeWidth=".7" />
            <path d="M-12 236h24M-12 -236h24M-236 -12v24M236 -12v24" strokeWidth="1.15" />
            <path
              strokeWidth=".7"
              opacity=".55"
              d={repeatSvg(24, (i) => {
                const rad = (i * Math.PI * 2) / 24;
                return `M${(Math.cos(rad) * 196).toFixed(1)} ${(Math.sin(rad) * 196).toFixed(1)}L${(Math.cos(rad) * 206).toFixed(1)} ${(Math.sin(rad) * 206).toFixed(1)}`;
              })}
            />
          </g>
        </g>

        {/* Bottom Studio Measure Rule */}
        <path strokeWidth=".9" d="M160 598H960M176 588v20M560 588v20M944 588v20" />
        <path
          strokeWidth=".65"
          d={repeatSvg(76, (i) => `M${176 + i * 10} 598v${i % 5 === 0 ? 5 : 2.5}`)}
        />
      </g>

      {/* =====================================================================
          2. PLUMB ALIGNMENT & CONVERGENCE GUIDES (DRAWN VIA DRAWSVG)
      ===================================================================== */}
      <g data-disc-guides="true" stroke={brass} strokeWidth=".85" strokeDasharray="4 4">
        <path data-disc-draw="true" d="M276 140L440 245M844 452L680 347M560 44V570" />
        <path
          data-disc-draw="true"
          d={
            sPoly(
              [
                [-130, -36, 92],
                [-130, 200, 92],
              ],
              false,
            ) +
            sPoly(
              [
                [54, -36, 92],
                [54, 200, 92],
              ],
              false,
            ) +
            sPoly(
              [
                [152, -36, -74],
                [152, 180, -74],
              ],
              false,
            )
          }
        />
      </g>

      {/* =====================================================================
          3. DISCIPLINE 03: CONSTRUCTION — FOUNDATION, FOOTINGS & CONCEALED MEP
      ===================================================================== */}
      <g data-disc-construction="true">
        {/* Stepped Pier Footings */}
        {[footing1, footing2, footing3].map((f, idx) => (
          <g key={idx}>
            <path fill={paper} d={f.topD} />
            <path fill={shade} d={f.leftD} />
            <path fill={deep} d={f.rightD} />
          </g>
        ))}

        {/* Reinforced Raft Plinth Slab & Ground Rebar Grid */}
        <path fill={sand} d={foundationSlab.topD} />
        <path fill={shade} d={foundationSlab.leftD} />
        <path fill={forest} d={foundationSlab.rightD} />
        <path
          stroke={brass}
          strokeWidth=".8"
          opacity=".68"
          d={repeatSvg(6, (i) =>
            sPoly(
              [
                [-130 + i * 48, -13, -104],
                [-130 + i * 48, -13, 104],
              ],
              false,
            ),
          )}
        />

        {/* Hydro-Tested Concealed Brass MEP Conduit Spine & Structural Pilotis Base */}
        <path
          stroke={brass}
          strokeWidth="1.9"
          d={sPoly(
            [
              [-96, -12, -52],
              [104, -12, -52],
              [104, -12, 68],
              [-48, -12, 68],
            ],
            false,
          )}
        />
        {(
          [
            [-126, 88],
            [50, 88],
            [68, 44],
            [144, -70],
          ] as const
        ).map(([cx, cz], idx) => (
          <path
            key={idx}
            stroke={forest}
            strokeWidth="2.4"
            d={sPoly(
              [
                [cx, -14, cz],
                [cx, 54, cz],
              ],
              false,
            )}
          />
        ))}
      </g>

      {/* =====================================================================
          4. DISCIPLINE 02: ARCHITECTURE — MASSING, GLASS BAY, POOL & OVERHANG ROOF
      ===================================================================== */}
      <g data-disc-architecture="true">
        {/* Reflecting Water Court Basin on East Deck */}
        <path
          fill={deep}
          fillOpacity=".18"
          stroke={brass}
          strokeWidth="1.15"
          d={sPoly([
            [64, -13, 52],
            [150, -13, 52],
            [150, -13, 118],
            [64, -13, 118],
          ])}
        />

        {/* Ground Envelope + Glazed Double-Height Facade & Garden Studio Wing */}
        <path fill={paper} d={groundMass.topD} />
        <path fill={shade} d={groundMass.leftD} />
        <path fill={sand} d={groundMass.rightD} />
        <path
          fill={forest}
          fillOpacity=".82"
          d={sPoly([
            [-96, -4, -98],
            [36, -4, -98],
            [36, 84, -98],
            [-96, 84, -98],
          ])}
        />
        <path
          stroke={brass}
          strokeWidth="1.05"
          d={repeatSvg(5, (i) =>
            sPoly(
              [
                [-72 + i * 24, -4, -98],
                [-72 + i * 24, 84, -98],
              ],
              false,
            ),
          )}
        />

        <path fill={paper} d={studioMass.topD} />
        <path fill={sand} d={studioMass.leftD} />
        <path fill={shade} d={studioMass.rightD} />

        {/* Cantilevered Upper Suite & Glass Railings */}
        <path fill={sand} d={upperMass.topD} />
        <path fill={paper} d={upperMass.leftD} />
        <path fill={shade} d={upperMass.rightD} />
        <path
          fill={forest}
          fillOpacity=".24"
          stroke={brass}
          strokeWidth="1"
          d={repeatSvg(6, (i) =>
            sPoly(
              [
                [-90 + i * 24, 104, -80],
                [-90 + i * 24, 174, -80],
              ],
              false,
            ),
          )}
        />

        {/* Iconic Cantilevered Dark-Forest & Sand Canopy Roof + Skylight Clerestory */}
        <path fill={paper} d={canopyMass.topD} />
        <path fill={forest} d={canopyMass.leftD} />
        <path fill={sand} d={canopyMass.rightD} />
        <path
          fill={brass}
          fillOpacity=".26"
          stroke={brass}
          strokeWidth="1.3"
          d={sPoly([
            [-68, 203, -48],
            [42, 203, -48],
            [42, 203, 42],
            [-68, 203, 42],
          ])}
        />
      </g>

      {/* =====================================================================
          5. DISCIPLINE 01: INTERIOR DESIGN — MILLWORK, FLUTES, SALON & LUMINAIRE
      ===================================================================== */}
      <g data-disc-interiors="true">
        {/* Internal Archway Gallery Wall + Concentric VVA Brass Portal */}
        <path fill={sand} d={archWall.topD} />
        <path fill={paper} d={archWall.leftD} />
        <path fill={deep} d={archWall.rightD} />
        <path
          fill={forest}
          fillOpacity=".92"
          stroke={brass}
          strokeWidth="1.2"
          d={sPoly([
            [-74, 82, 71],
            [-32, 82, 71],
            [-32, 4, 71],
            [-74, 4, 71],
          ])}
        />

        {/* Floor-to-Ceiling Fluted Timber Divider Screen */}
        <path fill={brass} d={fluteDivider.topD} />
        <path fill={forest} d={fluteDivider.leftD} />
        <path fill={deep} d={fluteDivider.rightD} />
        <path
          stroke={paper}
          strokeWidth=".75"
          d={repeatSvg(6, (i) =>
            sPoly(
              [
                [34, -8, -14 + i * 14],
                [34, 80, -14 + i * 14],
              ],
              false,
            ),
          )}
        />

        {/* Low Bouclé Living Salon Sofa & Travertine Drum Coffee Table */}
        <path fill={sand} d={sofaSpine.topD} />
        <path fill={paper} d={sofaSpine.leftD} />
        <path fill={shade} d={sofaSpine.rightD} />
        <path fill={paper} d={coffeeDrum.topD} />
        <path fill={shade} d={coffeeDrum.leftD} />
        <path fill={forest} d={coffeeDrum.rightD} />

        {/* Brass Halo Chandelier poised over Center Salon Axis */}
        <line
          x1={sIso([-20, 88, 0]).split(",")[0]}
          y1={sIso([-20, 88, 0]).split(",")[1]}
          x2={sIso([-20, 54, 0]).split(",")[0]}
          y2={sIso([-20, 54, 0]).split(",")[1]}
          stroke={brass}
          strokeWidth="1.3"
        />
        <ellipse
          cx={sIso([-20, 54, 0]).split(",")[0]}
          cy={sIso([-20, 54, 0]).split(",")[1]}
          rx="20"
          ry="6"
          fill={brass}
          fillOpacity=".24"
          stroke={brass}
          strokeWidth="1.3"
        />
      </g>

      {/* =====================================================================
          6. UNIFIED PRACTICE CALLOUTS & GOLDEN ARCHITECTURAL WASH (ACT IV)
      ===================================================================== */}
      <path
        data-disc-sunlight="true"
        fill={brass}
        fillOpacity=".15"
        stroke="none"
        d={sPoly([
          [-68, 198, -48],
          [42, 198, -48],
          [115, -13, 94],
          [64, -13, 94],
        ])}
      />

      <g
        data-disc-callouts="true"
        fill={forest}
        stroke="none"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.16em"
      >
        {/* Top Left Discipline Tag */}
        <line x1="170" y1="108" x2="292" y2="108" stroke={brass} strokeWidth=".9" />
        <circle cx="292" cy="108" r="3" fill={brass} />
        <text x="164" y="102" textAnchor="start">
          01 • INTERIOR DESIGN
        </text>
        <text x="164" y="124" fontSize="8.5" fontWeight="400" opacity=".75">
          MILLWORK, FINISHES &amp; LIGHT
        </text>

        {/* Top Right Architecture Tag */}
        <line x1="818" y1="184" x2="948" y2="184" stroke={brass} strokeWidth=".9" />
        <circle cx="818" cy="184" r="3" fill={brass} />
        <text x="954" y="178" textAnchor="end">
          02 • ARCHITECTURE
        </text>
        <text
          x="954"
          y="200"
          textAnchor="end"
          fontSize="8.5"
          fontWeight="400"
          opacity=".75"
        >
          CLIMATE, MASSING &amp; PLANNING
        </text>

        {/* Bottom Right Construction Tag */}
        <line x1="782" y1="504" x2="948" y2="504" stroke={brass} strokeWidth=".9" />
        <circle cx="782" cy="504" r="3" fill={brass} />
        <text x="954" y="498" textAnchor="end">
          03 • CONSTRUCTION
        </text>
        <text
          x="954"
          y="520"
          textAnchor="end"
          fontSize="8.5"
          fontWeight="400"
          opacity=".75"
        >
          RCC STRUCTURE, MEP &amp; STEWARDSHIP
        </text>
      </g>
    </svg>
  );
}
