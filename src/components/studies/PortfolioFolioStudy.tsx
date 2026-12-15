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

/** Three fanned architectural monograph & drawing folio plates for /projects. */
export function PortfolioFolioStudy({ className = "" }: { className?: string }) {
  const iso = (pt: Point3) => isoProject(pt, 430, 355);

  const sheetA = isoVolume(-175, -24, -120, 175, 10, 235, {
    top: paper,
    left: shade,
    right: sand,
  });
  const sheetB = isoVolume(-75, 12, -90, 175, 10, 235, {
    top: sand,
    left: shade,
    right: deep,
  });
  const sheetC = isoVolume(25, 48, -60, 175, 10, 235, {
    top: paper,
    left: sand,
    right: shade,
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
      {/* Drafting border & center fiducials */}
      <g stroke={brass} strokeWidth=".8" opacity=".68">
        <circle cx="430" cy="306" r="192" strokeDasharray="6 5" />
        <path d="M64 134H796M64 476H796M430 48V564" opacity=".55" />
      </g>

      {/* Sheet I: Structural Site Footprint Folio */}
      <g
        data-study-layer="true"
        data-dx="-36"
        data-dy="22"
        style={{ "--dx": "-36px", "--dy": "22px" } as CSSProperties}
      >
        <path fill={paper} d={sheetA.topD} />
        <path fill={shade} d={sheetA.leftD} />
        <path fill={sand} d={sheetA.rightD} />
        <path
          stroke={brass}
          strokeWidth="1.2"
          d={polyPath(
            [
              [-150, -13, -95],
              [-25, -13, -95],
              [-25, -13, 85],
              [-150, -13, 85],
            ],
            iso,
            true,
          )}
        />
        <path
          strokeWidth=".75"
          d={repeatSvg(6, (i) =>
            polyPath(
              [
                [-140, -13, -72 + i * 26],
                [-35, -13, -72 + i * 26],
              ],
              iso,
            ),
          )}
        />
      </g>

      {/* Sheet II: Facade Elevation & Courtyard Commission Folio */}
      <g
        data-study-layer="true"
        data-dx="0"
        data-dy="0"
        style={{ "--dy": "0px" } as CSSProperties}
      >
        <path fill={sand} d={sheetB.topD} />
        <path fill={shade} d={sheetB.leftD} />
        <path fill={deep} d={sheetB.rightD} />
        <path
          fill={paper}
          stroke={forest}
          strokeWidth="1.1"
          d={polyPath(
            [
              [-48, 23, -60],
              [74, 23, -60],
              [74, 23, 112],
              [-48, 23, 112],
            ],
            iso,
            true,
          )}
        />
        <path
          stroke={brass}
          strokeWidth="1.4"
          d={polyPath(
            [
              [-32, 23, -38],
              [58, 23, -38],
              [58, 23, 88],
              [-32, 23, 88],
            ],
            iso,
            true,
          )}
        />
      </g>

      {/* Sheet III: Interior Spatial Section & Finish Schedule */}
      <g
        data-study-layer="true"
        data-dx="36"
        data-dy="-22"
        style={{ "--dx": "36px", "--dy": "-22px" } as CSSProperties}
      >
        <path fill={paper} d={sheetC.topD} />
        <path fill={sand} d={sheetC.leftD} />
        <path fill={shade} d={sheetC.rightD} />
        {/* Arch study drawn directly onto Sheet III plane */}
        <path
          stroke={forest}
          strokeWidth="1.2"
          d={polyPath(
            [
              [54, 59, -30],
              [172, 59, -30],
              [172, 59, 140],
              [54, 59, 140],
            ],
            iso,
            true,
          )}
        />
        <path
          fill={brass}
          fillOpacity=".24"
          stroke={brass}
          d={polyPath(
            [
              [72, 59, -10],
              [152, 59, -10],
              [152, 59, 65],
              [72, 59, 65],
            ],
            iso,
            true,
          )}
        />
      </g>

      {/* Bottom scale bar */}
      <g stroke={brass} strokeWidth=".94">
        <path d="M96 554H764M110 542v24M430 542v24M750 542v24" />
        <path d={repeatSvg(64, (i) => `M${110 + i * 10} 554v${i % 5 === 0 ? 6 : 3}`)} />
      </g>
    </svg>
  );
}
