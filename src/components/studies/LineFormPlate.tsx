import { repeatSvg, STUDY_INK } from "./projection";

const { forest, brass, paper, sand, shade, deep } = STUDY_INK;

interface LineFormPlateProps {
  variant: "outline" | "form";
}

/**
 * Pixel-locked 16:9 Luxury Architectural Gallery & Barrel-Vaulted Portal (`viewBox="0 0 960 540"`).
 * Renders the exact same interior spatial composition in either:
 * - "outline": architectural CAD drafting blueprint (hairline forest & dashed brass construction arcs)
 * - "form": materialized VVA luxury salon with sunlit vaulted plaster ribs, #173F30 portal niche,
 *   walnut fluting, sculpted bouclé lounge seating, and travertine step reflections.
 */
export function LineFormPlate({ variant }: LineFormPlateProps) {
  const isForm = variant === "form";
  const cx = 480;
  const springY = 356;

  // Concentric barrel-vault arch radii (frontmost 286 down cleanly to portal 72)
  const vaultRadii = [286, 246, 208, 172, 138, 106] as const;

  // Helper generating clean flat-footed arch path (`x=cx±r`, springing from floor `springY`)
  const archD = (r: number, yFoot = springY) =>
    `M${cx - r} ${yFoot}V${springY - r * 0.14}A${r} ${r} 0 0 1 ${cx + r} ${springY - r * 0.14}V${yFoot}`;

  return (
    <svg
      className="block h-full w-full select-none"
      viewBox="0 0 960 540"
      fill="none"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isForm && (
        <defs>
          <linearGradient id="vva-form-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAF8F3" />
            <stop offset="52%" stopColor="#EAE3D5" />
            <stop offset="100%" stopColor="#D6CCB8" />
          </linearGradient>
          <linearGradient id="vva-vault-rib" x1="0" y1="0" x2="1" y2="0.8">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".95" />
            <stop offset="55%" stopColor="#ECE6DA" stopOpacity=".96" />
            <stop offset="100%" stopColor="#CFC4B0" stopOpacity=".95" />
          </linearGradient>
          <linearGradient id="vva-portal-depth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#173F30" />
            <stop offset="70%" stopColor="#102C21" />
            <stop offset="100%" stopColor="#0C2219" />
          </linearGradient>
          <linearGradient id="vva-sunbeam" x1="0.1" y1="0" x2="0.88" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".36" />
            <stop offset="48%" stopColor="#B49A72" stopOpacity=".14" />
            <stop offset="100%" stopColor="#173F30" stopOpacity=".24" />
          </linearGradient>
          <linearGradient id="vva-step-riser" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B8AD99" />
            <stop offset="50%" stopColor="#CFC6B5" />
            <stop offset="100%" stopColor="#A99D87" />
          </linearGradient>
          <radialGradient id="vva-halo-glow" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#B49A72" stopOpacity=".48" />
            <stop offset="65%" stopColor="#B49A72" stopOpacity=".12" />
            <stop offset="100%" stopColor="#B49A72" stopOpacity="0" />
          </radialGradient>
        </defs>
      )}

      {/* =====================================================================
          1. BACKDROP: CAD PARCHMENT GRID VS MATERIALIZED LUXURY SUNLIT SALON
      ===================================================================== */}
      {isForm ? (
        <g>
          <rect width="960" height="540" fill="url(#vva-form-bg)" />
          {/* Warm architectural wall wings */}
          <rect x="0" y="0" width="960" height={springY} fill="#F4F0E8" />
          <rect x="0" y={springY} width="960" height={540 - springY} fill="#E4DDD0" />
        </g>
      ) : (
        <g>
          <rect width="960" height="540" fill="#F6F3EC" />
          {/* Hairline 40px CAD Blueprint Grid */}
          <path
            stroke={brass}
            strokeWidth=".55"
            opacity=".38"
            d={
              repeatSvg(25, (i) => `M${i * 40} 0V540`) +
              repeatSvg(14, (i) => `M0 ${i * 40}H960`)
            }
          />
          {/* Perspective Construction Axis Lines */}
          <path
            stroke={brass}
            strokeWidth=".8"
            strokeDasharray="6 4"
            opacity=".7"
            d={`M0 44L480 ${springY}L960 44M0 510L480 ${springY}L960 510M480 18V522M24 ${springY}H936`}
          />
          <circle
            cx={cx}
            cy={springY - 36}
            r="320"
            stroke={brass}
            strokeWidth=".65"
            strokeDasharray="4 5"
            opacity=".5"
          />
        </g>
      )}

      {/* =====================================================================
          2. STEPPED RECEDING BARREL VAULT GALLERY ARCHES (PIXEL LOCKED)
      ===================================================================== */}
      <g>
        {vaultRadii.map((r, idx) => (
          <path
            key={r}
            d={archD(r) + (isForm ? "Z" : "")}
            fill={isForm ? (idx % 2 === 0 ? "url(#vva-vault-rib)" : sand) : "none"}
            fillOpacity={isForm ? (0.92 - idx * 0.05).toFixed(2) : undefined}
            stroke={isForm ? forest : forest}
            strokeOpacity={isForm ? 0.22 + idx * 0.06 : 0.85}
            strokeWidth={isForm ? (idx === 0 ? 1.2 : 0.9) : idx === 0 ? 1.35 : 0.95}
          />
        ))}
        {/* Outline radial radius tick marks inside blueprint view */}
        {!isForm && (
          <path
            stroke={brass}
            strokeWidth=".75"
            strokeDasharray="3 4"
            d={`M${cx} ${springY - 38}L${cx - 286} ${springY - 38}M${cx} ${springY - 38}L${cx + 202} ${springY - 240}M${cx} ${springY - 38}L${cx - 202} ${springY - 240}`}
          />
        )}
      </g>

      {/* =====================================================================
          3. MONUMENTAL #173F30 ARCHWAY PORTAL & COVE LIGHT OCULUS
      ===================================================================== */}
      <g>
        {isForm && (
          <ellipse cx={cx} cy={springY - 52} rx="92" ry="92" fill="url(#vva-halo-glow)" />
        )}
        {/* Portal Arch */}
        <path
          d={archD(72) + "Z"}
          fill={isForm ? "url(#vva-portal-depth)" : "none"}
          stroke={isForm ? brass : forest}
          strokeWidth={isForm ? "1.6" : "1.5"}
        />
        {/* Crisp Architectural Arch Bezel Frame */}
        <path
          d={archD(78)}
          stroke={brass}
          strokeWidth={isForm ? "1.2" : "1"}
          strokeDasharray={isForm ? undefined : "5 4"}
        />
        {/* Inner Sanctum Brass Ring Oculus & Mullion */}
        <circle
          cx={cx}
          cy={springY - 56}
          r="28"
          fill={isForm ? paper : "none"}
          fillOpacity={isForm ? ".14" : undefined}
          stroke={brass}
          strokeWidth={isForm ? "1.8" : "1.2"}
        />
        <line
          x1={cx}
          y1={springY - 122}
          x2={cx}
          y2={springY}
          stroke={brass}
          strokeWidth={isForm ? "1.1" : ".85"}
          opacity={isForm ? ".65" : ".85"}
        />
      </g>

      {/* =====================================================================
          4. FLANKING FLUTED TIMBER JOINERY WINGS, WALL SCONCES & MIRROR BAYS
      ===================================================================== */}
      {/* Left Gallery Wing */}
      <g>
        <rect
          x="36"
          y="78"
          width="146"
          height="278"
          fill={isForm ? deep : "none"}
          fillOpacity={isForm ? ".12" : undefined}
          stroke={isForm ? brass : forest}
          strokeWidth="1.05"
        />
        <path
          stroke={isForm ? forest : forest}
          strokeWidth={isForm ? "1.15" : ".85"}
          opacity={isForm ? ".45" : ".75"}
          d={repeatSvg(11, (i) => `M${48 + i * 12} 84V350`)}
        />
        {/* Arched Tall Gallery Mirror Frame on Left Fluting */}
        <path
          d="M72 342V172A37 37 0 0 1 146 172V342Z"
          fill={isForm ? paper : "none"}
          fillOpacity={isForm ? ".55" : undefined}
          stroke={brass}
          strokeWidth="1.2"
        />
        {/* Slim Brass Wall Sconce */}
        {isForm && <circle cx="164" cy="212" r="14" fill="url(#vva-halo-glow)" />}
        <line x1="164" y1="184" x2="164" y2="240" stroke={brass} strokeWidth="2.1" />
      </g>

      {/* Right Gallery Wing (exact symmetric mirror) */}
      <g>
        <rect
          x="778"
          y="78"
          width="146"
          height="278"
          fill={isForm ? deep : "none"}
          fillOpacity={isForm ? ".12" : undefined}
          stroke={isForm ? brass : forest}
          strokeWidth="1.05"
        />
        <path
          stroke={isForm ? forest : forest}
          strokeWidth={isForm ? "1.15" : ".85"}
          opacity={isForm ? ".45" : ".75"}
          d={repeatSvg(11, (i) => `M${790 + i * 12} 84V350`)}
        />
        <path
          d="M814 342V172A37 37 0 0 1 888 172V342Z"
          fill={isForm ? paper : "none"}
          fillOpacity={isForm ? ".55" : undefined}
          stroke={brass}
          strokeWidth="1.2"
        />
        {isForm && <circle cx="796" cy="212" r="14" fill="url(#vva-halo-glow)" />}
        <line x1="796" y1="184" x2="796" y2="240" stroke={brass} strokeWidth="2.1" />
      </g>

      {/* =====================================================================
          5. SUSPENDED TWIN-HALO ARCHITECTURAL CHANDELIER OVER SALON AXIS
      ===================================================================== */}
      <g>
        <line x1={cx} y1="12" x2={cx} y2="112" stroke={brass} strokeWidth="1.4" />
        <ellipse
          cx={cx}
          cy="118"
          rx="68"
          ry="13"
          fill={isForm ? paper : "none"}
          fillOpacity={isForm ? ".38" : undefined}
          stroke={brass}
          strokeWidth={isForm ? "2.1" : "1.25"}
        />
        <ellipse
          cx={cx}
          cy="132"
          rx="42"
          ry="8"
          fill={isForm ? brass : "none"}
          fillOpacity={isForm ? ".22" : undefined}
          stroke={isForm ? forest : brass}
          strokeWidth="1.25"
        />
      </g>

      {/* =====================================================================
          6. TRAVERTINE COLONNADE STEPS & FOREGROUND BOUCLE LOUNGE SEATING
      ===================================================================== */}
      {/* 6 Wide Perspective Cascading Architectural Steps */}
      <g>
        {Array.from({ length: 6 }, (_, i) => {
          const yTop = springY + i * 20;
          const halfW = 104 + i * 44;
          const riserH = 12;
          return (
            <g key={i}>
              <polygon
                points={`${cx - halfW},${yTop} ${cx + halfW},${yTop} ${cx + halfW + 18},${yTop + 8} ${cx - halfW - 18},${yTop + 8}`}
                fill={isForm ? paper : "none"}
                stroke={isForm ? brass : forest}
                strokeWidth={isForm ? ".9" : ".95"}
              />
              <rect
                x={cx - halfW - 18}
                y={yTop + 8}
                width={(halfW + 18) * 2}
                height={riserH}
                fill={isForm ? "url(#vva-step-riser)" : "none"}
                stroke={forest}
                strokeWidth={isForm ? ".75" : "1"}
                strokeOpacity={isForm ? ".45" : ".85"}
              />
            </g>
          );
        })}
      </g>

      {/* Symmetrical Low-Profile Bouclé Club Chairs & Side Pedestals flanking Steps */}
      {/* Left Chair + Stone Side Drum */}
      <g>
        {/* Side Drum Table */}
        <rect
          x="228"
          y="394"
          width="38"
          height="52"
          rx="3"
          fill={isForm ? shade : "none"}
          stroke={isForm ? forest : forest}
          strokeWidth="1.1"
        />
        <ellipse
          cx="247"
          cy="394"
          rx="19"
          ry="5"
          fill={isForm ? paper : "none"}
          stroke={brass}
          strokeWidth="1"
        />
        {/* Sculpted Lounge Chair */}
        <rect
          x="108"
          y="386"
          width="104"
          height="64"
          rx="6"
          fill={isForm ? sand : "none"}
          stroke={forest}
          strokeWidth="1.2"
        />
        <rect
          x="116"
          y="406"
          width="88"
          height="34"
          rx="4"
          fill={isForm ? paper : "none"}
          stroke={isForm ? brass : forest}
          strokeWidth="1"
        />
        <rect
          x="116"
          y="444"
          width="88"
          height="6"
          fill={isForm ? forest : "none"}
          stroke={isForm ? forest : forest}
          strokeWidth=".9"
        />
      </g>

      {/* Right Chair + Stone Side Drum */}
      <g>
        <rect
          x="694"
          y="394"
          width="38"
          height="52"
          rx="3"
          fill={isForm ? shade : "none"}
          stroke={forest}
          strokeWidth="1.1"
        />
        <ellipse
          cx="713"
          cy="394"
          rx="19"
          ry="5"
          fill={isForm ? paper : "none"}
          stroke={brass}
          strokeWidth="1"
        />
        <rect
          x="748"
          y="386"
          width="104"
          height="64"
          rx="6"
          fill={isForm ? sand : "none"}
          stroke={forest}
          strokeWidth="1.2"
        />
        <rect
          x="756"
          y="406"
          width="88"
          height="34"
          rx="4"
          fill={isForm ? paper : "none"}
          stroke={isForm ? brass : forest}
          strokeWidth="1"
        />
        <rect
          x="756"
          y="444"
          width="88"
          height="6"
          fill={isForm ? forest : "none"}
          stroke={forest}
          strokeWidth=".9"
        />
      </g>

      {/* =====================================================================
          7. ATMOSPHERIC FINISH: GOLDEN SUNWASH ON FORM VS CAD TAGS ON OUTLINE
      ===================================================================== */}
      {isForm ? (
        <polygon points="0,0 440,0 960,540 520,540" fill="url(#vva-sunbeam)" />
      ) : (
        <g
          fill={forest}
          stroke="none"
          fontSize="10"
          fontWeight="500"
          letterSpacing="0.16em"
        >
          <text x="42" y="54" opacity=".78">
            SECT. 02 // BARREL VAULT &amp; FLUTING
          </text>
          <text x="918" y="54" textAnchor="end" opacity=".78">
            R = 2.86M // SCALE 1:25
          </text>
          <text x={cx} y="520" textAnchor="middle" fill={forest} opacity=".72">
            FLR +0.45M TRAVERTINE PLINTH DATUM
          </text>
          {/* Crisp Registration Corner Crosshairs */}
          <path
            stroke={brass}
            strokeWidth=".95"
            d="M28 28h16m-8-8v16M916 28h16m-8-8v16M28 512h16m-8-8v16M916 512h16m-8-8v16"
          />
        </g>
      )}
    </svg>
  );
}
