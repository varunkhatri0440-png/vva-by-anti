import type { CSSProperties } from "react";
import {
  isoProject,
  isoVolume,
  polyPath,
  repeatSvg,
  STUDY_INK,
  type Point3,
} from "./projection";

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;

/** Multi-tier structural engineering cutaway for Construction Hub. */
export function ConstructionTectonicStudy({ className = "" }: { className?: string }) {
  const iso = (pt: Point3) => isoProject(pt, 415, 360);

  const footingSlab = isoVolume(-150, -78, -115, 300, 24, 220, {
    top: sand,
    left: shade,
    right: paper,
  });
  const masonryWallA = isoVolume(-128, -54, -95, 24, 108, 175, {
    top: paper,
    left: sand,
    right: shade,
  });
  const masonryWallB = isoVolume(-128, -54, -95, 240, 108, 22, {
    top: paper,
    left: shade,
    right: sand,
  });
  const midSlab = isoVolume(-142, 54, -108, 286, 22, 206, {
    top: paper,
    left: shade,
    right: sand,
  });
  const parapetSlab = isoVolume(-146, 168, -112, 294, 24, 214, {
    top: sand,
    left: shade,
    right: paper,
  });

  return (
    <svg
      data-study-canvas="true"
      className={`residence ${className}`}
      viewBox="0 0 860 620"
      fill="none"
      stroke={forest}
      strokeWidth="1.15"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Datum survey reference axes */}
      <g stroke={brass} strokeWidth=".8" opacity=".72">
        <path strokeDasharray="7 4 2 4" d="M68 124H780M68 292H780M68 468H780" />
        {/* Right-hand structural elevation tick scale */}
        <path d="M748 92V496M740 124h16M740 292h16M740 468h16" />
        <path d={repeatSvg(36, (i) => `M748 ${110 + i * 10}h${i % 5 === 0 ? 8 : 4}`)} />
      </g>

      {/* Vertical steel rebar / grid datum lines connecting exploded floors */}
      <g stroke={forest} strokeWidth=".7" strokeDasharray="3 4" opacity=".55">
        {(
          [
            [-128, -95],
            [110, -95],
            [-128, 78],
            [110, 78],
          ] as const
        ).map(([cx, cz], i) => (
          <path
            key={i}
            d={polyPath(
              [
                [cx, -105, cz],
                [cx, 232, cz],
              ],
              iso,
            )}
          />
        ))}
      </g>

      {/* Tier 1: Piles, Pedestals & Waterproofed Foundation Raft */}
      <g data-study-layer="true" data-dy="24" style={{ "--dy": "24px" } as CSSProperties}>
        {(
          [
            [-128, -95],
            [-10, -95],
            [108, -95],
            [-128, 78],
            [108, 78],
          ] as const
        ).map(([px, pz], idx) => {
          const pile = isoVolume(px - 10, -122, pz - 10, 22, 44, 22, {
            top: sand,
            left: deep,
            right: shade,
          });
          return (
            <g key={idx}>
              <path fill={deep} d={pile.leftD} />
              <path fill={shade} d={pile.rightD} />
              <path fill={sand} d={pile.topD} />
            </g>
          );
        })}
        <path fill={sand} d={footingSlab.topD} />
        <path fill={shade} d={footingSlab.leftD} />
        <path fill={paper} d={footingSlab.rightD} />
      </g>

      {/* Tier 2: RCC Column Matrix & Concealed MEP Conduit Core */}
      <g data-study-layer="true" data-dy="16" style={{ "--dy": "16px" } as CSSProperties}>
        {(
          [
            [-128, -95],
            [-10, -95],
            [108, -95],
            [-128, 78],
            [108, 78],
          ] as const
        ).map(([cx, cz], idx) => {
          const col = isoVolume(cx - 8, -52, cz - 8, 18, 108, 18, {
            top: paper,
            left: forest,
            right: deep,
          });
          return (
            <g key={idx}>
              <path fill={forest} d={col.leftD} />
              <path fill={deep} d={col.rightD} />
              <path fill={paper} d={col.topD} />
            </g>
          );
        })}
        {/* Hydro-tested MEP service loop highlighted in muted gold */}
        <path
          stroke={brass}
          strokeWidth="2.1"
          d={polyPath(
            [
              [-95, -40, 20],
              [65, -40, 20],
              [65, 38, 20],
              [65, 38, -68],
            ],
            iso,
          )}
        />
      </g>

      {/* Tier 3: Cavity Masonry & Intermediate Structural Deck */}
      <g
        data-study-layer="true"
        data-dy="-18"
        style={{ "--dy": "-18px" } as CSSProperties}
      >
        <path fill={paper} d={masonryWallA.topD} />
        <path fill={sand} d={masonryWallA.leftD} />
        <path fill={shade} d={masonryWallA.rightD} />
        <path fill={paper} d={masonryWallB.topD} />
        <path fill={shade} d={masonryWallB.leftD} />
        <path fill={sand} d={masonryWallB.rightD} />
        <path fill={paper} d={midSlab.topD} />
        <path fill={shade} d={midSlab.leftD} />
        <path fill={sand} d={midSlab.rightD} />
        {/* Laser-level screed grid on first floor */}
        <path
          stroke={brass}
          strokeWidth=".65"
          d={repeatSvg(6, (i) =>
            polyPath(
              [
                [-120 + i * 44, 77, -92],
                [-120 + i * 44, 77, 82],
              ],
              iso,
            ),
          )}
        />
      </g>

      {/* Tier 4: Waterproofed Terrace Membrane & Stone Coping */}
      <g
        data-study-layer="true"
        data-dy="-52"
        style={{ "--dy": "-52px" } as CSSProperties}
      >
        <path fill={sand} d={parapetSlab.topD} />
        <path fill={shade} d={parapetSlab.leftD} />
        <path fill={paper} d={parapetSlab.rightD} />
        {/* Thermal slope drainage & drip channel */}
        <path
          stroke={brass}
          strokeWidth="1.5"
          d={polyPath(
            [
              [-132, 193, -96],
              [132, 193, -96],
              [132, 193, 86],
              [-132, 193, 86],
            ],
            iso,
            true,
          )}
        />
      </g>

      {/* Horizontal scale datum rule */}
      <g stroke={brass} strokeWidth=".94">
        <path d="M68 552H748M80 540v24M415 540v24M748 540v24" />
        <path d={repeatSvg(64, (i) => `M${80 + i * 10} 552v${i % 5 === 0 ? 6 : 3}`)} />
      </g>
    </svg>
  );
}
