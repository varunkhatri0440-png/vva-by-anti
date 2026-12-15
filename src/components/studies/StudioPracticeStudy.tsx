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

/** Geometric Studio Tri-Discipline Practice Compass & Intersecting Plates for /about. */
export function StudioPracticeStudy({ className = "" }: { className?: string }) {
  const iso = (pt: Point3) => isoProject(pt, 430, 345);

  const interiorPlate = isoVolume(-120, 48, -110, 175, 10, 175, {
    top: paper,
    left: sand,
    right: shade,
  });
  const archPlate = isoVolume(-65, 0, -65, 190, 12, 190, {
    top: sand,
    left: deep,
    right: shade,
  });
  const constructPlate = isoVolume(-140, -52, -30, 210, 14, 165, {
    top: paper,
    left: shade,
    right: forest,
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
      {/* Vernier compass & geometric regulating circles */}
      <g stroke={brass}>
        <circle
          cx="430"
          cy="296"
          r="196"
          fill={brass}
          fillOpacity=".07"
          strokeWidth=".85"
        />
        <circle cx="430" cy="296" r="228" strokeWidth=".65" strokeDasharray="4 6" />
        <circle cx="430" cy="296" r="122" strokeWidth=".7" opacity=".7" />
        <path d="M168 296H692M430 48V544M270 136L590 456M590 136L270 456" opacity=".55" />
        {/* Crosshair fiducial marks */}
        <path d="M418 70h24M418 522h24M196 284v24M664 284v24" strokeWidth="1.1" />
      </g>

      {/* Discipline 03: Construction Foundation Plate */}
      <g
        data-study-layer="true"
        data-dx="36"
        data-dy="32"
        style={{ "--dx": "36px", "--dy": "32px" } as CSSProperties}
      >
        <path fill={paper} d={constructPlate.topD} />
        <path fill={shade} d={constructPlate.leftD} />
        <path fill={forest} d={constructPlate.rightD} />
        <path
          stroke={brass}
          strokeWidth=".85"
          d={repeatSvg(6, (i) =>
            polyPath(
              [
                [-120 + i * 35, -37, -18],
                [-120 + i * 35, -37, 122],
              ],
              iso,
            ),
          )}
        />
      </g>

      {/* Discipline 02: Architecture Core Volume Plate */}
      <g data-study-layer="true" data-dy="0" style={{ "--dy": "0px" } as CSSProperties}>
        <path fill={sand} d={archPlate.topD} />
        <path fill={deep} d={archPlate.leftD} />
        <path fill={shade} d={archPlate.rightD} />
        {/* Courtyard void plan outline */}
        <path
          fill={paper}
          stroke={brass}
          strokeWidth="1.2"
          d={polyPath(
            [
              [-24, 13, -24],
              [84, 13, -24],
              [84, 13, 84],
              [-24, 13, 84],
            ],
            iso,
            true,
          )}
        />
      </g>

      {/* Discipline 01: Interior Spatial Finish Plate */}
      <g
        data-study-layer="true"
        data-dx="-36"
        data-dy="-32"
        style={{ "--dx": "-36px", "--dy": "-32px" } as CSSProperties}
      >
        <path fill={paper} d={interiorPlate.topD} />
        <path fill={sand} d={interiorPlate.leftD} />
        <path fill={shade} d={interiorPlate.rightD} />
        <path
          stroke={brass}
          strokeWidth="1.4"
          d={polyPath(
            [
              [-95, 59, -85],
              [35, 59, -85],
              [35, 59, 45],
              [-95, 59, 45],
            ],
            iso,
            true,
          )}
        />
      </g>

      {/* Axis datum baseline */}
      <g stroke={brass} strokeWidth=".95">
        <path d="M96 558H764M110 546v24M430 546v24M750 546v24" />
      </g>
    </svg>
  );
}
