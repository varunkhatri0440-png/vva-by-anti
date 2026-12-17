import { STUDY_INK, repeatSvg } from "./projection";

type IsoPt = [number, number, number];

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;

/** Isometric projection aligning building frame (px=360 center) directly under crane boom (px=150..701). */
function cIso([x, elev, z]: IsoPt): string {
  const px = Math.round((360 + (x - z) * 0.866) * 10) / 10;
  const py = Math.round((478 + (x + z) * 0.44 - elev * 0.88) * 10) / 10;
  return `${px},${py}`;
}

const cp = (...pts: IsoPt[]) => "M" + pts.map(cIso).join("L");
const cClose = (...pts: IsoPt[]) => cp(...pts) + "Z";

function cBox(
  x: number,
  z: number,
  w: number,
  d: number,
  bottom: number,
  top: number,
  fills: { cap?: string; left?: string; right?: string; stroke?: string } = {},
) {
  const cap = fills.cap ?? paper;
  const left = fills.left ?? sand;
  const right = fills.right ?? shade;
  const strokeColor = fills.stroke ?? forest;

  return (
    <g stroke={strokeColor} strokeWidth="1.1" strokeLinejoin="round">
      <path
        fill={right}
        d={cClose(
          [x + w, top, z],
          [x + w, top, z + d],
          [x + w, bottom, z + d],
          [x + w, bottom, z],
        )}
      />
      <path
        fill={left}
        d={cClose(
          [x, top, z + d],
          [x + w, top, z + d],
          [x + w, bottom, z + d],
          [x, bottom, z + d],
        )}
      />
      <path
        fill={cap}
        d={cClose([x, top, z], [x + w, top, z], [x + w, top, z + d], [x, top, z + d])}
      />
    </g>
  );
}

/**
 * Architectural Tower Crane & Structural Slab Assembly Machine (`viewBox="0 0 920 620"`).
 * Native cable top anchor sits cleanly on boom rail (x=360, y=146), length 200 units,
 * driven strictly via compositor transforms (`x`, `scaleY`, `y`, `opacity`) during scroll lock.
 */
export function ConstructionCraneMachine({ className = "" }: { className?: string }) {
  // Exact spreader bar top anchor matching seated Slab 01 (elev 104 => py=386.5, ring y=360 => dy=214)
  // Exact spreader bar top anchor matching seated Crown (elev 206 => py=296.7, ring y=270.7 => dy=124.7)
  const slabRingY = 146;
  const slabTopY = slabRingY + 26; // When payload shifts +214: slab top sits flush at 386.5 (elev=104)

  return (
    <svg
      className={`residence crane-machine ${className}`}
      viewBox="0 0 920 620"
      fill="none"
      stroke={forest}
      strokeWidth="1.15"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Architectural Ground Grid, Setback Crosshairs & Laser Benchmark Ruler */}
      <g stroke={brass} strokeWidth=".75" opacity=".7">
        <path
          strokeDasharray="8 4 2 4"
          d="M52 146H870M52 386H790M52 478H790M360 44V580M701 44V565"
        />
        <circle cx="701" cy="146" r="108" strokeWidth=".55" strokeDasharray="5 5" opacity=".55" />
        {/* Ground Isometric Engineering Grid */}
        <path
          stroke={forest}
          strokeWidth=".65"
          opacity=".42"
          d={
            repeatSvg(9, (i) => cp([-160, -16, -120 + i * 32], [180, -16, -120 + i * 32])) +
            repeatSvg(11, (i) => cp([-160 + i * 34, -16, -120], [-160 + i * 34, -16, 136]))
          }
        />
      </g>

      {/* =====================================================================
          PERMANENT SITE BASE: RAFT FOUNDATION & GROUND LEVEL RCC COLUMNS
      ===================================================================== */}
      <g data-build-stage="foundation">
        {cBox(-114, -84, 228, 168, -18, 0, { cap: sand, left: paper, right: shade })}
        {/* Stepped Pier Footings */}
        {cBox(-104, -74, 24, 24, -22, 0, { cap: paper, left: shade, right: deep })}
        {cBox(80, -74, 24, 24, -22, 0, { cap: paper, left: shade, right: deep })}
        {cBox(-104, 50, 24, 24, -22, 0, { cap: paper, left: shade, right: deep })}
        {cBox(80, 50, 24, 24, -22, 0, { cap: paper, left: shade, right: deep })}

        {/* Ground Structural Columns Standing Clear at Elev 0..86 */}
        {cBox(-98, -68, 16, 16, 0, 86, { cap: brass, left: forest, right: deep })}
        {cBox(82, -68, 16, 16, 0, 86, { cap: brass, left: forest, right: deep })}
        {cBox(-98, 52, 16, 16, 0, 86, { cap: brass, left: forest, right: deep })}
        {cBox(82, 52, 16, 16, 0, 86, { cap: brass, left: forest, right: deep })}
      </g>

      {/* =====================================================================
          PROGRESSIVE BUILDING ELEMENTS ASSEMBLED BY THE MACHINE ON SCROLL
      ===================================================================== */}
      {/* Seated Slab 01 (locks onto Lower Columns right as crane sets it) */}
      <g data-work-slab="true">
        {cBox(-110, -80, 220, 160, 86, 104, { cap: paper, left: sand, right: shade })}
        <path
          stroke={brass}
          strokeWidth=".85"
          d={repeatSvg(6, (i) => cp([-94 + i * 38, 105, -70], [-94 + i * 38, 105, 70]))}
        />
      </g>

      {/* Hydro-Tested MEP Conduit Loop & Laser Screed Alignment (illuminated once Slab 01 sets) */}
      <g data-work-mep="true">
        <path
          stroke={brass}
          strokeWidth="2"
          d={cp([-70, 106, -42], [68, 106, -42], [68, 106, 36], [-32, 106, 36])}
        />
        <circle cx={360} cy={386} r="4" fill={brass} stroke="none" />
      </g>

      {/* Upper Level Columns & Interior Cavity Core Wall (elev 104..186) */}
      <g data-work-upper="true">
        {cBox(-98, -68, 16, 16, 104, 186, { cap: brass, left: forest, right: deep })}
        {cBox(82, -68, 16, 16, 104, 186, { cap: brass, left: forest, right: deep })}
        {cBox(-98, 52, 16, 16, 104, 186, { cap: brass, left: forest, right: deep })}
        {cBox(82, 52, 16, 16, 104, 186, { cap: brass, left: forest, right: deep })}
        {/* Shear & Staircase Wall Core */}
        {cBox(-64, -46, 16, 86, 104, 184, { cap: paper, left: sand, right: shade })}
        {cBox(-64, -46, 112, 14, 104, 184, { cap: paper, left: shade, right: sand })}
      </g>

      {/* Seated Crown Roof Deck & Skylight Parapet (elev 186..206) */}
      <g data-work-crown="true">
        {cBox(-114, -84, 228, 168, 186, 206, { cap: sand, left: paper, right: shade })}
        <path
          stroke={brass}
          strokeWidth="1.4"
          d={cClose([-86, 207, -56], [86, 207, -56], [86, 207, 56], [-86, 207, 56])}
        />
      </g>

      {/* Active Alignment Laser Plumb Lines (Guides operator drop directly onto column axes) */}
      <g data-laser-guides="true" stroke={brass} strokeWidth=".9" strokeDasharray="3 4">
        <path d="M224 146V450M496 146V450M360 146V386" />
      </g>

      {/* =====================================================================
          TOWER CRANE RIG: BALLAST BASE, VERTICAL LATTICE MAST & SLEWING CAB
      ===================================================================== */}
      <g data-crane-mast="true">
        {/* Heavy Concrete Crane Footing & Climbing Anchor Collar */}
        <rect x="668" y="486" width="66" height="32" fill={sand} stroke={forest} />
        <rect x="678" y="466" width="46" height="20" fill={forest} stroke={forest} />
        <rect x="684" y="148" width="34" height="318" fill={paper} fillOpacity=".55" />
        {/* Lattice Cross-Bracing Truss Bars along Mast */}
        <path stroke={forest} strokeWidth="1.4" d="M684 106V486M718 106V486" />
        <path
          stroke={forest}
          strokeWidth=".95"
          d={repeatSvg(
            13,
            (i) =>
              `M684 ${124 + i * 27}L718 ${151 + i * 27}M718 ${124 + i * 27}L684 ${151 + i * 27}M684 ${124 + i * 27}H718`,
          )}
        />
        {/* Slewing Ring Turntable & Glass Operator Cabin */}
        <rect x="676" y="144" width="50" height="10" fill={brass} stroke={forest} />
        <path
          fill={sand}
          stroke={forest}
          d="M652 120h28v44h-28z"
        />
        <rect x="656" y="125" width="16" height="22" fill={paper} stroke={forest} />
      </g>

      {/* Cantilevered Crane Boom, Counter-Jib, Concrete Ballast & Tension Stay Cables */}
      <g data-crane-boom="true">
        {/* A-Frame Apex Mast Peak & Tension Tie Rods */}
        <path
          fill={paper}
          stroke={forest}
          strokeWidth="1.4"
          d="M684 114L701 56L718 114Z"
        />
        <circle cx="701" cy="56" r="4" fill={brass} stroke={forest} />
        <path
          stroke={brass}
          strokeWidth="1.2"
          d="M701 56L244 114M701 56L842 114M701 56L488 114"
        />

        {/* Horizontal Jib Boom Truss (x=148..856) */}
        <path fill={paper} fillOpacity=".65" d="M148 114H856V146H148Z" />
        <path stroke={forest} strokeWidth="1.6" d="M148 114H856M148 146H856" />
        <path stroke={forest} strokeWidth="1.2" d="M148 114v32M856 114v32" />
        {/* Boom Lattice Diagonals */}
        <path
          stroke={forest}
          strokeWidth=".9"
          d={repeatSvg(
            23,
            (i) =>
              `M${154 + i * 30} 146L${169 + i * 30} 114L${184 + i * 30} 146`,
          )}
        />

        {/* 3 Rear Concrete Ballast Counterweights */}
        <rect x="782" y="146" width="18" height="38" fill={forest} stroke={forest} />
        <rect x="804" y="146" width="18" height="38" fill={sand} stroke={forest} />
        <rect x="826" y="146" width="18" height="38" fill={forest} stroke={forest} />
      </g>

      {/* =====================================================================
          MOVING TROLLEY CARRIAGE + TELESCOPIC HOIST CABLE + SUSPENDED LOADS
      ===================================================================== */}
      <g data-crane-trolley="true">
        {/* Trolley Carriage Riding on Bottom Jib Rail (x=360 anchor center) */}
        <rect x="336" y="136" width="48" height="14" fill={forest} stroke={forest} />
        <circle cx="344" cy="146" r="3" fill={brass} stroke="none" />
        <circle cx="376" cy="146" r="3" fill={brass} stroke="none" />

        {/* Dual Steel Hoist Tension Cables (scaleY driven smoothly around y=146 top rail) */}
        <g
          data-hoist-cable="true"
          style={{ transformOrigin: "360px 146px" }}
        >
          <line x1="354" y1="146" x2="354" y2="346" stroke={forest} strokeWidth="1.3" />
          <line x1="366" y1="146" x2="366" y2="346" stroke={forest} strokeWidth="1.3" />
        </g>

        {/* Hook Pulley & Swappable Hoisted Structural Payloads (always tracked to cable bottom) */}
        <g data-hoist-payload="true">
          {/* Hook Pulley Block & Spreader Bar at exact y=146..172 native local */}
          <rect x="350" y="138" width="20" height="14" fill={brass} stroke={forest} />
          <path
            stroke={forest}
            strokeWidth="1.2"
            d="M360 152v8m-24 12L360 156L384 172"
          />

          {/* Payload Variant 1: Suspended First Floor Concrete Slab Rigged Under Spreader */}
          <g data-payload-item="slab">
            {/* 4 diagonal crane bridle slings meeting exact top corners of suspended Slab 01 */}
            <path
              stroke={brass}
              strokeWidth="1"
              d={`M360 ${slabRingY + 12}L290 ${slabTopY + 16}M360 ${slabRingY + 12}L430 ${slabTopY + 16}M360 ${slabRingY + 12}L360 ${slabTopY + 56}`}
            />
            {/* Exact identical projection as [data-work-slab] offset up so at y=214 it aligns flush! */}
            <g transform="translate(0, -214)">
              {cBox(-110, -80, 220, 160, 86, 104, { cap: paper, left: sand, right: shade })}
              <path
                stroke={brass}
                strokeWidth=".85"
                d={repeatSvg(6, (i) =>
                  cp([-94 + i * 38, 105, -70], [-94 + i * 38, 105, 70]),
                )}
              />
            </g>
          </g>

          {/* Payload Variant 2: Suspended Upper Crown Roof Deck & Skylight */}
          <g data-payload-item="crown">
            <path
              stroke={brass}
              strokeWidth="1"
              d={`M360 ${slabRingY + 12}L288 ${slabTopY + 14}M360 ${slabRingY + 12}L432 ${slabTopY + 14}`}
            />
            <g transform="translate(0, -124.7)">
              {cBox(-114, -84, 228, 168, 186, 206, {
                cap: sand,
                left: paper,
                right: shade,
              })}
              <path
                stroke={brass}
                strokeWidth="1.4"
                d={cClose(
                  [-86, 207, -56],
                  [86, 207, -56],
                  [86, 207, 56],
                  [-86, 207, 56],
                )}
              />
            </g>
          </g>
        </g>
      </g>

      {/* Bottom Architectural Survey Benchmark Ruler */}
      <g stroke={brass} strokeWidth=".94">
        <path d="M90 564H744M106 552v24M360 552v24M701 552v24" />
        <path d={repeatSvg(62, (i) => `M${106 + i * 10} 564v${i % 5 === 0 ? 6 : 3}`)} />
      </g>
    </svg>
  );
}
