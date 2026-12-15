export type FloorId = "base" | "storey" | "roof";

interface FloorMeta {
  id: FloorId;
  numeral: string;
  label: string;
  title: string;
}

export const FLOOR_CUTAWAYS: readonly FloorMeta[] = [
  {
    id: "base",
    numeral: "00",
    label: "Ground Floor",
    title: "Ground Pavilion — 3D Room Cutaway",
  },
  {
    id: "storey",
    numeral: "01",
    label: "First Floor",
    title: "Private Suites & Void — 3D Room Cutaway",
  },
  {
    id: "roof",
    numeral: "02",
    label: "Terrace & Skylight",
    title: "Terrace Canopy — 3D Structure Cutaway",
  },
] as const;

type P3 = [number, number, number];

const ink = "var(--color-forest)";
const brass = "var(--color-gold)";
const paper = "var(--paper)";
const sand = "var(--color-beige)";
const shade = "var(--shade)";
const deep = "var(--deep)";
const glass = "var(--glass)";

/**
 * Steep high-angle vertical bird's-eye 3D projection (~55deg camera pitch),
 * aligned identically with Residence.tsx compass axes so clicking any floor
 * pitches straight overhead into its true 3D room volume.
 * x: -34..421 (long front-left), z: -23..268 (courtyard return), elev >= 0 upward.
 */
function bird([x, elev, z]: P3): string {
  const u = x + 34;
  const v = z + 23;
  const px = Math.round((520 - u * 0.84 + v * 1.02) * 10) / 10;
  const py = Math.round((512 - u * 0.44 - v * 0.5 - elev * 0.82) * 10) / 10;
  return `${px},${py}`;
}

function birdXY([x, elev, z]: P3): [number, number] {
  const u = x + 34;
  const v = z + 23;
  return [
    Math.round((520 - u * 0.84 + v * 1.02) * 10) / 10,
    Math.round((512 - u * 0.44 - v * 0.5 - elev * 0.82) * 10) / 10,
  ];
}

const p = (...pts: P3[]) => "M" + pts.map(bird).join("L");
const pClose = (...pts: P3[]) => p(...pts) + "Z";

/** True 3D extruded architectural block visible from steep overhead vertical camera. */
function vol(
  x: number,
  z: number,
  w: number,
  d: number,
  bottomElev: number,
  topElev: number,
  fills: { cap?: string; left?: string; right?: string; stroke?: string } = {},
) {
  const cap = fills.cap ?? paper;
  const left = fills.left ?? sand;
  const right = fills.right ?? shade;
  const strokeColor = fills.stroke ?? ink;

  return (
    <g stroke={strokeColor} strokeWidth="1.05" strokeLinejoin="round">
      {/* Front-left face (facing low-z toward camera) */}
      <path
        fill={left}
        d={pClose(
          [x, topElev, z],
          [x + w, topElev, z],
          [x + w, bottomElev, z],
          [x, bottomElev, z],
        )}
      />
      {/* Front-right face (facing low-x toward camera) */}
      <path
        fill={right}
        d={pClose(
          [x, topElev, z],
          [x, topElev, z + d],
          [x, bottomElev, z + d],
          [x, bottomElev, z],
        )}
      />
      {/* Overhead visible top surface / architectural section cut cap */}
      <path
        fill={cap}
        d={pClose(
          [x, topElev, z],
          [x + w, topElev, z],
          [x + w, topElev, z + d],
          [x, topElev, z + d],
        )}
      />
    </g>
  );
}

/** Room callout leader rising slightly off the 3D cutaway geometry. */
function Callout({
  at,
  label,
  dx = 0,
  dy = -26,
}: {
  at: P3;
  label: string;
  dx?: number;
  dy?: number;
}) {
  const [x, y] = birdXY(at);
  const tx = x + dx;
  const ty = y + dy;
  return (
    <g data-cutaway-label="true">
      <line x1={x} y1={y} x2={tx} y2={ty} stroke={brass} strokeWidth="1" />
      <circle cx={x} cy={y} r="2.8" fill={brass} stroke="none" />
      <text
        x={tx}
        y={ty - 6}
        textAnchor="middle"
        fill={ink}
        stroke="none"
        fontSize="10"
        fontWeight="500"
        letterSpacing="1.6"
      >
        {label}
      </text>
    </g>
  );
}

function Ground3DCutaway() {
  return (
    <svg
      viewBox="0 0 940 580"
      className="cutaway-svg"
      fill="none"
      role="img"
      aria-label="Vertical 3D architectural cutaway of Ground Floor showing entrance steps, living salon, dining, kitchen island, floating stairs, and structural columns"
    >
      {/* Survey Axis Grid Around Footprint */}
      <g data-cutaway-part="grid" stroke={brass} strokeWidth=".75" opacity=".68">
        <path
          strokeDasharray="6 4 2 4"
          d={
            p([-70, 0, -55], [460, 0, -55]) +
            p([-70, 0, 290], [460, 0, 290]) +
            p([-65, 0, -55], [-65, 0, 295]) +
            p([450, 0, -55], [450, 0, 295])
          }
        />
      </g>

      {/* Main Ground Plinth Slab + Courtyard Reflecting Verandah */}
      <g data-cutaway-part="slab">
        {vol(-34, -23, 455, 291, -18, 0, { cap: sand, left: paper, right: shade })}
        {/* Interior Polished Floor Zone Boundary */}
        <path
          fill={paper}
          stroke={ink}
          strokeWidth=".9"
          d={pClose([40, 1, 20], [385, 1, 20], [385, 1, 232], [40, 1, 232])}
        />
        {/* 5 Entry Approach Steps at Pivot Threshold */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            {vol(204, -85 + i * 14, 165, 16, -24 + i * 5, -18 + i * 5, {
              cap: i % 2 === 0 ? paper : sand,
              left: paper,
              right: shade,
            })}
          </g>
        ))}
      </g>

      {/* Back & Side Tall Architectural Cut Walls (Sectioned cleanly at y=74 with dark Forest cut rim!) */}
      <g data-cutaway-part="walls">
        {/* Rear long gallery wall (top-right + top-left boundary) */}
        {vol(40, 222, 345, 10, 0, 76, { cap: ink, left: sand, right: shade })}
        {/* Far-left return masonry wall */}
        {vol(375, 20, 10, 212, 0, 76, { cap: ink, left: paper, right: sand })}
        {/* Acoustic fluted interior partition separating Kitchen & Living Salon */}
        {vol(206, 134, 118, 10, 0, 68, { cap: ink, left: paper, right: shade })}
        {/* Dining/Lounge divider fin */}
        {vol(164, 48, 10, 96, 0, 66, { cap: ink, left: sand, right: shade })}

        {/* Back-row dark structural columns */}
        {vol(338, 198, 14, 14, 0, 82, { cap: brass, left: ink, right: deep })}
        {vol(204, 198, 14, 14, 0, 82, { cap: brass, left: ink, right: deep })}
        {vol(64, 198, 14, 14, 0, 82, { cap: brass, left: ink, right: deep })}
      </g>

      {/* Full 3D Extruded Interior Rooms (Ordered back-to-front along u+v) */}
      <g data-cutaway-part="rooms">
        {/* SHOW KITCHEN (Back-left corner behind Kitchen Partition) */}
        {/* Full pantry cabinetry counter */}
        {vol(236, 196, 132, 24, 0, 32, { cap: paper, left: sand, right: shade })}
        {/* Central monolithic stone Kitchen Island */}
        {vol(248, 152, 92, 28, 0, 30, { cap: sand, left: paper, right: shade })}
        {/* Hob & sunken brass sink markings cleanly on island top */}
        <path
          stroke={brass}
          strokeWidth="1.2"
          d={pClose([258, 31, 158], [288, 31, 158], [288, 31, 174], [258, 31, 174])}
        />

        {/* FLOATING ARCHITECTURAL STAIRCASE CORE (Center-left flight rising to +90) */}
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            {vol(244 + i * 11, 56, 14, 48, i * 10, i * 10 + 7, {
              cap: i % 2 === 0 ? paper : sand,
              left: paper,
              right: shade,
            })}
          </g>
        ))}
        <path
          stroke={brass}
          strokeWidth="1.6"
          d={p([244, 34, 56], [338, 118, 56])}
        />

        {/* DINING PAVILION (Back-right sunlit courtyard wing) */}
        {vol(78, 148, 72, 40, 22, 28, { cap: sand, left: paper, right: shade })}
        {vol(86, 156, 10, 24, 0, 22, { cap: ink, left: deep, right: ink })}
        {vol(132, 156, 10, 24, 0, 22, { cap: ink, left: deep, right: ink })}
        {/* Minimalist dining bench/seating blocks */}
        {vol(84, 132, 60, 12, 0, 14, { cap: paper, left: sand, right: shade })}

        {/* LIVING SALON (Front-right double-aspect zone) */}
        {/* Carpet floor frame inlay */}
        <path
          stroke={brass}
          strokeWidth=".95"
          strokeDasharray="4 3"
          d={pClose([62, 1, 46], [154, 1, 46], [154, 1, 136], [62, 1, 136])}
        />
        {/* L-shaped low architectural sofa + backrest cushions */}
        {vol(70, 56, 78, 26, 0, 24, { cap: sand, left: paper, right: shade })}
        {vol(70, 56, 26, 68, 0, 24, { cap: sand, left: paper, right: shade })}
        {/* Sofa backrest spine */}
        {vol(70, 52, 78, 8, 24, 34, { cap: paper, left: sand, right: shade })}
        {/* Travertine coffee slab */}
        {vol(104, 92, 42, 28, 0, 14, { cap: paper, left: sand, right: shade })}

        {/* Front Structural Column Anchors + Pivot Entrance Threshold */}
        {vol(338, 36, 14, 14, 0, 82, { cap: brass, left: ink, right: deep })}
        {vol(188, 36, 14, 14, 0, 82, { cap: brass, left: ink, right: deep })}
        {vol(48, 36, 14, 14, 0, 82, { cap: brass, left: ink, right: deep })}

        {/* Main Entrance Dark Forest Pivot Door (ajar in 3D!) + Threshold Fin */}
        {vol(308, 4, 36, 12, 0, 74, { cap: ink, left: ink, right: deep })}
        <path stroke={brass} strokeWidth="2" d={p([314, 24, 4], [314, 58, 4])} />
      </g>

      {/* Low Foreground Glass Sill & Courtyard Planter (Sectioned cleanly low so rooms shine!) */}
      <g data-cutaway-part="foreground">
        {/* Low sectioned courtyard planter bed */}
        {vol(-18, -10, 122, 18, 0, 18, { cap: sand, left: paper, right: shade })}
        {/* Translucent low glass facade sill outline indicating window boundary */}
        <path
          stroke={ink}
          strokeWidth="1.2"
          fill={glass}
          fillOpacity=".22"
          d={
            pClose([60, 0, 28], [190, 0, 28], [190, 20, 28], [60, 20, 28]) +
            pClose([40, 0, 28], [40, 0, 200], [40, 20, 200], [40, 20, 28])
          }
        />
      </g>

      {/* Architectural 3D Callout Labels */}
      <g>
        <Callout at={[326, 74, 26]} label="FOYER ENTRY" dy={-22} />
        <Callout at={[294, 95, 76]} label="STAIR CORE ↑" dy={-26} />
        <Callout at={[296, 36, 174]} label="SHOW KITCHEN" dx={-18} dy={-34} />
        <Callout at={[114, 36, 168]} label="DINING COURT" dx={18} dy={-30} />
        <Callout at={[112, 32, 92]} label="LIVING SALON" dx={24} dy={-24} />
      </g>
    </svg>
  );
}

function FirstFloor3DCutaway() {
  return (
    <svg
      viewBox="0 0 940 580"
      className="cutaway-svg"
      fill="none"
      role="img"
      aria-label="Vertical 3D architectural cutaway of First Floor showing master suite, walk-in wardrobe, en-suite bath, private study, wrap balcony, and double-height living void"
    >
      <g data-cutaway-part="grid" stroke={brass} strokeWidth=".75" opacity=".68">
        <path
          strokeDasharray="6 4 2 4"
          d={
            p([-70, 0, -55], [460, 0, -55]) +
            p([-70, 0, 290], [460, 0, 290]) +
            p([-65, 0, -55], [-65, 0, 295]) +
            p([450, 0, -55], [450, 0, 295])
          }
        />
      </g>

      {/* Cantilevered Balcony Slab Deck + Deep Sunken Double-Height Living Void Well! */}
      <g data-cutaway-part="slab">
        {vol(-29, -22, 463, 290, -18, 0, { cap: sand, left: paper, right: shade })}
        <path
          fill={paper}
          stroke={ink}
          strokeWidth=".95"
          d={pClose([40, 1, 20], [385, 1, 20], [385, 1, 232], [40, 1, 232])}
        />

        {/* Real Cut-Out Double-Height Void Pit Looking Down to Ground Living Salon! */}
        <path
          fill={deep}
          fillOpacity=".32"
          stroke={brass}
          strokeWidth="1.4"
          d={pClose([58, 2, 38], [180, 2, 38], [180, 2, 134], [58, 2, 134])}
        />
        <path
          stroke={brass}
          strokeWidth=".9"
          strokeDasharray="5 4"
          d={p([58, 2, 38], [180, 2, 134]) + p([180, 2, 38], [58, 2, 134])}
        />
        {/* Recessed Staircase Landing Opening */}
        <path
          fill={deep}
          fillOpacity=".24"
          stroke={ink}
          strokeWidth="1.15"
          d={pClose([236, 2, 48], [336, 2, 48], [336, 2, 108], [236, 2, 108])}
        />
      </g>

      {/* Suite Sectioned Partition Walls & Structural Column Grid */}
      <g data-cutaway-part="walls">
        {vol(40, 222, 345, 10, 0, 74, { cap: ink, left: sand, right: shade })}
        {vol(375, 20, 10, 212, 0, 74, { cap: ink, left: paper, right: sand })}
        {/* Master Suite Dividing Wall */}
        {vol(194, 40, 10, 182, 0, 70, { cap: ink, left: paper, right: shade })}
        {/* Dressing Wardrobe Core Wall */}
        {vol(204, 126, 172, 10, 0, 68, { cap: ink, left: sand, right: shade })}

        {vol(338, 198, 14, 14, 0, 80, { cap: brass, left: ink, right: deep })}
        {vol(204, 198, 14, 14, 0, 80, { cap: brass, left: ink, right: deep })}
        {vol(64, 198, 14, 14, 0, 80, { cap: brass, left: ink, right: deep })}
      </g>

      {/* Upper Level Extruded 3D Rooms */}
      <g data-cutaway-part="rooms">
        {/* MASTER SUITE & FLUTED HEADBOARD WALL (Back-right wing) */}
        {vol(58, 152, 126, 70, 0, 4, { cap: paper, left: sand, right: shade })}
        {/* Bed Platform + Mattress + Twin Side Plinths */}
        {vol(78, 156, 78, 56, 4, 22, { cap: sand, left: paper, right: shade })}
        {vol(84, 198, 66, 14, 22, 34, { cap: paper, left: sand, right: shade })}
        {vol(56, 192, 18, 18, 4, 20, { cap: sand, left: paper, right: shade })}
        {vol(160, 192, 18, 18, 4, 20, { cap: sand, left: paper, right: shade })}

        {/* WALK-IN WARDROBE CABINETRY (Back-left corner) */}
        {vol(298, 196, 72, 22, 0, 56, { cap: paper, left: sand, right: shade })}
        {vol(298, 142, 72, 18, 0, 56, { cap: paper, left: sand, right: shade })}

        {/* EN-SUITE COURTYARD BATH (Mid-left behind suite wall) */}
        {/* Sculpted soaking tub volume */}
        {vol(214, 186, 62, 30, 0, 22, { cap: paper, left: sand, right: shade })}
        <path
          fill={brass}
          fillOpacity=".22"
          stroke={brass}
          strokeWidth="1.1"
          d={pClose([222, 23, 192], [268, 23, 192], [268, 23, 210], [222, 23, 210])}
        />
        {/* Floating stone dual vanity counter */}
        {vol(214, 142, 66, 20, 12, 28, { cap: sand, left: paper, right: shade })}

        {/* PRIVATE STUDY & WORKBENCH (Front-left wing beside stair core) */}
        {vol(238, 26, 108, 22, 18, 25, { cap: sand, left: paper, right: shade })}
        {vol(242, 30, 10, 14, 0, 18, { cap: ink, left: deep, right: ink })}
        {vol(332, 30, 10, 14, 0, 18, { cap: ink, left: deep, right: ink })}
        {/* Reading seat block */}
        {vol(214, 62, 24, 24, 0, 18, { cap: paper, left: sand, right: shade })}
      </g>

      {/* Front Glass Balcony Rail & Structural Piers (Sectioned cleanly low) */}
      <g data-cutaway-part="foreground">
        {vol(338, 36, 14, 14, 0, 80, { cap: brass, left: ink, right: deep })}
        {vol(48, 36, 14, 14, 0, 80, { cap: brass, left: ink, right: deep })}
        <path
          fill={paper}
          fillOpacity=".32"
          stroke={ink}
          strokeWidth="1.35"
          d={
            pClose([218, 0, -16], [-21, 0, -16], [-21, 24, -16], [218, 24, -16]) +
            pClose([-21, 0, -16], [-21, 0, 124], [-21, 24, 124], [-21, 24, -16])
          }
        />
      </g>

      <g>
        <Callout at={[286, 40, 78]} label="STAIR LANDING ↓" dy={-28} />
        <Callout at={[334, 62, 198]} label="WARDROBE" dx={-12} dy={-34} />
        <Callout at={[245, 32, 196]} label="EN-SUITE BATH" dy={-34} />
        <Callout at={[120, 40, 190]} label="MASTER SUITE" dx={16} dy={-32} />
        <Callout at={[116, 10, 84]} label="DOUBLE-HEIGHT VOID" dx={20} dy={-24} />
        <Callout at={[292, 30, 36]} label="PRIVATE STUDY" dy={-24} />
      </g>
    </svg>
  );
}

function Roof3DCutaway() {
  return (
    <svg
      viewBox="0 0 940 580"
      className="cutaway-svg"
      fill="none"
      role="img"
      aria-label="Vertical 3D architectural cutaway of Terrace Canopy showing penthouse pavilion, timber louver pergola, and north-light skylight frame"
    >
      <g data-cutaway-part="grid" stroke={brass} strokeWidth=".75" opacity=".68">
        <path
          strokeDasharray="6 4 2 4"
          d={
            p([-50, 0, -45], [440, 0, -45]) +
            p([-50, 0, 270], [440, 0, 270]) +
            p([-45, 0, -45], [-45, 0, 275]) +
            p([440, 0, -45], [440, 0, 275])
          }
        />
      </g>

      {/* Main Cantilevered Solar Roof Deck */}
      <g data-cutaway-part="slab">
        {vol(-14, -18, 437, 261, -22, 0, { cap: paper, left: sand, right: shade })}
        <path
          fill={sand}
          fillOpacity=".48"
          stroke={brass}
          strokeWidth="1.2"
          d={pClose([4, 1, -2], [404, 1, -2], [404, 1, 224], [4, 1, 224])}
        />
      </g>

      {/* Cut-Open Penthouse Pavilion & Exposed Pergola Louvres */}
      <g data-cutaway-part="walls">
        {vol(224, 55, 164, 139, 0, 56, { cap: ink, left: sand, right: shade })}
        {/* Sunlit open skylight well inside penthouse crown */}
        <path
          fill={brass}
          fillOpacity=".22"
          stroke={brass}
          strokeWidth="1.4"
          d={pClose([244, 57, 74], [368, 57, 74], [368, 57, 174], [244, 57, 174])}
        />
        <path
          stroke={ink}
          strokeWidth="1"
          d={
            p([284, 57, 74], [284, 57, 174]) +
            p([328, 57, 74], [328, 57, 174]) +
            p([244, 57, 124], [368, 57, 124])
          }
        />
      </g>

      <g data-cutaway-part="rooms">
        {/* Stepped Timber Pergola Shading Louvers Across Courtyard Zone */}
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i}>
            {vol(28 + i * 15, 22, 6, 176, 12, 26, {
              cap: paper,
              left: deep,
              right: sand,
            })}
          </g>
        ))}
        {/* Terrace Coping Border Parapet Beams */}
        {vol(16, 16, 184, 8, 0, 16, { cap: ink, left: sand, right: shade })}
        {vol(16, 198, 184, 8, 0, 16, { cap: ink, left: sand, right: shade })}
      </g>

      <g>
        <Callout at={[306, 62, 124]} label="DAYLIGHT SKYLIGHT" dy={-30} />
        <Callout at={[116, 32, 110]} label="TIMBER LOUVER PERGOLA" dy={-32} />
        <Callout at={[88, 6, 24]} label="SOLAR TERRACE DECK" dx={20} dy={-22} />
      </g>
    </svg>
  );
}

interface FloorCutaway3DProps {
  activeFloor: FloorId | null;
  onSelectFloor: (floor: FloorId) => void;
  onClose: () => void;
}

export function FloorCutaway3D({
  activeFloor,
  onSelectFloor,
  onClose,
}: FloorCutaway3DProps) {
  const current = FLOOR_CUTAWAYS.find((f) => f.id === activeFloor) ?? FLOOR_CUTAWAYS[0]!;
  const isOpen = activeFloor !== null;

  return (
    <div
      className="cutaway-stage"
      aria-hidden={!isOpen}
      data-open={isOpen}
      data-floor={activeFloor ?? "none"}
    >
      <div className="cutaway-bar">
        <div className="cutaway-meta">
          <p className="kicker">
            3D Vertical Cutaway <i className="dot" /> Level {current.numeral}
          </p>
          <h2 className="cutaway-title">{current.title}</h2>
        </div>

        <div className="cutaway-controls">
          <div className="plan-tabs" role="tablist" aria-label="3D floor cutaway selector">
            {FLOOR_CUTAWAYS.map((plan) => (
              <button
                key={plan.id}
                type="button"
                role="tab"
                aria-selected={activeFloor === plan.id}
                onClick={() => onSelectFloor(plan.id)}
                tabIndex={isOpen ? 0 : -1}
              >
                <span>{plan.numeral}</span> {plan.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="plan-close"
            onClick={onClose}
            aria-label="Return to full 3D building stack"
            tabIndex={isOpen ? 0 : -1}
          >
            <span aria-hidden="true">&#8592;</span> Full 3D Stack
          </button>
        </div>
      </div>

      <div className="cutaway-canvas-wrap">
        <div className="cutaway-3d-tilt" key={current.id}>
          {current.id === "storey" ? (
            <FirstFloor3DCutaway />
          ) : current.id === "roof" ? (
            <Roof3DCutaway />
          ) : (
            <Ground3DCutaway />
          )}
        </div>
      </div>
    </div>
  );
}
