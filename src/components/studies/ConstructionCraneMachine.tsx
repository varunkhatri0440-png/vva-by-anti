import { repeatSvg, STUDY_INK } from "./projection";

type VillaPt = [number, number, number];

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;

/**
 * Calibrated two-point architectural projection mapping VVA's signature modern villa
 * into the left-center staging bay of a 1120x680 worksite canvas, leaving the left
 * apron for the hydraulic boom pump and the right/sky zone for the Tower Crane.
 */
function vProj([x, y, z]: VillaPt): [number, number] {
  const a = x / 1440;
  const b = z / 880;
  const k = 1 + a + b;
  const rawX = (451 - 1250 * a + 1670 * b) / k;
  const rawY = 364 + (y - 364) / k;
  const px = Math.round((rawX * 0.78 + 135) * 10) / 10;
  const py = Math.round((rawY * 0.78 + 158) * 10) / 10;
  return [px, py];
}

function vStr(pt: VillaPt): string {
  const [px, py] = vProj(pt);
  return `${px},${py}`;
}

const vLine = (...pts: VillaPt[]) => "M" + pts.map(vStr).join("L");

function vSolid(
  x: number,
  z: number,
  w: number,
  d: number,
  top: number,
  bottom: number,
  front: string = paper,
  side: string = shade,
  cap: string = paper,
) {
  const underside = bottom < 364 && bottom - top <= 32;
  const level = underside ? bottom : top;
  return (
    <>
      <path
        fill={underside ? sand : cap}
        d={
          vLine(
            [x, level, z],
            [x + w, level, z],
            [x + w, level, z + d],
            [x, level, z + d],
          ) + "Z"
        }
      />
      <path
        fill={front}
        d={vLine([x, top, z], [x + w, top, z], [x + w, bottom, z], [x, bottom, z]) + "Z"}
      />
      <path
        fill={side}
        d={vLine([x, top, z], [x, top, z + d], [x, bottom, z + d], [x, bottom, z]) + "Z"}
      />
    </>
  );
}

function vScreen(
  x: number,
  z: number,
  w: number,
  d: number,
  top: number,
  bottom: number,
  spacing: number,
) {
  return (
    <>
      {vSolid(x, z, w, d, top, bottom, sand, deep)}
      <path
        strokeWidth="1.25"
        d={repeatSvg(Math.floor(w / spacing), (i) =>
          vLine([x + i * spacing, top, z], [x + i * spacing, bottom, z]),
        )}
      />
      <path
        stroke={sand}
        strokeWidth=".85"
        d={repeatSvg(Math.floor(d / spacing), (i) =>
          vLine([x, top, z + i * spacing], [x, bottom, z + i * spacing]),
        )}
      />
    </>
  );
}

function vGlazing(
  x: number,
  z: number,
  w: number,
  d: number,
  top: number,
  bottom: number,
  n: number,
  m: number,
) {
  return (
    <>
      {vSolid(x, z, w, d, top, bottom, shade, "var(--glass)")}
      <path
        fill={deep}
        opacity=".3"
        stroke="none"
        d={
          vLine(
            [x, top, z],
            [x + w, top, z],
            [x + w, top + 47, z],
            [x + 75, top + 47, z],
            [x, bottom, z],
            [x, bottom, z + 30],
            [x, top + 31, z + 77],
            [x, top + 31, z + d],
            [x, top, z + d],
          ) + "Z"
        }
      />
      <path
        stroke={paper}
        strokeWidth="1.35"
        opacity=".48"
        d={repeatSvg(16, (i) =>
          vLine([x + 17 + i * 6, top + 70, z], [x + 44 + i * 6, top + 36, z]),
        )}
      />
      <path
        strokeWidth="2.1"
        d={
          repeatSvg(n + 1, (i) =>
            vLine([x + (i * w) / n, top, z], [x + (i * w) / n, bottom, z]),
          ) +
          repeatSvg(m + 1, (i) =>
            vLine([x, top, z + (i * d) / m], [x, bottom, z + (i * d) / m]),
          )
        }
      />
      <path
        strokeWidth=".65"
        d={
          vLine([x + w, top + 20, z], [x, top + 20, z], [x, top + 20, z + d]) +
          vLine([x + w, bottom - 6, z], [x, bottom - 6, z], [x, bottom - 6, z + d])
        }
      />
    </>
  );
}

function vRailing(x: number, z: number, w: number, d: number, y: number) {
  return (
    <>
      <path
        fill={paper}
        fillOpacity=".34"
        d={
          vLine(
            [x + w, y, z],
            [x + w, y - 45, z],
            [x, y - 45, z],
            [x, y - 45, z + d],
            [x, y, z + d],
            [x, y, z],
          ) + "Z"
        }
      />
      <path
        strokeWidth=".6"
        d={
          repeatSvg(8, (i) =>
            vLine([x + (w * i) / 8, y, z], [x + (w * i) / 8, y - 45, z]),
          ) +
          repeatSvg(4, (i) =>
            vLine([x, y, z + (d * i) / 4], [x, y - 45, z + (d * i) / 4]),
          )
        }
      />
      <path
        strokeWidth="1.5"
        d={vLine([x + w, y - 45, z], [x, y - 45, z], [x, y - 45, z + d])}
      />
    </>
  );
}

/**
 * Cinema-scale architectural Construction Theater (`viewBox="0 0 1120 680"`):
 * - Left apron: Articulated hydraulic concrete boom pump unfolding & pouring footings
 * - Center site: Two-story VVA cantilevered glass & timber luxury villa erected in tiers
 * - Right & sky: Top-slewing lattice Tower Crane hoisting First-Floor Deck & Crown Roof
 *   with unified hierarchical hook/cable transforms so rigging slings never detach or clip.
 */
export function ConstructionCraneMachine({ className = "" }: { className?: string }) {
  // Exact Villa Drop Center: vProj([200, 289, 110]) => (435.1, 395.6)
  // Vertical crane trolley boom rail sits at y = 104, horizontal anchor x = 435.
  // First-Floor Deck lands at hookY = 193.6 (offset translate(-435, -297.6) from world).
  // Crown Roof Canopy lands at hookY = 86 (offset translate(-435, -190) from world).
  const slabC0 = vProj([434, 289, -22]);
  const slabC1 = vProj([-29, 289, -22]);
  const slabC2 = vProj([-29, 289, 268]);
  const slabC3 = vProj([434, 289, 268]);

  const roofC0 = vProj([423, 124, -18]);
  const roofC1 = vProj([-14, 124, -18]);
  const roofC2 = vProj([-14, 124, 243]);
  const roofC3 = vProj([423, 124, 243]);

  return (
    <svg
      className={`residence crane-machine ${className}`}
      viewBox="0 0 1120 680"
      fill="none"
      stroke={forest}
      strokeWidth="1.05"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* =====================================================================
          LAYER 1: ARCHITECTURAL COMPASS HALO, SURVEY DATUMS & COURTYARD GRID
      ===================================================================== */}
      <g stroke={brass}>
        <circle cx="595" cy="272" r="142" fill={brass} fillOpacity=".1" stroke="none" />
        <circle cx="595" cy="272" r="154" strokeWidth=".65" opacity=".72" />
        <path
          opacity=".65"
          strokeWidth=".75"
          strokeDasharray="8 4 2 4"
          d="M28 442H1065M88 232H835M435 32V618M896 22V612M28 545H840"
        />
        {/* Ground Plane Architectural Survey Grid */}
        <path
          stroke={forest}
          strokeWidth=".6"
          opacity=".36"
          d={
            repeatSvg(11, (i) =>
              vLine([-70, 496, -78 + i * 37], [480, 496, -78 + i * 37]),
            ) +
            repeatSvg(15, (i) =>
              vLine([-86 + i * 40, 496, -83], [-86 + i * 40, 496, 330]),
            )
          }
        />
        {/* Lower Engineering Scale Bar */}
        <path strokeWidth=".85" d="M126 606H848M140 598v16M435 598v16M835 598v16" />
        <path
          strokeWidth=".65"
          d={repeatSvg(69, (i) => `M${140 + i * 10} 606v${i % 5 === 0 ? 5 : 2.5}`)}
        />
      </g>

      {/* =====================================================================
          LAYER 2: MONUMENTAL TOP-SLEWING TOWER CRANE STRUCTURE (RIGHT BAY)
      ===================================================================== */}
      <g data-crane-structure="true">
        {/* Anchored Concrete Pile Cap Base & Steel Fixing Collar */}
        <rect x="854" y="544" width="84" height="28" fill={sand} stroke={forest} />
        <rect x="866" y="524" width="60" height="20" fill={forest} stroke={forest} />
        <rect x="879" y="106" width="34" height="418" fill={paper} fillOpacity=".58" />
        {/* Tall Braced Lattice Truss Mast */}
        <path stroke={forest} strokeWidth="1.4" d="M879 74V524M913 74V524" />
        <path
          stroke={forest}
          strokeWidth=".85"
          d={repeatSvg(
            16,
            (i) =>
              `M879 ${96 + i * 26.5}L913 ${122.5 + i * 26.5}M913 ${96 + i * 26.5}L879 ${122.5 + i * 26.5}M879 ${96 + i * 26.5}H913`,
          )}
        />
        {/* Brass Slewing Ring Turntable & Glazed Operator Cabin */}
        <rect x="871" y="102" width="50" height="10" fill={brass} stroke={forest} />
        <path fill={sand} stroke={forest} d="M843 80h32v44h-32z" />
        <rect x="847" y="85" width="18" height="22" fill={paper} stroke={forest} />

        {/* A-Frame Apex Peak, Beacon & Stay Tension Rods */}
        <path
          fill={paper}
          stroke={forest}
          strokeWidth="1.35"
          d="M879 74L896 20L913 74Z"
        />
        <circle cx="896" cy="20" r="4" fill={brass} stroke={forest} />
        <path
          stroke={brass}
          strokeWidth="1.15"
          d="M896 20L248 74M896 20L590 74M896 20L1060 74"
        />

        {/* Horizontal Overhead Jib Boom Truss (x=126..1074, Rail at y=104) */}
        <path fill={paper} fillOpacity=".64" d="M126 74H1074V104H126Z" />
        <path stroke={forest} strokeWidth="1.5" d="M126 74H1074M126 104H1074" />
        <path stroke={forest} strokeWidth="1.15" d="M126 74v30M1074 74v30" />
        <path
          stroke={forest}
          strokeWidth=".85"
          d={repeatSvg(
            33,
            (i) =>
              `M${132 + i * 28.5} 104L${146.25 + i * 28.5} 74L${160.5 + i * 28.5} 104`,
          )}
        />

        {/* Rear Counter-Jib Concrete Ballast Counterweights */}
        <rect x="992" y="104" width="18" height="36" fill={forest} stroke={forest} />
        <rect x="1014" y="104" width="18" height="36" fill={sand} stroke={forest} />
        <rect x="1036" y="104" width="18" height="36" fill={forest} stroke={forest} />
      </g>

      {/* =====================================================================
          LAYER 3: VVA SIGNATURE LUXURY VILLA BUILT STEP-BY-STEP ON SCROLL
      ===================================================================== */}
      <g data-villa-assembly="true">
        {/* TIER 0A: Ground Concrete Plinth, Courtyard Shadow & Datum Blueprint */}
        <g data-stage-foundation="true">
          {vSolid(-34, -23, 455, 291, 465, 489, sand, shade)}
          <path
            fill={deep}
            fillOpacity=".15"
            stroke="none"
            d={
              vLine(
                [-31, 464, 0],
                [104, 464, 249],
                [287, 464, 43],
                [321, 464, -23],
                [74, 464, -23],
              ) + "Z"
            }
          />
          <path
            stroke={brass}
            strokeWidth=".8"
            strokeDasharray="4 4"
            d={
              vLine([68, 463, 40], [368, 463, 40], [368, 463, 218], [68, 463, 218]) +
              "Z" +
              vLine([198, 463, 40], [198, 463, 218]) +
              vLine([68, 463, 134], [368, 463, 134])
            }
          />
        </g>

        {/* TIER 0B: Ground Structural RCC Columns, Stair Core, Partitions & Entry Steps */}
        <g data-stage-ground-core="true">
          {(
            [
              [106, 54],
              [216, 54],
              [336, 54],
              [106, 184],
              [216, 184],
              [336, 184],
            ] as const
          ).map(([cx, cz], idx) => (
            <g key={idx}>{vSolid(cx, cz, 12, 12, 316, 463, deep, forest, sand)}</g>
          ))}
          {vSolid(198, 96, 10, 84, 330, 463, paper, shade, sand)}
          {vSolid(72, 132, 82, 10, 330, 463, sand, shade, paper)}
          {vSolid(232, 52, 8, 72, 324, 463, paper, sand, shade)}
          {vSolid(88, 158, 70, 28, 424, 463, paper, shade, sand)}
          {vSolid(96, 68, 86, 24, 434, 463, paper, shade, sand)}
          {vSolid(276, 146, 68, 34, 428, 436, sand, shade, paper)}
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i}>
              {vSolid(
                242 + i * 9,
                62,
                13,
                40,
                451 - i * 15,
                459 - i * 15,
                paper,
                sand,
                shade,
              )}
            </g>
          ))}
          <path
            stroke={brass}
            strokeWidth="1.2"
            d={vLine([242, 418, 62], [322, 294, 62])}
          />
        </g>

        {/* TIER 0C: Ground Envelope — Glazing, Louver Fin Screens, Entry Door, Steps & Planter */}
        <g data-stage-ground-facade="true">
          {vScreen(356, 4, 58, 174, 313, 463, 5)}
          {vGlazing(67, 36, 303, 183, 308, 464, 8, 5)}
          {vSolid(228, 5, 65, 30, 308, 465, sand, shade)}
          <path
            strokeWidth=".55"
            d={repeatSvg(6, (i) =>
              vLine(
                [293, 323 + i * 25, 5],
                [228, 323 + i * 25, 5],
                [228, 323 + i * 25, 35],
              ),
            )}
          />
          {vScreen(172, 10, 51, 27, 308, 465, 4)}
          {vScreen(14, 163, 52, 75, 308, 465, 5)}
          {/* Entrance Pivot Door + Brass Lever */}
          {vSolid(301, 4, 40, 27, 316, 462, deep, forest)}
          <path
            stroke={brass}
            strokeWidth="1.8"
            d={vLine([307, 376, 4], [307, 425, 4])}
          />
          {vSolid(9, 3, 9, 10, 312, 465, forest, forest)}
          {vSolid(-18, 80, 7, 7, 317, 465, forest, forest)}
          {vSolid(-18, 124, 7, 7, 317, 465, forest, forest)}
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i}>
              {vSolid(204, -85 + i * 14, 165, 16, 489 - i * 6, 495 - i * 6, paper, shade)}
            </g>
          ))}
          {vSolid(-30, -12, 117, 14, 444, 466, sand, shade)}
          <path
            strokeWidth=".85"
            d={repeatSvg(46, (i) =>
              vLine(
                [-28 + i * 2.4, 444, -4],
                [-34 + i * 2.4, 441 - ((i * 37) % 21), -4],
                [-26 + i * 2.4, 444, -4],
              ),
            )}
          />
        </g>

        {/* TIER 1A: Seated First-Floor Cantilevered Deck (set flush by Crane Hoist) */}
        <g data-stage-storey-slab="true">
          {vSolid(-29, -22, 463, 290, 289, 315, paper, sand)}
          <path d={vLine([434, 310, -22], [-29, 310, -22], [-29, 310, 268])} />
        </g>

        {/* TIER 1B: First-Floor Private Suites, Double-Height Brass Atrium & Upper Columns */}
        <g data-stage-storey-core="true">
          <path
            fill={deep}
            fillOpacity=".22"
            stroke={brass}
            strokeWidth="1.15"
            d={
              vLine([230, 288, 52], [324, 288, 52], [324, 288, 122], [230, 288, 122]) +
              "Z"
            }
          />
          {vSolid(176, 48, 10, 134, 168, 288, paper, shade, sand)}
          {vSolid(62, 138, 114, 10, 174, 288, sand, shade, paper)}
          {(
            [
              [106, 54],
              [216, 54],
              [336, 54],
              [106, 184],
              [336, 184],
            ] as const
          ).map(([cx, cz], idx) => (
            <g key={idx}>{vSolid(cx, cz, 12, 12, 158, 288, deep, forest, sand)}</g>
          ))}
          {vSolid(212, 144, 84, 62, 260, 288, paper, sand, shade)}
          {vSolid(286, 136, 10, 74, 212, 288, sand, shade, paper)}
          {vSolid(74, 62, 70, 26, 250, 288, sand, shade, paper)}
        </g>

        {/* TIER 1C: Upper Glazing, Tall Louver Facade Wing, Wrap-Around Glass Balcony Railing */}
        <g data-stage-storey-facade="true">
          {vSolid(352, 14, 65, 196, 158, 286, sand, shade)}
          {vGlazing(48, 27, 303, 187, 150, 288, 8, 5)}
          {vScreen(239, 8, 125, 33, 152, 289, 5)}
          {vRailing(-21, -16, 247, 142, 288)}
          {vSolid(214, 5, 21, 21, 151, 289, paper, shade)}
          {vSolid(3, 6, 9, 9, 151, 289, forest, deep)}
          {vScreen(11, 128, 45, 95, 152, 289, 5)}
          {vSolid(370, -4, 47, 18, 250, 289, sand, shade)}
        </g>

        {/* TIER 2A: Overhanging Crown Roof Canopy Slab (set flush by Crane Hoist) */}
        <g data-stage-roof-canopy="true">
          {vSolid(-14, -18, 437, 261, 124, 155, paper, sand)}
          <path
            strokeWidth="3.2"
            d={vLine([416, 155, -17], [-14, 155, -17], [-14, 155, 237])}
          />
          <path
            strokeWidth=".8"
            d={vLine([423, 130, -18], [-14, 130, -18], [-14, 130, 243])}
          />
        </g>

        {/* TIER 2B: Rooftop Architectural Penthouse Pavilion, Skylight Glow & Floating Crown */}
        <g data-stage-penthouse="true">
          <path
            fill={brass}
            fillOpacity=".14"
            stroke="none"
            d={
              vLine([230, 142, 58], [326, 142, 58], [326, 280, 122], [230, 280, 122]) +
              "Z"
            }
          />
          {vSolid(224, 55, 164, 139, 41, 128, sand, shade)}
          {vScreen(232, 46, 146, 9, 59, 129, 6)}
          {vSolid(212, 38, 190, 160, 41, 58, paper, sand)}
        </g>
      </g>

      {/* =====================================================================
          LAYER 4: ACTIVE MACHINE #2 — ARTICULATED CONCRETE BOOM PUMP RIG (LEFT)
      ===================================================================== */}
      <g data-pump-rig="true">
        {/* Stabilizer Outriggers + Tracked Undercarriage + Rotating Cab */}
        <path
          fill={sand}
          stroke={forest}
          d="M22 574h104l8 12H14zM20 554h16l-6 22H14zM110 554h16l6 22h-16z"
        />
        <rect
          x="26"
          y="544"
          width="96"
          height="16"
          rx="6"
          fill={forest}
          stroke={forest}
        />
        <rect x="34" y="514" width="66" height="30" fill={sand} stroke={forest} />
        <rect x="40" y="520" width="22" height="14" fill={paper} stroke={forest} />
        <rect x="52" y="504" width="44" height="10" fill={brass} stroke={forest} />

        {/* Hierarchical Articulated Lower Arm pivoted cleanly at turret (76, 508) */}
        <g transform="translate(76, 508)">
          <g data-pump-arm-1="true" style={{ transformOrigin: "0px 0px" }}>
            <circle cx="0" cy="0" r="6" fill={brass} stroke={forest} />
            <path fill={forest} stroke={forest} d="M-6 0L68 -134L80 -127L6 4Z" />
            {/* Hydraulic Actuating Piston under Arm 1 */}
            <path stroke={brass} strokeWidth="2.2" d="M12 -2L44 -68" />

            {/* Nested Upper Elbow Pivot at (74, -130) */}
            <g transform="translate(74, -130)">
              <g data-pump-arm-2="true" style={{ transformOrigin: "0px 0px" }}>
                <circle cx="0" cy="0" r="5" fill={brass} stroke={forest} />
                <path fill={sand} stroke={forest} d="M-4 -4L138 18L136 28L-6 5Z" />
                {/* Vertical Concrete Delivery Nozzle & Pouring Brass Guide Stream */}
                <path stroke={forest} strokeWidth="2" d="M137 23v24" />
                <rect x="132" y="45" width="10" height="8" fill={brass} stroke={forest} />
                <path
                  data-pump-pour="true"
                  stroke={brass}
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  d="M137 53v58"
                />
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* =====================================================================
          LAYER 5 (TOPMOST): ACTIVE TROLLEY, DUAL HOIST CABLES, HOOK & LOADS
      ===================================================================== */}
      {/* Active Alignment Laser Guides (glow only during lowering drops) */}
      <g data-laser-guides="true" stroke={brass} strokeWidth=".85" strokeDasharray="3 4">
        <path d="M168 104V520M704 104V520M435 104V396" />
      </g>

      <g data-crane-trolley="true">
        {/* Trolley Carriage riding Bottom Jib Rail (centered at x=435, y=104) */}
        <rect x="411" y="96" width="48" height="12" fill={forest} stroke={forest} />
        <circle cx="419" cy="104" r="2.8" fill={brass} stroke="none" />
        <circle cx="451" cy="104" r="2.8" fill={brass} stroke="none" />

        {/* Zero-offset nested origin right under trolley bottom center (435, 104) */}
        <g transform="translate(435, 104)">
          {/* Dual Steel Tension Cables (length = 300 units, always locked to hook top) */}
          <g data-hoist-cable="true" style={{ transformOrigin: "0px 0px" }}>
            <line x1="-5" y1="0" x2="-5" y2="300" stroke={forest} strokeWidth="1.3" />
            <line x1="5" y1="0" x2="5" y2="300" stroke={forest} strokeWidth="1.3" />
          </g>

          {/* Hook Block & Rigging Assembly (tracks cable tip: y = 300 * scaleY) */}
          <g data-hoist-hook="true">
            {/* PAYLOAD A: Suspended First-Floor Deck (aligned pixel-flush at hookY = 193.6) */}
            <g data-payload-slab="true">
              <g transform="translate(-435, -297.6)">
                {/* Rear bridle sling drawn behind slab */}
                <path
                  stroke={brass}
                  strokeWidth="1.05"
                  d={`M435 327.6L${slabC3[0]},${slabC3[1]}`}
                />
                {vSolid(-29, -22, 463, 290, 289, 315, paper, sand)}
                <path d={vLine([434, 310, -22], [-29, 310, -22], [-29, 310, 268])} />
                {/* 3 Front taut rigging slings drawn cleanly OVER slab */}
                <path
                  stroke={brass}
                  strokeWidth="1.1"
                  d={`M435 327.6L${slabC0[0]},${slabC0[1]}M435 327.6L${slabC1[0]},${slabC1[1]}M435 327.6L${slabC2[0]},${slabC2[1]}`}
                />
              </g>
            </g>

            {/* PAYLOAD B: Suspended Overhanging Crown Roof Canopy (aligned flush at hookY = 86) */}
            <g data-payload-roof="true">
              <g transform="translate(-435, -190)">
                <path
                  stroke={brass}
                  strokeWidth="1.05"
                  d={`M435 220L${roofC3[0]},${roofC3[1]}`}
                />
                {vSolid(-14, -18, 437, 261, 124, 155, paper, sand)}
                <path
                  strokeWidth="3.2"
                  d={vLine([416, 155, -17], [-14, 155, -17], [-14, 155, 237])}
                />
                <path
                  stroke={brass}
                  strokeWidth="1.1"
                  d={`M435 220L${roofC0[0]},${roofC0[1]}M435 220L${roofC1[0]},${roofC1[1]}M435 220L${roofC2[0]},${roofC2[1]}`}
                />
              </g>
            </g>

            {/* Forged Pulley Housing, Sheave Pin & Shackle Ring ALWAYS rendered on top at (0, 0..32) */}
            <rect x="-10" y="0" width="20" height="16" fill={brass} stroke={forest} />
            <circle cx="0" cy="8" r="3.5" fill={forest} stroke="none" />
            <path
              stroke={forest}
              strokeWidth="1.6"
              d="M0 16v9c0 3-3 5-5.5 5a4.5 4.5 0 0 1 0-9"
            />
            <circle
              cx="0"
              cy="30"
              r="2.6"
              fill={forest}
              stroke={brass}
              strokeWidth=".9"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
