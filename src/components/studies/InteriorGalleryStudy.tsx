import type { CSSProperties } from "react";
import {
  perspectiveProject,
  polyPath,
  repeatSvg,
  STUDY_INK,
  type Point3,
} from "./projection";

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;
const p = perspectiveProject;

function box(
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
        d={polyPath(
          [
            [x, top, z],
            [x + w, top, z],
            [x + w, top, z + d],
            [x, top, z + d],
          ],
          p,
          true,
        )}
      />
      <path
        fill={front}
        d={polyPath(
          [
            [x, top, z],
            [x + w, top, z],
            [x + w, bottom, z],
            [x, bottom, z],
          ],
          p,
          true,
        )}
      />
      <path
        fill={side}
        d={polyPath(
          [
            [x, top, z],
            [x, top, z + d],
            [x, bottom, z + d],
            [x, bottom, z],
          ],
          p,
          true,
        )}
      />
    </>
  );
}

/** Perspective double-height luxury living salon with clerestory arches and fluted joinery. */
export function InteriorGalleryStudy({ className = "" }: { className?: string }) {
  const arches: readonly Point3[] = [
    [290, 445, 50],
    [290, 215, 50],
    [290, 215, 190],
    [290, 445, 190],
  ];
  void arches;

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
      {/* Regulating architectural gold framing */}
      <g stroke={brass}>
        <circle cx="578" cy="194" r="126" fill={brass} fillOpacity=".12" stroke="none" />
        <circle cx="578" cy="194" r="142" strokeWidth=".65" opacity=".72" />
        <path
          opacity=".68"
          strokeWidth=".78"
          strokeDasharray="8 4 2 4"
          d="M42 152H814M42 468H814M310 38V572M615 38V572"
        />
        <path d="M56 152h18m-9-9v18M301 152h18m-9-9v18M606 468h18m-9-9v18" />
      </g>

      {/* Terrazzo courtyard floor perspective grid */}
      <g strokeWidth=".7" opacity=".48">
        <path
          d={
            repeatSvg(9, (i) =>
              polyPath(
                [
                  [-45, 456, -20 + i * 38],
                  [430, 456, -20 + i * 38],
                ],
                p,
              ),
            ) +
            repeatSvg(11, (i) =>
              polyPath(
                [
                  [-45 + i * 47, 456, -20],
                  [-45 + i * 47, 456, 290],
                ],
                p,
              ),
            )
          }
        />
      </g>

      {/* Layer 1: Floor plinth, seating platform & stone gallery credenza */}
      <g data-study-layer="true" data-dy="22" style={{ "--dy": "22px" } as CSSProperties}>
        {box(-40, -15, 465, 295, 454, 480, paper, shade, sand)}
        {/* Warm afternoon daylight rhombus cast across terrazzo */}
        <path
          fill={brass}
          fillOpacity=".18"
          stroke="none"
          d={polyPath(
            [
              [120, 453, 35],
              [340, 453, 95],
              [340, 453, 215],
              [120, 453, 155],
            ],
            p,
            true,
          )}
        />
        {/* Low bespoke credenza & stone hearth */}
        {box(34, 8, 225, 36, 408, 453, sand, shade, paper)}
        {box(76, 86, 178, 92, 418, 453, paper, sand, paper)}
        {box(122, 118, 86, 44, 405, 418, sand, shade, paper)}
        <path
          strokeWidth=".65"
          d={repeatSvg(7, (i) =>
            polyPath(
              [
                [38 + i * 31, 411, 8],
                [38 + i * 31, 451, 8],
              ],
              p,
            ),
          )}
        />
      </g>

      {/* Main Salon Walls, Fluted Joinery Wall & Vaulted Arches (anchored frame) */}
      <g>
        {/* Rear salon feature wall & recessed arch openings */}
        {box(25, -8, 345, 22, 168, 454, paper, shade, sand)}
        {box(345, 0, 44, 240, 168, 454, sand, shade, paper)}
        {/* Fluted timber slat panelling along gallery wall */}
        <path
          strokeWidth=".75"
          d={repeatSvg(16, (i) =>
            polyPath(
              [
                [52 + i * 16, 184, -8],
                [52 + i * 16, 404, -8],
              ],
              p,
            ),
          )}
        />
        {/* Arched limestone doorway openings */}
        {[35, 132].map((zOff) => (
          <g key={zOff}>
            <path
              fill={deep}
              fillOpacity=".15"
              d={polyPath(
                [
                  [344, 453, zOff],
                  [344, 248, zOff],
                  [344, 215, zOff + 28],
                  [344, 248, zOff + 56],
                  [344, 453, zOff + 56],
                ],
                p,
                true,
              )}
            />
            <path
              stroke={brass}
              strokeWidth="1.25"
              d={polyPath(
                [
                  [343, 453, zOff],
                  [343, 248, zOff],
                  [343, 215, zOff + 28],
                  [343, 248, zOff + 56],
                  [343, 453, zOff + 56],
                ],
                p,
              )}
            />
          </g>
        ))}
      </g>

      {/* Layer 2: Suspended fluted partition & brass ring luminaire */}
      <g
        data-study-layer="true"
        data-dx="24"
        data-dy="-12"
        style={{ "--dx": "24px", "--dy": "-12px" } as CSSProperties}
      >
        {box(-8, 125, 16, 130, 178, 442, sand, shade, paper)}
        <path
          stroke={brass}
          strokeWidth="1.3"
          d={repeatSvg(8, (i) =>
            polyPath(
              [
                [-8, 190, 136 + i * 15],
                [-8, 434, 136 + i * 15],
              ],
              p,
            ),
          )}
        />
        {/* Linear & halo luminaire */}
        <path
          stroke={brass}
          strokeWidth="1.5"
          d={polyPath(
            [
              [172, 162, 130],
              [172, 232, 130],
            ],
            p,
          )}
        />
        <ellipse
          cx="435"
          cy="255"
          rx="42"
          ry="13"
          stroke={brass}
          strokeWidth="1.75"
          fill={paper}
          fillOpacity=".5"
        />
      </g>

      {/* Layer 3: Upper Coffered Timber Canopy & Clerestory Roof Slab */}
      <g
        data-study-layer="true"
        data-dy="-38"
        style={{ "--dy": "-38px" } as CSSProperties}
      >
        {box(-28, -14, 432, 276, 134, 166, paper, sand, paper)}
        <path
          strokeWidth="2.8"
          d={polyPath(
            [
              [404, 166, -14],
              [-28, 166, -14],
              [-28, 166, 262],
            ],
            p,
          )}
        />
        {/* Coffered timber beams */}
        <path
          stroke={brass}
          strokeWidth=".9"
          d={repeatSvg(6, (i) =>
            polyPath(
              [
                [18 + i * 68, 166, 0],
                [18 + i * 68, 166, 240],
              ],
              p,
            ),
          )}
        />
      </g>

      {/* Architectural scale bar */}
      <g stroke={brass} strokeWidth=".94">
        <path d="M68 548H792M82 536v24M430 536v24M776 536v24M77 553l10-10M425 553l10-10M771 553l10-10" />
        <path d={repeatSvg(68, (i) => `M${82 + i * 10} 548v${i % 5 === 0 ? 6 : 3}`)} />
      </g>
    </svg>
  );
}
