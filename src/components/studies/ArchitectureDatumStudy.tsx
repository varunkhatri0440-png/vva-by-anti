import type { CSSProperties } from "react";
import {
  isoProject,
  isoVolume,
  polyPath,
  repeatSvg,
  STUDY_INK,
  type Point3,
} from "./projection";

const { brass, forest, paper, sand, shade } = STUDY_INK;
const darkWall = "color-mix(in srgb, white 12%, var(--color-forest))";
const midWall = "color-mix(in srgb, white 22%, var(--color-forest))";
const roofWash = "color-mix(in srgb, white 18%, var(--color-forest))";
const ivory = "rgba(255,255,255,0.9)";

/** Axonometric residence massing & site datum supporting Forest or light paper grounds. */
export function ArchitectureDatumStudy({
  className = "",
  tone = "forest",
}: {
  className?: string;
  tone?: "forest" | "light";
}) {
  const strokeMain = tone === "light" ? forest : ivory;
  const wallDark = tone === "light" ? shade : darkWall;
  const wallMid = tone === "light" ? sand : midWall;
  const wallRoof = tone === "light" ? paper : roofWash;

  const iso = (pt: Point3) => isoProject(pt, 435, 362);
  const plinth = isoVolume(-170, -40, -140, 340, 26, 270, {
    top: wallRoof,
    left: wallDark,
    right: wallMid,
  });
  const lowerBlock = isoVolume(-135, -14, -105, 195, 118, 200, {
    top: wallRoof,
    left: wallDark,
    right: wallMid,
  });
  const studioWing = isoVolume(60, -14, -75, 100, 96, 130, {
    top: wallRoof,
    left: wallMid,
    right: wallDark,
  });
  const upperSuite = isoVolume(-108, 104, -85, 175, 102, 165, {
    top: wallRoof,
    left: wallDark,
    right: wallMid,
  });
  const roofCanopy = isoVolume(-150, 206, -120, 268, 20, 232, {
    top: wallMid,
    left: wallDark,
    right: wallRoof,
  });

  return (
    <svg
      data-study-canvas="true"
      className={`residence ${className}`}
      viewBox="0 0 860 620"
      fill="none"
      stroke={strokeMain}
      strokeWidth={tone === "light" ? "1.15" : "1.1"}
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Survey grid & setback perimeter on deep Forest */}
      <g stroke={brass} opacity=".52" strokeWidth=".75">
        <path
          d={
            repeatSvg(9, (i) =>
              polyPath(
                [
                  [-220, -42, -180 + i * 44],
                  [220, -42, -180 + i * 44],
                ],
                iso,
              ),
            ) +
            repeatSvg(11, (i) =>
              polyPath(
                [
                  [-220 + i * 44, -42, -180],
                  [-220 + i * 44, -42, 180],
                ],
                iso,
              ),
            )
          }
        />
        {/* Solar azimuth & heliodon compass ring */}
        <circle cx="668" cy="146" r="82" strokeDasharray="6 4" />
        <circle cx="668" cy="146" r="106" strokeWidth=".55" opacity=".6" />
        <path d="M542 146H794M668 20V272M668 64l8 16h-16z" />
      </g>

      {/* Vertical corner alignment drop lines */}
      <g stroke={brass} strokeWidth=".7" strokeDasharray="4 4" opacity=".65">
        {([-135, 60] as const).map((x) => (
          <path
            key={x}
            d={polyPath(
              [
                [x, -42, 95],
                [x, 240, 95],
              ],
              iso,
            )}
          />
        ))}
        <path
          d={polyPath(
            [
              [160, -42, -75],
              [160, 240, -75],
            ],
            iso,
          )}
        />
      </g>

      {/* Volume 1: Site Courtyard Plinth & Stepped Entry */}
      <g data-study-layer="true" data-dy="18" style={{ "--dy": "18px" } as CSSProperties}>
        <path fill={plinth.topD ? wallRoof : "none"} d={plinth.topD} />
        <path fill={wallDark} d={plinth.leftD} />
        <path fill={wallMid} d={plinth.rightD} />
        {/* Reflecting court water outline */}
        <path
          stroke={brass}
          strokeWidth="1.2"
          d={polyPath(
            [
              [70, -13, 62],
              [152, -13, 62],
              [152, -13, 120],
              [70, -13, 120],
            ],
            iso,
            true,
          )}
        />
      </g>

      {/* Volume 2: Ground Pavilion & Wing */}
      <g data-study-layer="true" data-dy="4" style={{ "--dy": "4px" } as CSSProperties}>
        <path fill={wallRoof} d={lowerBlock.topD} />
        <path fill={wallDark} d={lowerBlock.leftD} />
        <path fill={wallMid} d={lowerBlock.rightD} />
        <path fill={wallRoof} d={studioWing.topD} />
        <path fill={wallDark} d={studioWing.leftD} />
        <path fill={wallMid} d={studioWing.rightD} />
        {/* Verandah colonnade mullions */}
        <path
          stroke={brass}
          strokeWidth="1"
          d={repeatSvg(6, (i) =>
            polyPath(
              [
                [-115 + i * 32, -14, 95],
                [-115 + i * 32, 102, 95],
              ],
              iso,
            ),
          )}
        />
        {/* Upper recessed sleeping sanctuary */}
        <path fill={wallRoof} d={upperSuite.topD} />
        <path fill={wallDark} d={upperSuite.leftD} />
        <path fill={wallMid} d={upperSuite.rightD} />
        <path
          stroke={strokeMain}
          strokeWidth=".8"
          d={repeatSvg(5, (i) =>
            polyPath(
              [
                [-86 + i * 33, 114, 80],
                [-86 + i * 33, 198, 80],
              ],
              iso,
            ),
          )}
        />
      </g>

      {/* Volume 3: Cantilevered Solar Roof Canopy & Skylight Monitor */}
      <g
        data-study-layer="true"
        data-dy="-46"
        style={{ "--dy": "-46px" } as CSSProperties}
      >
        <path fill={wallMid} d={roofCanopy.topD} stroke={brass} strokeWidth="1.2" />
        <path fill={wallDark} d={roofCanopy.leftD} />
        <path fill={wallRoof} d={roofCanopy.rightD} />
        <path
          stroke={brass}
          strokeWidth="1.25"
          d={polyPath(
            [
              [-76, 227, -45],
              [35, 227, -45],
              [35, 227, 45],
              [-76, 227, 45],
            ],
            iso,
            true,
          )}
        />
      </g>

      {/* Gold orthographic elevation ruler */}
      <g stroke={brass} strokeWidth=".95">
        <path d="M84 554H774M100 542v24M435 542v24M760 542v24" />
        <path d={repeatSvg(66, (i) => `M${100 + i * 10} 554v${i % 5 === 0 ? 6 : 3}`)} />
      </g>
    </svg>
  );
}
