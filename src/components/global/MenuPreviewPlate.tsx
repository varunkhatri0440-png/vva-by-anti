import { repeatSvg, STUDY_INK } from "@/components/studies/projection";
import { BRAND_FACTS, SERVICE_DIVISIONS } from "@/lib/siteConfig";

const { brass, sand: beige, deep, paper } = STUDY_INK;

interface MenuPlateMeta {
  code: string;
  discipline: string;
  caption: string;
}

const MENU_PLATES: readonly MenuPlateMeta[] = [
  {
    code: "FOLIO 01 // FLAGSHIP",
    discipline: "Integrated Practice",
    caption: BRAND_FACTS.brandLine,
  },
  {
    code: "FOLIO 02 // THE STUDIO",
    discipline: "Design · Architecture · Build",
    caption: BRAND_FACTS.tagline,
  },
  {
    code: "FOLIO 03 // DIVISION I",
    discipline: "Spatialcraft & Finishes",
    caption: SERVICE_DIVISIONS[0]?.summary ?? BRAND_FACTS.brandLine,
  },
  {
    code: "FOLIO 04 // DIVISION II",
    discipline: "Proportion, Climate & Form",
    caption: SERVICE_DIVISIONS[1]?.summary ?? BRAND_FACTS.brandLine,
  },
  {
    code: "FOLIO 05 // DIVISION III",
    discipline: "Precision Turnkey Execution",
    caption: SERVICE_DIVISIONS[2]?.summary ?? BRAND_FACTS.brandLine,
  },
  {
    code: "FOLIO 06 // ARCHIVE",
    discipline: "Curated Commissions",
    caption:
      "Residences, commercial environments, and bespoke turnkey commissions across India.",
  },
  {
    code: "FOLIO 07 // METHODOLOGY",
    discipline: "Eight-Stage Choreography",
    caption:
      "Structured checkpoints from initial brief through working drawings, execution, and aftercare.",
  },
  {
    code: "FOLIO 08 // STEWARDSHIP",
    discipline: "Enduring Materials",
    caption:
      "Passive daylight orientation, natural cross-ventilation, and responsible longevity.",
  },
  {
    code: "FOLIO 09 // JOURNAL",
    discipline: "Critical Notes",
    caption:
      "Architectural perspectives on planning discipline, spatial warmth, and craft.",
  },
  {
    code: "FOLIO 10 // CONSULTATION",
    discipline: "Private Studio Dialogue",
    caption:
      "Initiate a conversation with VVA's interior, architecture, and build leads.",
  },
] as const;

function PlateArtwork({ index }: { index: number }) {
  switch (index) {
    case 0:
      // 01 Home: Two-point luxury cantilevered pavilion & reflecting court
      return (
        <g>
          <polygon
            points="66,184 354,184 332,196 88,196"
            fill={beige}
            fillOpacity=".09"
            stroke={brass}
            strokeWidth=".9"
          />
          <rect
            x="98"
            y="128"
            width="210"
            height="56"
            fill={deep}
            fillOpacity=".6"
            stroke={beige}
            strokeWidth=".85"
          />
          <path
            d="M126 128V184M164 128V184M224 128V184M262 128V184"
            stroke={brass}
            strokeOpacity=".65"
            strokeWidth=".75"
          />
          <rect
            x="184"
            y="138"
            width="24"
            height="46"
            fill={brass}
            fillOpacity=".24"
            stroke={brass}
            strokeWidth=".9"
          />
          <rect
            x="120"
            y="78"
            width="184"
            height="50"
            fill={deep}
            fillOpacity=".48"
            stroke={beige}
            strokeWidth=".85"
          />
          <line x1="88" y1="120" x2="314" y2="120" stroke={brass} strokeWidth="1" />
          <polygon
            points="78,74 342,74 330,84 90,84"
            fill={paper}
            fillOpacity=".12"
            stroke={beige}
            strokeWidth="1"
          />
          <rect
            x="156"
            y="54"
            width="108"
            height="20"
            fill={brass}
            fillOpacity=".15"
            stroke={brass}
            strokeWidth=".8"
          />
          <path
            d="M276 184h64l-8 10h-56z"
            fill={brass}
            fillOpacity=".14"
            stroke={brass}
            strokeWidth=".7"
          />
        </g>
      );
    case 1:
      // 02 About: Concentric tri-discipline practice rings & prism
      return (
        <g>
          <circle
            cx="210"
            cy="130"
            r="84"
            stroke={brass}
            strokeWidth=".75"
            strokeDasharray="4 4"
          />
          <circle
            cx="210"
            cy="130"
            r="60"
            stroke={beige}
            strokeWidth=".9"
            opacity=".65"
          />
          <circle cx="210" cy="130" r="32" stroke={brass} strokeWidth=".8" />
          <polygon
            points="210,72 260,158 160,158"
            fill={brass}
            fillOpacity=".12"
            stroke={beige}
            strokeWidth="1"
          />
          <polygon
            points="210,92 240,144 180,144"
            stroke={brass}
            strokeWidth=".85"
            fill="none"
          />
          <circle cx="210" cy="72" r="3" fill={brass} stroke="none" />
          <circle cx="260" cy="158" r="3" fill={brass} stroke="none" />
          <circle cx="160" cy="158" r="3" fill={brass} stroke="none" />
        </g>
      );
    case 2:
      // 03 Interior Design: Barrel-vaulted gallery colonnade & portal
      return (
        <g>
          <path
            d={repeatSvg(4, (i) => {
              const r = 34 + i * 20;
              return `M${210 - r} 188V130A${r} ${r} 0 0 1 ${210 + r} 130V188`;
            })}
            stroke={beige}
            strokeWidth=".85"
            opacity=".82"
          />
          <path
            d="M188 188V138a22 22 0 0 1 44 0v50z"
            fill={brass}
            fillOpacity=".18"
            stroke={brass}
            strokeWidth="1"
          />
          <circle cx="210" cy="138" r="10" stroke={beige} strokeWidth=".8" />
          <path
            d="M84 188h252M104 198h212"
            stroke={brass}
            strokeWidth=".85"
            opacity=".75"
          />
        </g>
      );
    case 3:
      // 04 Architecture: Orthographic floorplan datum sheet & solar heliodon
      return (
        <g>
          <rect
            x="96"
            y="62"
            width="160"
            height="128"
            fill={deep}
            fillOpacity=".4"
            stroke={beige}
            strokeWidth=".9"
          />
          <path
            d="M168 62V190M96 126H256M168 126v-36a36 36 0 0 1 36 36"
            stroke={brass}
            strokeWidth=".8"
          />
          <circle
            cx="306"
            cy="126"
            r="34"
            stroke={brass}
            strokeWidth=".8"
            strokeDasharray="3 4"
          />
          <circle cx="306" cy="126" r="16" stroke={beige} strokeWidth=".8" />
          <line x1="274" y1="158" x2="338" y2="94" stroke={brass} strokeWidth="1" />
          <circle cx="330" cy="102" r="4" fill={brass} stroke="none" />
        </g>
      );
    case 4:
      // 05 Construction: Structural frame tower & precision slab elevation
      return (
        <g>
          <path d="M96 192H324" stroke={beige} strokeWidth="1" />
          <path
            d={repeatSvg(4, (i) => `M126 ${178 - i * 28}h168v10H126z`)}
            fill={brass}
            fillOpacity=".12"
            stroke={beige}
            strokeWidth=".85"
          />
          <path
            d="M150 68V192M210 68V192M270 68V192"
            stroke={brass}
            strokeWidth=".85"
            strokeDasharray="2 3"
          />
          <path d="M108 66H316M150 66l32-18 28 18" stroke={brass} strokeWidth="1.05" />
          <circle cx="294" cy="112" r="4" stroke={brass} fill={deep} />
          <line x1="294" y1="66" x2="294" y2="108" stroke={brass} strokeWidth=".8" />
        </g>
      );
    case 5:
      // 06 Our Projects: Staggered golden-ratio architectural portfolio frames
      return (
        <g>
          <rect
            x="84"
            y="78"
            width="92"
            height="112"
            fill={deep}
            fillOpacity=".5"
            stroke={beige}
            strokeWidth=".9"
          />
          <rect
            x="164"
            y="58"
            width="98"
            height="122"
            fill={brass}
            fillOpacity=".14"
            stroke={brass}
            strokeWidth="1"
          />
          <rect
            x="248"
            y="88"
            width="88"
            height="102"
            fill={deep}
            fillOpacity=".5"
            stroke={beige}
            strokeWidth=".9"
          />
          <path d="M178 134h70M100 156h56M262 146h58" stroke={brass} strokeWidth=".8" />
        </g>
      );
    case 6:
      // 07 Our Process: 8-station orbital Chronograph Dial
      return (
        <g>
          <circle
            cx="210"
            cy="130"
            r="72"
            stroke={beige}
            strokeOpacity=".35"
            strokeWidth=".75"
          />
          <path
            d="M210 58A72 72 0 1 1 147 166"
            stroke={brass}
            strokeWidth="1.6"
            fill="none"
          />
          <path
            d={repeatSvg(8, (i) => {
              const a = (i * Math.PI) / 4 - Math.PI / 2;
              const x = (210 + Math.cos(a) * 84).toFixed(1);
              const y = (130 + Math.sin(a) * 84).toFixed(1);
              return `M${x} ${y}m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0`;
            })}
            stroke={brass}
            strokeWidth=".9"
          />
          <line x1="210" y1="130" x2="156" y2="161" stroke={beige} strokeWidth="1" />
          <circle cx="210" cy="130" r="3.5" fill={brass} stroke="none" />
          <rect
            x="182"
            y="112"
            width="56"
            height="36"
            fill={brass}
            fillOpacity=".15"
            stroke={beige}
            strokeWidth=".8"
          />
        </g>
      );
    case 7:
      // 08 Sustainability: Passive solar daylight aperture & thermal cross-section
      return (
        <g>
          <polygon
            points="92,184 92,102 184,74 184,96 292,74 328,112 328,184"
            fill={deep}
            fillOpacity=".45"
            stroke={beige}
            strokeWidth=".95"
          />
          <path
            d="M178 46L140 184M202 46L176 184"
            stroke={brass}
            strokeWidth=".8"
            strokeDasharray="4 4"
          />
          <path
            d="M116 144c36 0 42-22 86-22s52 22 96 22"
            stroke={brass}
            strokeWidth="1"
            fill="none"
          />
          <circle cx="192" cy="48" r="10" stroke={brass} fill={brass} fillOpacity=".2" />
        </g>
      );
    case 8:
      // 09 Insights: Architectural monograph spread & proportion grid
      return (
        <g>
          <rect
            x="92"
            y="64"
            width="118"
            height="132"
            fill={deep}
            fillOpacity=".5"
            stroke={beige}
            strokeWidth=".9"
          />
          <rect
            x="210"
            y="64"
            width="118"
            height="132"
            fill={deep}
            fillOpacity=".35"
            stroke={beige}
            strokeWidth=".9"
          />
          <path
            d="M114 90h74M114 108h56M114 128h74M114 146h64M230 92h78v64h-78z"
            stroke={brass}
            strokeWidth=".85"
          />
          <path d="M230 156L308 92" stroke={beige} strokeWidth=".7" opacity=".6" />
        </g>
      );
    default:
      // 10 Contact: Pivot studio doorway threshold & warm sanctuary light
      return (
        <g>
          <rect
            x="166"
            y="58"
            width="88"
            height="134"
            fill={brass}
            fillOpacity=".15"
            stroke={brass}
            strokeWidth="1"
          />
          <polygon
            points="166,58 198,74 198,176 166,192"
            fill={deep}
            fillOpacity=".8"
            stroke={beige}
            strokeWidth=".9"
          />
          <polygon
            points="198,176 254,192 276,204 166,204"
            fill={brass}
            fillOpacity=".12"
            stroke="none"
          />
          <line x1="191" y1="118" x2="191" y2="142" stroke={brass} strokeWidth="1.2" />
          <path d="M96 192h228" stroke={beige} strokeWidth=".85" opacity=".7" />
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
  const plate = MENU_PLATES[activeIndex] ?? MENU_PLATES[0]!;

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
            viewBox="0 0 420 260"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Ambient Architectural Framing Grid */}
            <g stroke={brass} opacity=".16" strokeWidth=".6">
              <path d="M0 130H420M210 0V260" strokeDasharray="5 5" />
              <rect x="24" y="20" width="372" height="220" />
            </g>
            {/* Corner Calibration Reticles */}
            <g stroke={brass} strokeWidth="1" opacity=".65">
              <path d="M18 32V14h18M384 14h18v18M18 228v18h18M384 246h18v-18" />
            </g>
            <PlateArtwork index={activeIndex} />
          </svg>
        </div>
        <div className="menu-preview-copy">
          <p className="menu-preview-title">{title}</p>
          <p className="menu-preview-caption">{plate.caption}</p>
        </div>
      </div>
    </aside>
  );
}
