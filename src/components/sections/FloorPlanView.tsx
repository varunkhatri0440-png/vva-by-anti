export type FloorId = "base" | "storey" | "roof";

interface FloorPlanMeta {
  id: FloorId;
  numeral: string;
  label: string;
  title: string;
  subtitle: string;
  zones: readonly string[];
}

export const FLOOR_PLANS: readonly FloorPlanMeta[] = [
  {
    id: "base",
    numeral: "00",
    label: "Ground Floor",
    title: "Ground Pavilion Plan",
    subtitle:
      "Public threshold, living salon, dining court, show kitchen, and ascending stair core.",
    zones: [
      "Pivot Entry Foyer",
      "Double-Aspect Living Salon",
      "Show Kitchen & Stone Island",
      "Dining Pavilion & Verandah",
    ],
  },
  {
    id: "storey",
    numeral: "01",
    label: "First Floor",
    title: "Private Suites Plan",
    subtitle:
      "Acoustic sleeping sanctuary, dressing gallery, double-height void overlooking Ground Salon, and study terrace.",
    zones: [
      "Master Suite & Headboard Alcove",
      "Walk-In Wardrobe & En-Suite",
      "Double-Height Salon Void",
      "Private Study & Wrap Balcony",
    ],
  },
  {
    id: "roof",
    numeral: "02",
    label: "Terrace & Skylight",
    title: "Roof Canopy Plan",
    subtitle:
      "Cantilevered solar overhang, timber pergola bay, and daylight shaft directly above stair core.",
    zones: [
      "Penthouse Stair Pavilion",
      "Daylight Skylight Shaft",
      "Timber Louver Pergola",
      "Sloped Terrace Coping",
    ],
  },
] as const;

const ink = "var(--color-forest)";
const brass = "var(--color-gold)";
const paper = "var(--paper)";
const sand = "var(--color-beige)";
const shade = "var(--shade)";
const deep = "var(--deep)";

function StructuralColumns() {
  const cols: readonly [number, number][] = [
    [164, 134],
    [400, 134],
    [680, 134],
    [164, 410],
    [400, 410],
    [680, 410],
  ];
  return (
    <g data-plan-wall="columns" fill={ink} stroke="none">
      {cols.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="14" height="14" />
      ))}
    </g>
  );
}

function GroundFloorPlanSvg() {
  return (
    <svg
      viewBox="0 0 920 540"
      className="floorplan-svg"
      fill="none"
      role="img"
      aria-label="Vertical architectural plan of Ground Floor rooms, kitchen island, living salon, dining, and floating staircase"
    >
      {/* Survey Grid & Axis Datum */}
      <g data-plan-axis="true" stroke={brass} strokeWidth=".75" opacity=".7">
        <path
          strokeDasharray="6 4 2 4"
          d="M171 68V478M407 68V478M687 68V478M96 141H812M96 276H812M96 417H812"
        />
        {/* Vertical Section Callout Markers */}
        <circle cx="848" cy="124" r="24" strokeWidth=".9" />
        <path d="M848 92v64M848 100l6 14h-12z" fill={brass} stroke="none" />
        <text
          x="848"
          y="164"
          textAnchor="middle"
          fill={ink}
          fontSize="10"
          letterSpacing="2"
        >
          N
        </text>
      </g>

      {/* Outer Plinth Terrace, Steps & Verandah Apron */}
      <g data-plan-wall="plinth">
        <rect
          x="120"
          y="96"
          width="664"
          height="364"
          fill={sand}
          fillOpacity=".5"
          stroke={ink}
          strokeWidth="1.15"
        />
        <rect
          x="164"
          y="134"
          width="530"
          height="290"
          fill={paper}
          stroke={ink}
          strokeWidth="1.2"
        />
        {/* Stepped Exterior Entry Treads (Bottom-Left Entry Approach) */}
        {[0, 1, 2, 3].map((step) => (
          <rect
            key={step}
            x={198}
            y={424 + step * 11}
            width={108}
            height={11}
            fill={step % 2 === 0 ? paper : sand}
            stroke={ink}
            strokeWidth=".9"
          />
        ))}
        {/* Reflecting Court Planter on East Front */}
        <rect
          x="520"
          y="424"
          width="174"
          height="24"
          fill={shade}
          fillOpacity=".35"
          stroke={ink}
          strokeWidth=".9"
        />
      </g>

      {/* Primary Load-Bearing & Partition Cut Walls */}
      <g data-plan-wall="true">
        {/* Exterior Masonry Cut Walls */}
        <path
          fill={ink}
          d="M164 134h530v8H164z M164 134h8v290h-8z M686 134h8v144h-8z M164 416h44v8h-44z M308 416h126v8h-126z"
        />
        {/* Glass Courtyard Curtain Openings */}
        <path
          stroke={ink}
          strokeWidth="2"
          d="M434 420h256 M690 278v142"
        />
        <path stroke={brass} strokeWidth="1" d="M434 424h256 M694 278v142" />

        {/* Acoustic Interior Room Partitions */}
        <rect x="394" y="134" width="10" height="162" fill={ink} />
        <rect x="172" y="270" width="178" height="10" fill={ink} />
        <rect x="394" y="328" width="10" height="88" fill={ink} />

        {/* Main Pivot Entrance Door + 90-deg Brass Swing Arc */}
        <path stroke={ink} strokeWidth="2.5" d="M232 420v-48" />
        <path
          stroke={brass}
          strokeWidth="1"
          strokeDasharray="4 3"
          d="M232 372A48 48 0 0 1 280 420"
        />
        {/* Powder / Lobby Swing Door */}
        <path stroke={ink} strokeWidth="1.6" d="M350 274h-34" />
        <path
          stroke={brass}
          strokeWidth=".9"
          strokeDasharray="3 3"
          d="M316 274A34 34 0 0 0 350 308"
        />
      </g>

      <StructuralColumns />

      {/* Ground Rooms & Custom Furniture / Millwork Layout */}
      <g data-plan-furniture="true">
        {/* Show Kitchen Pantry Wall & Center Stone Island */}
        <rect
          x="178"
          y="144"
          width="176"
          height="32"
          fill={sand}
          stroke={ink}
          strokeWidth="1"
        />
        <rect
          x="208"
          y="206"
          width="136"
          height="42"
          fill={paper}
          stroke={ink}
          strokeWidth="1.2"
        />
        <circle cx="242" cy="227" r="7" stroke={brass} strokeWidth="1.1" />
        <circle cx="262" cy="227" r="7" stroke={brass} strokeWidth="1.1" />
        <rect
          x="294"
          y="214"
          width="34"
          height="24"
          stroke={ink}
          strokeWidth=".85"
        />

        {/* Living Salon L-Sectional Sofa, Lounge Carpet & Travertine Table */}
        <rect
          x="438"
          y="256"
          width="216"
          height="136"
          fill="none"
          stroke={brass}
          strokeWidth=".9"
          strokeDasharray="3 3"
        />
        <path
          fill={sand}
          stroke={ink}
          strokeWidth="1.15"
          d="M454 274h164v34H488v68h-34z"
        />
        <rect
          x="512"
          y="326"
          width="78"
          height="42"
          fill={paper}
          stroke={ink}
          strokeWidth="1.15"
        />

        {/* Dining Room 8-Seater Monolith */}
        <rect
          x="456"
          y="162"
          width="162"
          height="54"
          fill={sand}
          stroke={ink}
          strokeWidth="1.2"
        />
        {[0, 1, 2, 3].map((s) => (
          <g key={s} fill={paper} stroke={ink} strokeWidth=".9">
            <rect x={468 + s * 38} y={148} width={22} height={10} />
            <rect x={468 + s * 38} y={220} width={22} height={10} />
          </g>
        ))}

        {/* Floating Architectural Staircase Flight Up to Level 01 */}
        {Array.from({ length: 9 }, (_, i) => (
          <rect
            key={i}
            x={216 + i * 16}
            y={308}
            width={16}
            height={58}
            fill={i % 2 === 0 ? paper : sand}
            stroke={ink}
            strokeWidth=".9"
          />
        ))}
        <path stroke={brass} strokeWidth="1.4" d="M224 337h130l-10-6m10 6l-10 6" />
      </g>

      {/* Architectural Typography Callouts */}
      <g
        data-plan-label="true"
        fill={ink}
        fontSize="10"
        fontWeight="500"
        letterSpacing="1.6"
      >
        <text x="276" y="196" textAnchor="middle">
          SHOW KITCHEN
        </text>
        <text x="537" y="193" textAnchor="middle">
          DINING PAVILION
        </text>
        <text x="290" y="299" textAnchor="middle">
          STAIR CORE UP
        </text>
        <text x="550" y="352" textAnchor="middle">
          LIVING SALON
        </text>
        <text x="274" y="402" textAnchor="middle">
          FOYER ENTRY
        </text>
        <text x="606" y="440" textAnchor="middle" fill={deep}>
          REFLECTING COURT
        </text>
      </g>

      {/* Plan Scale Bar */}
      <g data-plan-axis="scale" stroke={brass} strokeWidth=".95">
        <path d="M164 500H694M164 490v20M407 490v20M694 490v20" />
      </g>
    </svg>
  );
}

function FirstFloorPlanSvg() {
  return (
    <svg
      viewBox="0 0 920 540"
      className="floorplan-svg"
      fill="none"
      role="img"
      aria-label="Vertical architectural plan of First Floor master suite, wardrobe, en-suite bath, study, balcony deck, and double-height living void"
    >
      {/* Survey Axis Matching Level 00 Columns Below */}
      <g data-plan-axis="true" stroke={brass} strokeWidth=".75" opacity=".7">
        <path
          strokeDasharray="6 4 2 4"
          d="M171 68V478M407 68V478M687 68V478M96 141H812M96 276H812M96 417H812"
        />
        <circle cx="848" cy="124" r="24" strokeWidth=".9" />
        <path d="M848 92v64M848 100l6 14h-12z" fill={brass} stroke="none" />
        <text
          x="848"
          y="164"
          textAnchor="middle"
          fill={ink}
          fontSize="10"
          letterSpacing="2"
        >
          N
        </text>
      </g>

      {/* Upper Balcony Cantilevered Wrap & Main Floor Plate */}
      <g data-plan-wall="slab">
        <rect
          x="136"
          y="108"
          width="606"
          height="358"
          fill={sand}
          fillOpacity=".48"
          stroke={ink}
          strokeWidth="1.15"
        />
        <rect
          x="164"
          y="134"
          width="530"
          height="290"
          fill={paper}
          stroke={ink}
          strokeWidth="1.2"
        />
        {/* Glass Balustrade Line Around Balcony */}
        <path
          stroke={brass}
          strokeWidth="1.6"
          d="M136 466h580V128"
        />
      </g>

      {/* Suite Walls & Double-Height Cutout Geometry */}
      <g data-plan-wall="true">
        <path
          fill={ink}
          d="M164 134h530v8H164z M164 134h8v290h-8z M686 134h8v144h-8z M164 416h244v8H164z"
        />
        {/* Courtyard Balcony Glazing */}
        <path stroke={ink} strokeWidth="2" d="M408 420h282 M690 278v142" />

        {/* Central Suite Divider & Wardrobe Core Walls */}
        <rect x="394" y="134" width="10" height="282" fill={ink} />
        <rect x="172" y="256" width="222" height="10" fill={ink} />
        <rect x="528" y="274" width="160" height="8" fill={ink} />

        {/* Bedroom & Bath Swing Doors */}
        <path stroke={ink} strokeWidth="1.8" d="M399 292h-38" />
        <path
          stroke={brass}
          strokeWidth="1"
          strokeDasharray="3 3"
          d="M361 292A38 38 0 0 0 399 330"
        />
        <path stroke={ink} strokeWidth="1.8" d="M312 261v-34" />
        <path
          stroke={brass}
          strokeWidth="1"
          strokeDasharray="3 3"
          d="M312 227A34 34 0 0 1 346 261"
        />
      </g>

      <StructuralColumns />

      {/* First Floor Suite Interiors & Double-Height Void */}
      <g data-plan-furniture="true">
        {/* Double-Height Cutout Overlooking Ground Living Salon */}
        <rect
          x="424"
          y="296"
          width="244"
          height="108"
          fill={shade}
          fillOpacity=".18"
          stroke={brass}
          strokeWidth="1.25"
        />
        <path
          stroke={brass}
          strokeWidth=".85"
          strokeDasharray="5 4"
          d="M424 296l244 108M668 296l-244 108"
        />

        {/* Stair Arrival Well Connecting From Ground */}
        {Array.from({ length: 8 }, (_, i) => (
          <rect
            key={i}
            x={216 + i * 16}
            y={292}
            width={16}
            height={54}
            fill={i % 2 === 0 ? paper : sand}
            stroke={ink}
            strokeWidth=".9"
          />
        ))}
        <path stroke={brass} strokeWidth="1.4" d="M342 319H224l10-6m-10 6l10 6" />

        {/* Master Suite Bed Plinth & Side Tables */}
        <rect
          x="520"
          y="152"
          width="110"
          height="92"
          fill={sand}
          stroke={ink}
          strokeWidth="1.2"
        />
        <rect x="530" y="152" width="90" height="22" fill={paper} stroke={ink} />
        <rect x="492" y="154" width="22" height="22" fill={paper} stroke={ink} />
        <rect x="636" y="154" width="22" height="22" fill={paper} stroke={ink} />

        {/* Walk-In Wardrobe Millwork Runs */}
        <rect x="184" y="150" width="94" height="24" fill={sand} stroke={ink} />
        <rect x="184" y="218" width="94" height="24" fill={sand} stroke={ink} />

        {/* En-Suite Courtyard Bath: Soaking Tub & Dual Vanity */}
        <rect x="296" y="148" width="84" height="36" fill={paper} stroke={ink} />
        <rect
          x="306"
          y="154"
          width="64"
          height="24"
          rx="10"
          fill={sand}
          stroke={brass}
          strokeWidth="1.1"
        />
        <rect x="294" y="220" width="88" height="26" fill={sand} stroke={ink} />

        {/* Study / Private Lounge Desk on Courtyard Front */}
        <rect x="190" y="366" width="118" height="32" fill={sand} stroke={ink} />
      </g>

      <g
        data-plan-label="true"
        fill={ink}
        fontSize="10"
        fontWeight="500"
        letterSpacing="1.6"
      >
        <text x="575" y="214" textAnchor="middle">
          MASTER SUITE
        </text>
        <text x="231" y="198" textAnchor="middle">
          WARDROBE
        </text>
        <text x="340" y="202" textAnchor="middle">
          EN-SUITE
        </text>
        <text x="280" y="284" textAnchor="middle">
          STAIR LANDING DN
        </text>
        <text x="248" y="386" textAnchor="middle">
          PRIVATE STUDY
        </text>
        <text x="546" y="354" textAnchor="middle" fill={deep}>
          OPEN TO SALON BELOW
        </text>
        <text x="546" y="450" textAnchor="middle" fill={deep}>
          WRAP BALCONY TERRACE
        </text>
      </g>

      <g data-plan-axis="scale" stroke={brass} strokeWidth=".95">
        <path d="M164 500H694M164 490v20M407 490v20M694 490v20" />
      </g>
    </svg>
  );
}

function RoofCanopyPlanSvg() {
  return (
    <svg
      viewBox="0 0 920 540"
      className="floorplan-svg"
      fill="none"
      role="img"
      aria-label="Vertical architectural plan of Terrace Canopy, skylight shaft, and timber louver pergola"
    >
      <g data-plan-axis="true" stroke={brass} strokeWidth=".75" opacity=".7">
        <path
          strokeDasharray="6 4 2 4"
          d="M171 68V478M407 68V478M687 68V478M96 141H812M96 417H812"
        />
        <circle cx="848" cy="124" r="24" strokeWidth=".9" />
        <path d="M848 92v64M848 100l6 14h-12z" fill={brass} stroke="none" />
        <text
          x="848"
          y="164"
          textAnchor="middle"
          fill={ink}
          fontSize="10"
          letterSpacing="2"
        >
          N
        </text>
      </g>

      <g data-plan-wall="terrace">
        <rect
          x="148"
          y="120"
          width="570"
          height="320"
          fill={paper}
          stroke={ink}
          strokeWidth="2.2"
        />
        <rect
          x="164"
          y="136"
          width="538"
          height="288"
          fill={sand}
          fillOpacity=".32"
          stroke={brass}
          strokeWidth="1"
        />
      </g>

      <StructuralColumns />

      <g data-plan-furniture="roof">
        {/* Penthouse Pavilion & Staircase Headroom */}
        <rect
          x="412"
          y="148"
          width="244"
          height="168"
          fill={sand}
          stroke={ink}
          strokeWidth="1.5"
        />
        {/* Recessed Skylight Glass Opening Over Void */}
        <rect
          x="442"
          y="176"
          width="184"
          height="112"
          fill={brass}
          fillOpacity=".18"
          stroke={brass}
          strokeWidth="1.35"
        />
        <path
          stroke={ink}
          strokeWidth=".9"
          d="M503 176v112M565 176v112M442 232h184"
        />

        {/* Timber Louver Pergola Ribs */}
        {Array.from({ length: 14 }, (_, i) => (
          <line
            key={i}
            x1={182 + i * 16}
            y1={152}
            x2={182 + i * 16}
            y2={296}
            stroke={ink}
            strokeWidth="1.4"
          />
        ))}

        {/* Terrace Drainage Ridges */}
        <path
          stroke={brass}
          strokeWidth=".85"
          strokeDasharray="4 4"
          d="M164 336H696M296 336l-132 88M540 336l156 88"
        />
      </g>

      <g
        data-plan-label="true"
        fill={ink}
        fontSize="10"
        fontWeight="500"
        letterSpacing="1.6"
      >
        <text x="286" y="226" textAnchor="middle">
          TIMBER PERGOLA
        </text>
        <text x="534" y="236" textAnchor="middle">
          DAYLIGHT SKYLIGHT
        </text>
        <text x="424" y="384" textAnchor="middle">
          INSULATED SOLAR TERRACE DECK
        </text>
      </g>

      <g data-plan-axis="scale" stroke={brass} strokeWidth=".95">
        <path d="M164 500H694M164 490v20M407 490v20M694 490v20" />
      </g>
    </svg>
  );
}

interface FloorPlanViewProps {
  activeFloor: FloorId | null;
  onSelectFloor: (floor: FloorId) => void;
  onClose: () => void;
}

export function FloorPlanView({
  activeFloor,
  onSelectFloor,
  onClose,
}: FloorPlanViewProps) {
  const current = FLOOR_PLANS.find((f) => f.id === activeFloor) ?? FLOOR_PLANS[0]!;
  const isOpen = activeFloor !== null;

  return (
    <div
      className="plan-stage"
      aria-hidden={!isOpen}
      data-open={isOpen}
      data-floor={activeFloor ?? "none"}
    >
      <div className="plan-stage-card">
        <header className="plan-stage-head">
          <div>
            <p className="kicker">
              Vertical Floor Plan <i className="dot" /> Level {current.numeral}
            </p>
            <h2 className="plan-stage-title">{current.title}</h2>
            <p className="plan-stage-sub">{current.subtitle}</p>
          </div>
          <div className="plan-stage-actions">
            <div className="plan-tabs" role="tablist" aria-label="Floor plan switcher">
              {FLOOR_PLANS.map((plan) => (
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
              aria-label="Return to 3D exploded view"
              tabIndex={isOpen ? 0 : -1}
            >
              <span aria-hidden="true">&#8592;</span> 3D Cutaway
            </button>
          </div>
        </header>

        <div className="plan-canvas" key={current.id}>
          {current.id === "storey" ? (
            <FirstFloorPlanSvg />
          ) : current.id === "roof" ? (
            <RoofCanopyPlanSvg />
          ) : (
            <GroundFloorPlanSvg />
          )}
        </div>

        <footer className="plan-zones">
          {current.zones.map((zone, idx) => (
            <div key={zone} className="plan-zone-item">
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <p>{zone}</p>
            </div>
          ))}
        </footer>
      </div>
    </div>
  );
}
