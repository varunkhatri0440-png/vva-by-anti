import { repeatSvg, STUDY_INK, type Point3 } from "@/components/studies/projection";
import { BRAND_FACTS, SERVICE_DIVISIONS } from "@/lib/siteConfig";

const { brass, sand: beige, deep, paper } = STUDY_INK;

interface MenuPlateMeta {
  code: string;
  discipline: string;
  caption: string;
  tag: string;
}

export const MENU_PLATE_META: readonly MenuPlateMeta[] = [
  {
    code: "FOLIO 01 // FLAGSHIP",
    discipline: "Integrated Practice",
    caption: BRAND_FACTS.brandLine,
    tag: "Flagship",
  },
  {
    code: "FOLIO 02 // THE STUDIO",
    discipline: "Design · Architecture · Build",
    caption: BRAND_FACTS.tagline,
    tag: "Ethos",
  },
  {
    code: "FOLIO 03 // DIVISION I",
    discipline: "Spatialcraft & Finishes",
    caption: SERVICE_DIVISIONS[0]?.summary ?? BRAND_FACTS.brandLine,
    tag: "Interiors",
  },
  {
    code: "FOLIO 04 // DIVISION II",
    discipline: "Proportion, Climate & Form",
    caption: SERVICE_DIVISIONS[1]?.summary ?? BRAND_FACTS.brandLine,
    tag: "Spaces",
  },
  {
    code: "FOLIO 05 // DIVISION III",
    discipline: "Precision Turnkey Execution",
    caption: SERVICE_DIVISIONS[2]?.summary ?? BRAND_FACTS.brandLine,
    tag: "Build",
  },
  {
    code: "FOLIO 06 // ARCHIVE",
    discipline: "Curated Commissions",
    caption:
      "Residences, commercial environments, and bespoke turnkey commissions across India.",
    tag: "Works",
  },
  {
    code: "FOLIO 07 // METHODOLOGY",
    discipline: "Eight-Stage Choreography",
    caption:
      "Structured checkpoints from initial brief through working drawings, execution, and aftercare.",
    tag: "8 Stages",
  },
  {
    code: "FOLIO 08 // STEWARDSHIP",
    discipline: "Enduring Materials",
    caption:
      "Passive daylight orientation, natural cross-ventilation, and responsible longevity.",
    tag: "Climate",
  },
  {
    code: "FOLIO 09 // JOURNAL",
    discipline: "Critical Notes",
    caption:
      "Architectural perspectives on planning discipline, spatial warmth, and craft.",
    tag: "Notes",
  },
  {
    code: "FOLIO 10 // DIALOGUE",
    discipline: "Private Studio Sanctuary",
    caption:
      "Initiate a conversation with VVA's interior, architecture, and build leads.",
    tag: "Book Visit",
  },
] as const;

function mPt(pt: Point3): [number, number] {
  const [x, y, z] = pt;
  const a = x / 1440;
  const b = z / 880;
  const k = 1 + a + b;
  const rx = (451 - 1250 * a + 1670 * b) / k;
  const ry = 308 + (y - 308) * (1 / k);
  return [230 + (rx - 419) * 0.52, 156 + (ry - 338) * 0.52];
}

function mIso(pt: Point3): string {
  const [px, py] = mPt(pt);
  return `${px.toFixed(1)} ${py.toFixed(1)}`;
}

function mPoly(pts: readonly Point3[], close = true): string {
  return `M${pts.map(mIso).join("L")}${close ? "Z" : ""}`;
}

function mEdge(a: Point3, b: Point3): string {
  return `M${mIso(a)}L${mIso(b)}`;
}

function mBoxOutline(
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  z0: number,
  z1: number,
): string {
  return (
    mPoly(
      [
        [x1, y1, z0],
        [x0, y1, z0],
        [x0, y1, z1],
      ],
      false,
    ) +
    mPoly(
      [
        [x1, y0, z0],
        [x0, y0, z0],
        [x0, y0, z1],
      ],
      false,
    ) +
    mEdge([x1, y0, z0], [x1, y1, z0]) +
    mEdge([x0, y0, z0], [x0, y1, z0]) +
    mEdge([x0, y0, z1], [x0, y1, z1])
  );
}

function VillaPerspective({ luminous = true }: { luminous?: boolean }) {
  const plinthFill = mPoly([
    [52, 452, 42],
    [468, 452, 42],
    [468, 452, 338],
    [52, 452, 338],
  ]);
  const poolFill = mPoly([
    [70, 451, 224],
    [232, 451, 224],
    [232, 451, 324],
    [70, 451, 324],
  ]);
  const groundGlass = mPoly([
    [94, 360, 92],
    [402, 360, 92],
    [402, 444, 92],
    [94, 444, 92],
  ]);
  const groundRight = mPoly([
    [88, 360, 92],
    [88, 360, 238],
    [88, 444, 238],
    [88, 444, 92],
  ]);
  const upperGlass = mPoly([
    [138, 276, 88],
    [398, 276, 88],
    [398, 344, 88],
    [138, 344, 88],
  ]);
  const roofLip = mPoly([
    [444, 256, 42],
    [68, 256, 42],
    [68, 274, 42],
    [444, 274, 42],
  ]);
  const roofRight = mPoly([
    [68, 256, 42],
    [68, 256, 296],
    [68, 274, 296],
    [68, 274, 42],
  ]);
  const railD =
    mEdge([90, 322, 54], [398, 322, 54]) +
    mEdge([90, 322, 54], [90, 322, 210]) +
    mEdge([90, 344, 54], [398, 344, 54]);
  const mullionsD =
    repeatSvg(5, (i) => mEdge([122 + i * 64, 360, 92], [122 + i * 64, 444, 92])) +
    repeatSvg(6, (i) => mEdge([312 + i * 14, 276, 88], [312 + i * 14, 344, 88]));

  return (
    <g>
      <g className="menu-plate-fill">
        <path d={plinthFill} fill={beige} fillOpacity=".09" stroke="none" />
        <path
          d={poolFill}
          fill={brass}
          fillOpacity=".2"
          stroke={brass}
          strokeWidth=".8"
        />
        {luminous ? (
          <path
            d={groundGlass + upperGlass}
            fill={brass}
            fillOpacity=".22"
            stroke="none"
          />
        ) : null}
        <path d={groundRight} fill={deep} fillOpacity=".5" stroke="none" />
        <path d={roofLip + roofRight} fill={paper} fillOpacity=".14" stroke="none" />
        <path
          d={mPoly([
            [244, 372, 91],
            [278, 372, 91],
            [278, 444, 91],
            [244, 444, 91],
          ])}
          fill={brass}
          fillOpacity=".32"
          stroke={brass}
          strokeWidth=".9"
        />
      </g>
      <g className="menu-plate-ink" stroke={beige} strokeWidth=".9">
        <path d={mBoxOutline(52, 468, 452, 470, 42, 338)} strokeOpacity=".82" />
        <path d={mBoxOutline(88, 408, 356, 444, 92, 242)} />
        <path d={mBoxOutline(134, 404, 274, 344, 88, 248)} />
        <path
          d={
            mBoxOutline(68, 444, 256, 274, 42, 296) +
            mBoxOutline(164, 318, 214, 256, 108, 210)
          }
          stroke={brass}
        />
        <path d={railD + mullionsD} stroke={brass} strokeWidth=".7" strokeOpacity=".85" />
      </g>
    </g>
  );
}

function PlateArtwork({ index }: { index: number }) {
  switch (index) {
    case 0:
      // 01 Home: Two-point luxury cantilevered villa in glowing twilight
      return <VillaPerspective luminous />;
    case 1:
      // 02 About: Concentric tri-discipline orbital triangulation over separated slab rings
      return (
        <g>
          <g className="menu-plate-fill">
            <circle
              cx="230"
              cy="145"
              r="76"
              fill={brass}
              fillOpacity=".07"
              stroke="none"
            />
            <polygon
              points="230,74 294,186 166,186"
              fill={brass}
              fillOpacity=".15"
              stroke="none"
            />
            <polygon
              points="230,104 268,170 192,170"
              fill={deep}
              fillOpacity=".55"
              stroke="none"
            />
          </g>
          <g className="menu-plate-ink">
            <circle
              cx="230"
              cy="145"
              r="92"
              stroke={brass}
              strokeWidth=".75"
              strokeDasharray="4 5"
            />
            <circle
              cx="230"
              cy="145"
              r="68"
              stroke={beige}
              strokeWidth=".9"
              opacity=".72"
            />
            <polygon points="230,74 294,186 166,186" stroke={beige} strokeWidth="1.05" />
            <polygon points="230,104 268,170 192,170" stroke={brass} strokeWidth=".9" />
          </g>
          <circle cx="230" cy="74" r="3.5" fill={brass} stroke="none" />
          <circle cx="294" cy="186" r="3.5" fill={brass} stroke="none" />
          <circle cx="166" cy="186" r="3.5" fill={brass} stroke="none" />
        </g>
      );
    case 2:
      // 03 Interior Design: Receding barrel-vaulted colonnade + glowing bronze portal + chandelier
      return (
        <g>
          <g className="menu-plate-fill">
            <polygon
              points="96,214 364,214 334,196 126,196"
              fill={beige}
              fillOpacity=".12"
              stroke="none"
            />
            <path
              d="M204 196v-52a26 26 0 0 1 52 0v52z"
              fill={brass}
              fillOpacity=".26"
              stroke="none"
            />
            <circle
              cx="230"
              cy="108"
              r="32"
              fill={brass}
              fillOpacity=".1"
              stroke="none"
            />
          </g>
          <g className="menu-plate-ink">
            <path
              d={repeatSvg(5, (i) => {
                const r = 34 + i * 20;
                return `M${230 - r} 196V138A${r} ${r} 0 0 1 ${230 + r} 138V196`;
              })}
              stroke={beige}
              strokeWidth=".85"
              opacity=".85"
            />
            <path
              d="M204 196v-52a26 26 0 0 1 52 0v52z"
              stroke={brass}
              strokeWidth="1.15"
            />
            <path
              d="M96 214H364M126 196H334M96 214L126 196M364 214L334 196"
              stroke={brass}
            />
            <ellipse cx="230" cy="96" rx="22" ry="6" stroke={brass} strokeWidth="1" />
            <line x1="230" y1="62" x2="230" y2="90" stroke={brass} strokeWidth=".9" />
          </g>
        </g>
      );
    case 3:
      // 04 Architecture: CAD Sheet ARCH-02 Masterplan + Heliodon Solar Rotor
      return (
        <g>
          <g className="menu-plate-fill">
            <rect
              x="76"
              y="62"
              width="202"
              height="164"
              fill={deep}
              fillOpacity=".48"
              stroke="none"
            />
            <rect
              x="160"
              y="78"
              width="52"
              height="54"
              fill={brass}
              fillOpacity=".16"
              stroke="none"
            />
            <circle
              cx="338"
              cy="144"
              r="46"
              fill={brass}
              fillOpacity=".09"
              stroke="none"
            />
          </g>
          <g className="menu-plate-ink">
            <rect
              x="76"
              y="62"
              width="202"
              height="164"
              stroke={beige}
              strokeWidth=".9"
            />
            <path
              d="M150 62V226M222 62V226M76 144H278M150 144v-34a34 34 0 0 1 34 34"
              stroke={brass}
              strokeWidth=".85"
            />
            <path
              d={repeatSvg(5, (i) => `M88 ${162 + i * 11}h48`)}
              stroke={beige}
              strokeWidth=".75"
              opacity=".7"
            />
            <circle
              cx="338"
              cy="144"
              r="46"
              stroke={brass}
              strokeWidth=".85"
              strokeDasharray="4 4"
            />
            <circle cx="338" cy="144" r="24" stroke={beige} strokeWidth=".85" />
            <line x1="300" y1="182" x2="378" y2="104" stroke={brass} strokeWidth="1.2" />
          </g>
          <circle cx="370" cy="112" r="4.5" fill={brass} stroke="none" />
        </g>
      );
    case 4:
      // 05 Construction: Structural Tower Crane & Poured Concrete Frame
      return (
        <g>
          <g className="menu-plate-fill">
            <path
              d={repeatSvg(4, (i) => `M130 ${192 - i * 30}h196v11H130z`)}
              fill={brass}
              fillOpacity=".18"
              stroke="none"
            />
          </g>
          <g className="menu-plate-ink">
            <path
              d={repeatSvg(4, (i) => `M130 ${192 - i * 30}h196v11H130z`)}
              stroke={beige}
              strokeWidth=".9"
            />
            <path
              d="M156 84V212M228 84V212M300 84V212"
              stroke={brass}
              strokeWidth=".9"
              strokeDasharray="3 3"
            />
            <path
              d="M84 68H372M140 68L188 42L236 68M188 42V212M176 212h24"
              stroke={beige}
              strokeWidth="1"
            />
            <line x1="336" y1="68" x2="336" y2="132" stroke={brass} strokeWidth="1" />
            <rect
              x="328"
              y="132"
              width="16"
              height="10"
              stroke={brass}
              strokeWidth=".9"
            />
            <path d="M90 212H370" stroke={brass} strokeWidth="1" />
          </g>
        </g>
      );
    case 5:
      // 06 Our Projects: Perspective Architectural Exhibition Frames
      return (
        <g>
          <g className="menu-plate-fill">
            <rect
              x="76"
              y="84"
              width="102"
              height="126"
              fill={deep}
              fillOpacity=".58"
              stroke="none"
            />
            <rect
              x="166"
              y="60"
              width="126"
              height="152"
              fill={brass}
              fillOpacity=".18"
              stroke="none"
            />
            <rect
              x="280"
              y="92"
              width="104"
              height="118"
              fill={deep}
              fillOpacity=".58"
              stroke="none"
            />
          </g>
          <g className="menu-plate-ink">
            <rect
              x="76"
              y="84"
              width="102"
              height="126"
              stroke={beige}
              strokeWidth=".9"
            />
            <rect
              x="166"
              y="60"
              width="126"
              height="152"
              stroke={brass}
              strokeWidth="1.15"
            />
            <rect
              x="280"
              y="92"
              width="104"
              height="118"
              stroke={beige}
              strokeWidth=".9"
            />
            <path
              d="M186 144h86M186 112h86v70h-86zM94 176h66M298 164h68"
              stroke={brass}
              strokeWidth=".8"
            />
          </g>
        </g>
      );
    case 6:
      // 07 Our Process: Full Orbital Chronograph + Two-Point Villa Silhouette
      return (
        <g>
          <g className="menu-plate-fill">
            <circle
              cx="230"
              cy="145"
              r="82"
              fill={brass}
              fillOpacity=".07"
              stroke="none"
            />
            <rect
              x="184"
              y="124"
              width="92"
              height="44"
              fill={brass}
              fillOpacity=".22"
              stroke="none"
            />
          </g>
          <g className="menu-plate-ink">
            <circle cx="230" cy="145" r="82" stroke={beige} strokeOpacity=".35" />
            <path
              d="M230 63A82 82 0 1 1 159 186"
              stroke={brass}
              strokeWidth="1.8"
              fill="none"
            />
            <path
              d={repeatSvg(8, (i) => {
                const a = (i * Math.PI) / 4 - Math.PI / 2;
                const x = (230 + Math.cos(a) * 95).toFixed(1);
                const y = (145 + Math.sin(a) * 95).toFixed(1);
                return `M${x} ${y}m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0`;
              })}
              stroke={brass}
              strokeWidth=".9"
            />
            <line x1="230" y1="145" x2="170" y2="180" stroke={beige} strokeWidth="1.15" />
            <path
              d="M174 168H286M184 124H276M196 112H264M184 124v44M276 124v44M216 142h28v26h-28z"
              stroke={beige}
              strokeWidth=".8"
            />
          </g>
          <circle cx="230" cy="145" r="4" fill={brass} stroke="none" />
        </g>
      );
    case 7:
      // 08 Sustainability: Clerestory daylight & thermal cross-ventilation
      return (
        <g>
          <g className="menu-plate-fill">
            <polygon
              points="88,204 88,116 196,82 196,108 320,82 372,126 372,204"
              fill={deep}
              fillOpacity=".52"
              stroke="none"
            />
            <polygon
              points="188,48 214,48 186,204 146,204"
              fill={brass}
              fillOpacity=".15"
              stroke="none"
            />
            <circle
              cx="204"
              cy="54"
              r="16"
              fill={brass}
              fillOpacity=".22"
              stroke="none"
            />
          </g>
          <g className="menu-plate-ink">
            <polygon
              points="88,204 88,116 196,82 196,108 320,82 372,126 372,204"
              stroke={beige}
              strokeWidth="1"
            />
            <path
              d="M188 48L146 204M214 48L186 204"
              stroke={brass}
              strokeWidth=".85"
              strokeDasharray="4 4"
            />
            <path
              d="M112 162c44 0 54-28 112-28s68 28 122 28"
              stroke={brass}
              strokeWidth="1.25"
              fill="none"
            />
            <circle cx="204" cy="54" r="11" stroke={brass} strokeWidth="1" />
          </g>
        </g>
      );
    case 8:
      // 09 Insights: Architectural Monograph Spread & Golden Spiral Arc
      return (
        <g>
          <g className="menu-plate-fill">
            <rect
              x="92"
              y="64"
              width="138"
              height="160"
              fill={deep}
              fillOpacity=".54"
              stroke="none"
            />
            <rect
              x="230"
              y="64"
              width="138"
              height="160"
              fill={deep}
              fillOpacity=".38"
              stroke="none"
            />
            <rect
              x="252"
              y="88"
              width="94"
              height="82"
              fill={brass}
              fillOpacity=".15"
              stroke="none"
            />
          </g>
          <g className="menu-plate-ink">
            <rect
              x="92"
              y="64"
              width="138"
              height="160"
              stroke={beige}
              strokeWidth=".9"
            />
            <rect
              x="230"
              y="64"
              width="138"
              height="160"
              stroke={beige}
              strokeWidth=".9"
            />
            <path
              d="M114 96h94M114 114h70M114 138h94M114 156h82M114 174h62M252 88h94v82h-94z"
              stroke={brass}
              strokeWidth=".9"
            />
            <path
              d="M252 170a58 58 0 0 1 58-58a36 36 0 0 1 36 36"
              stroke={beige}
              strokeWidth=".8"
              fill="none"
            />
          </g>
        </g>
      );
    default:
      // 10 Contact: Sanctuary Pivot Doorway Threshold & Golden Courtyard Light
      return (
        <g>
          <g className="menu-plate-fill">
            <rect
              x="174"
              y="56"
              width="112"
              height="156"
              fill={brass}
              fillOpacity=".24"
              stroke="none"
            />
            <polygon
              points="174,56 218,74 218,194 174,212"
              fill={deep}
              fillOpacity=".86"
              stroke="none"
            />
            <polygon
              points="218,194 286,212 318,226 174,226"
              fill={brass}
              fillOpacity=".18"
              stroke="none"
            />
          </g>
          <g className="menu-plate-ink">
            <rect
              x="174"
              y="56"
              width="112"
              height="156"
              stroke={brass}
              strokeWidth="1.1"
            />
            <polygon
              points="174,56 218,74 218,194 174,212"
              stroke={beige}
              strokeWidth=".95"
            />
            <line x1="209" y1="120" x2="209" y2="148" stroke={brass} strokeWidth="1.4" />
            <path
              d="M90 212H370M118 224H342"
              stroke={beige}
              strokeWidth=".85"
              opacity=".75"
            />
          </g>
        </g>
      );
  }
}

export function MenuPreviewPlate({
  activeIndex,
  title,
}: {
  activeIndex: number;
  title: string;
}) {
  const plate = MENU_PLATE_META[activeIndex] ?? MENU_PLATE_META[0]!;
  const progressPct = ((activeIndex + 1) / MENU_PLATE_META.length) * 100;

  return (
    <aside className="menu-preview" aria-hidden="true">
      <div className="menu-preview-frame">
        <div className="menu-preview-meta">
          <span>{plate.code}</span>
          <span>{plate.discipline}</span>
        </div>
        <div className="menu-preview-canvas">
          <svg
            key={activeIndex}
            className="menu-preview-svg"
            viewBox="0 0 460 276"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <defs>
              <radialGradient id="vva-menu-plate-glow" cx="50%" cy="52%" r="48%">
                <stop offset="0%" stopColor="var(--color-gold)" stopOpacity=".18" />
                <stop offset="68%" stopColor="var(--color-gold)" stopOpacity=".04" />
                <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Ambient Twilight Spotlight Glow */}
            <rect width="460" height="276" fill="url(#vva-menu-plate-glow)" />
            {/* Ambient Architectural Framing Grid */}
            <g stroke={brass} opacity=".16" strokeWidth=".6">
              <path d="M0 138H460M230 0V276" strokeDasharray="5 5" />
              <rect x="26" y="18" width="408" height="240" />
            </g>
            {/* Corner Calibration Reticles */}
            <g stroke={brass} strokeWidth="1" opacity=".72">
              <path d="M18 32V12h20M422 12h20v20M18 244v20h20M422 264h20v-20" />
            </g>
            <PlateArtwork index={activeIndex} />
          </svg>
        </div>
        <div className="menu-preview-copy">
          <div className="menu-preview-head">
            <p className="menu-preview-title">{title}</p>
            <span className="menu-preview-index">
              {String(activeIndex + 1).padStart(2, "0")} / 10
            </span>
          </div>
          <p className="menu-preview-caption">{plate.caption}</p>
        </div>
        <div className="menu-preview-meter">
          <span
            style={{
              transform: `scaleX(${(progressPct / 100).toFixed(2)})`,
            }}
          />
        </div>
      </div>
    </aside>
  );
}
