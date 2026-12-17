import { repeatSvg, STUDY_INK } from "./projection";

const { forest, brass, paper, sand, shade, deep } = STUDY_INK;

interface LineFormPlateProps {
  variant: "outline" | "form";
}

/**
 * Pixel-locked 16:9 Architectural Vaulted Salon (`viewBox="0 0 960 540"`):
 * - "outline": CAD drafting construction blueprint with geometric radius arcs & registration hairlines
 * - "form": rich three-dimensional materiality with carved stone vault soffits, deep walnut fluting,
 *   arched specular mirrors, #173F30 portal niche with lantern glow, fluted ceramic vases,
 *   layered bouclé club seating & warm afternoon sunbeam across stepped travertine.
 */
export function LineFormPlate({ variant }: LineFormPlateProps) {
  const isForm = variant === "form";
  const cx = 480;
  const springY = 356;
  const vaultRadii = [286, 246, 208, 172, 138, 106] as const;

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
            <stop offset="0%" stopColor="#FCFBF8" />
            <stop offset="55%" stopColor="#EAE3D5" />
            <stop offset="100%" stopColor="#D3C8B3" />
          </linearGradient>
          <linearGradient id="vva-vault-rib" x1="0" y1="0" x2="1" y2="0.85">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".98" />
            <stop offset="50%" stopColor="#EEE8DC" stopOpacity=".98" />
            <stop offset="100%" stopColor="#C8BCA6" stopOpacity=".98" />
          </linearGradient>
          <linearGradient id="vva-vault-soffit" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#BFB39B" />
            <stop offset="100%" stopColor="#9A8E77" />
          </linearGradient>
          <linearGradient id="vva-walnut-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#173F30" stopOpacity=".24" />
            <stop offset="100%" stopColor="#102C21" stopOpacity=".38" />
          </linearGradient>
          <linearGradient id="vva-portal-depth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#173F30" />
            <stop offset="68%" stopColor="#102D22" />
            <stop offset="100%" stopColor="#0A1E16" />
          </linearGradient>
          <linearGradient id="vva-sunbeam" x1="0.08" y1="0" x2="0.92" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".42" />
            <stop offset="46%" stopColor="#B49A72" stopOpacity=".18" />
            <stop offset="100%" stopColor="#173F30" stopOpacity=".26" />
          </linearGradient>
          <linearGradient id="vva-step-riser" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B3A791" />
            <stop offset="50%" stopColor="#D3CBB9" />
            <stop offset="100%" stopColor="#9F937D" />
          </linearGradient>
          <linearGradient id="vva-mirror-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".85" />
            <stop offset="45%" stopColor="#E8E2D6" stopOpacity=".5" />
            <stop offset="100%" stopColor="#B9AF9C" stopOpacity=".65" />
          </linearGradient>
          <radialGradient id="vva-halo-glow" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#B49A72" stopOpacity=".58" />
            <stop offset="65%" stopColor="#B49A72" stopOpacity=".16" />
            <stop offset="100%" stopColor="#B49A72" stopOpacity="0" />
          </radialGradient>
        </defs>
      )}

      {/* =====================================================================
          1. BACKDROP: CAD BLUEPRINT GRID VS MATERIALIZED STONE SHELL
      ===================================================================== */}
      {isForm ? (
        <g>
          <rect width="960" height="540" fill="url(#vva-form-bg)" />
          <rect x="0" y="0" width="960" height={springY} fill="#F3EFE6" />
          <rect x="0" y={springY} width="960" height={540 - springY} fill="#DFD7C8" />
          {/* Ceiling cornice overhang shadow band */}
          <rect x="0" y="0" width="960" height="16" fill="#173F30" fillOpacity=".14" />
        </g>
      ) : (
        <g>
          <rect width="960" height="540" fill="#F6F3EC" />
          <path
            stroke={brass}
            strokeWidth=".55"
            opacity=".38"
            d={
              repeatSvg(25, (i) => `M${i * 40} 0V540`) +
              repeatSvg(14, (i) => `M0 ${i * 40}H960`)
            }
          />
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
            opacity=".52"
          />
        </g>
      )}

      {/* =====================================================================
          2. 3D STEPPED RECEDING BARREL-VAULT PLASTER RIBS & BEVEL SOFFITS
      ===================================================================== */}
      <g>
        {vaultRadii.map((r, idx) => (
          <g key={r}>
            {isForm && idx > 0 && (
              <path
                d={archD(r + 5)}
                stroke="url(#vva-vault-soffit)"
                strokeWidth="7"
                opacity=".72"
              />
            )}
            <path
              d={archD(r) + (isForm ? "Z" : "")}
              fill={isForm ? (idx % 2 === 0 ? "url(#vva-vault-rib)" : sand) : "none"}
              fillOpacity={isForm ? (0.95 - idx * 0.04).toFixed(2) : undefined}
              stroke={forest}
              strokeOpacity={isForm ? 0.28 + idx * 0.06 : 0.86}
              strokeWidth={isForm ? (idx === 0 ? 1.25 : 0.9) : idx === 0 ? 1.35 : 0.95}
            />
          </g>
        ))}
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
          3. MONUMENTAL #173F30 ARCHWAY SANCTUM, COVE GLOW & OCULUS
      ===================================================================== */}
      <g>
        {isForm && (
          <ellipse
            cx={cx}
            cy={springY - 54}
            rx="102"
            ry="102"
            fill="url(#vva-halo-glow)"
          />
        )}
        <path
          d={archD(72) + "Z"}
          fill={isForm ? "url(#vva-portal-depth)" : "none"}
          stroke={isForm ? brass : forest}
          strokeWidth={isForm ? "1.65" : "1.5"}
        />
        <path
          d={archD(78)}
          stroke={brass}
          strokeWidth={isForm ? "1.25" : "1"}
          strokeDasharray={isForm ? undefined : "5 4"}
        />
        <circle
          cx={cx}
          cy={springY - 56}
          r="28"
          fill={isForm ? paper : "none"}
          fillOpacity={isForm ? ".16" : undefined}
          stroke={brass}
          strokeWidth={isForm ? "1.85" : "1.2"}
        />
        <line
          x1={cx}
          y1={springY - 122}
          x2={cx}
          y2={springY}
          stroke={brass}
          strokeWidth={isForm ? "1.1" : ".85"}
          opacity={isForm ? ".68" : ".85"}
        />
      </g>

      {/* =====================================================================
          4. FLUTED WALNUT WINGS, ARCHED SPECULAR MIRRORS & SCONCE GLOW
      ===================================================================== */}
      {/* Left Gallery Wing */}
      <g>
        <rect
          x="36"
          y="78"
          width="146"
          height="278"
          fill={isForm ? "url(#vva-walnut-panel)" : "none"}
          stroke={isForm ? brass : forest}
          strokeWidth="1.1"
        />
        <path
          stroke={forest}
          strokeWidth={isForm ? "1.35" : ".85"}
          opacity={isForm ? ".52" : ".75"}
          d={repeatSvg(11, (i) => `M${48 + i * 12} 84V350`)}
        />
        {isForm && (
          <path
            stroke={paper}
            strokeWidth=".75"
            opacity=".36"
            d={repeatSvg(11, (i) => `M${50 + i * 12} 86V348`)}
          />
        )}
        <path
          d="M72 342V172A37 37 0 0 1 146 172V342Z"
          fill={isForm ? "url(#vva-mirror-sheen)" : "none"}
          stroke={brass}
          strokeWidth="1.25"
        />
        {isForm && (
          <line
            x1="84"
            y1="268"
            x2="132"
            y2="176"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            opacity=".42"
          />
        )}
        {isForm && <circle cx="164" cy="212" r="18" fill="url(#vva-halo-glow)" />}
        <line x1="164" y1="184" x2="164" y2="240" stroke={brass} strokeWidth="2.2" />
      </g>

      {/* Right Gallery Wing (symmetric) */}
      <g>
        <rect
          x="778"
          y="78"
          width="146"
          height="278"
          fill={isForm ? "url(#vva-walnut-panel)" : "none"}
          stroke={isForm ? brass : forest}
          strokeWidth="1.1"
        />
        <path
          stroke={forest}
          strokeWidth={isForm ? "1.35" : ".85"}
          opacity={isForm ? ".52" : ".75"}
          d={repeatSvg(11, (i) => `M${790 + i * 12} 84V350`)}
        />
        {isForm && (
          <path
            stroke={paper}
            strokeWidth=".75"
            opacity=".36"
            d={repeatSvg(11, (i) => `M${792 + i * 12} 86V348`)}
          />
        )}
        <path
          d="M814 342V172A37 37 0 0 1 888 172V342Z"
          fill={isForm ? "url(#vva-mirror-sheen)" : "none"}
          stroke={brass}
          strokeWidth="1.25"
        />
        {isForm && (
          <line
            x1="826"
            y1="268"
            x2="874"
            y2="176"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            opacity=".42"
          />
        )}
        {isForm && <circle cx="796" cy="212" r="18" fill="url(#vva-halo-glow)" />}
        <line x1="796" y1="184" x2="796" y2="240" stroke={brass} strokeWidth="2.2" />
      </g>

      {/* =====================================================================
          5. SUSPENDED TWIN-HALO ARCHITECTURAL CHANDELIER
      ===================================================================== */}
      <g>
        {isForm && (
          <ellipse cx={cx} cy="124" rx="88" ry="26" fill="url(#vva-halo-glow)" />
        )}
        <line x1={cx} y1="12" x2={cx} y2="112" stroke={brass} strokeWidth="1.45" />
        <ellipse
          cx={cx}
          cy="118"
          rx="68"
          ry="13"
          fill={isForm ? paper : "none"}
          fillOpacity={isForm ? ".42" : undefined}
          stroke={brass}
          strokeWidth={isForm ? "2.1" : "1.25"}
        />
        <ellipse
          cx={cx}
          cy="132"
          rx="42"
          ry="8"
          fill={isForm ? brass : "none"}
          fillOpacity={isForm ? ".25" : undefined}
          stroke={isForm ? forest : brass}
          strokeWidth="1.25"
        />
      </g>

      {/* =====================================================================
          6. TRAVERTINE STEPS, SCULPTED AMPHORA PEDESTALS & BOUCLE CLUB CHAIRS
      ===================================================================== */}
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
                strokeOpacity={isForm ? ".48" : ".85"}
              />
            </g>
          );
        })}
      </g>

      {/* Symmetrical Foreground Lounge Chairs, Olive Branches & Fluted Side Drums + Vases */}
      {/* Left Bay */}
      <g>
        {/* Botanical Olive Branch Silhouette tucked cleanly behind chair */}
        <path
          stroke={forest}
          strokeWidth={isForm ? "1.35" : ".9"}
          opacity={isForm ? ".78" : ".68"}
          d="M94 388Q86 350 74 322M84 358L66 344M88 342L104 328"
        />
        {/* Side Drum + Ceramic Amphora Vase */}
        <rect
          x="228"
          y="394"
          width="38"
          height="52"
          rx="3"
          fill={isForm ? shade : "none"}
          stroke={forest}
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
        <path
          d="M238 394L241 370H253L256 394Z"
          fill={isForm ? deep : "none"}
          stroke={isForm ? brass : forest}
          strokeWidth="1"
        />
        {/* Bouclé Club Chair with Backrest Bolster & Shadow Plinth */}
        <rect
          x="108"
          y="386"
          width="104"
          height="64"
          rx="8"
          fill={isForm ? sand : "none"}
          stroke={forest}
          strokeWidth="1.2"
        />
        <rect
          x="116"
          y="392"
          width="88"
          height="16"
          rx="5"
          fill={isForm ? deep : "none"}
          fillOpacity={isForm ? ".18" : undefined}
          stroke={isForm ? brass : forest}
          strokeWidth=".9"
        />
        <rect
          x="116"
          y="408"
          width="88"
          height="34"
          rx="5"
          fill={isForm ? paper : "none"}
          stroke={brass}
          strokeWidth="1"
        />
        <rect
          x="116"
          y="444"
          width="88"
          height="6"
          fill={isForm ? forest : "none"}
          stroke={forest}
          strokeWidth=".9"
        />
      </g>

      {/* Right Bay */}
      <g>
        <path
          stroke={forest}
          strokeWidth={isForm ? "1.35" : ".9"}
          opacity={isForm ? ".78" : ".68"}
          d="M866 388Q874 350 886 322M876 358L894 344M872 342L856 328"
        />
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
        <path
          d="M704 394L707 370H719L722 394Z"
          fill={isForm ? deep : "none"}
          stroke={isForm ? brass : forest}
          strokeWidth="1"
        />
        <rect
          x="748"
          y="386"
          width="104"
          height="64"
          rx="8"
          fill={isForm ? sand : "none"}
          stroke={forest}
          strokeWidth="1.2"
        />
        <rect
          x="756"
          y="392"
          width="88"
          height="16"
          rx="5"
          fill={isForm ? deep : "none"}
          fillOpacity={isForm ? ".18" : undefined}
          stroke={isForm ? brass : forest}
          strokeWidth=".9"
        />
        <rect
          x="756"
          y="408"
          width="88"
          height="34"
          rx="5"
          fill={isForm ? paper : "none"}
          stroke={brass}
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
          7. GOLDEN DIAGONAL SUNWASH ON FORM VS CLEAN CAD DATUMS (NO BADGE COLLISION!)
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
          <text x="42" y="516" opacity=".76">
            SECT. 02 // BARREL VAULT
          </text>
          <text x={cx} y="516" textAnchor="middle" opacity=".76">
            FLR +0.45M TRAVERTINE DATUM
          </text>
          <text x="918" y="516" textAnchor="end" opacity=".76">
            R = 2.86M // SCALE 1:25
          </text>
          <path
            stroke={brass}
            strokeWidth=".95"
            d="M28 28h16m-8-8v16M916 28h16m-8-8v16M28 492h16m-8-8v16M916 492h16m-8-8v16"
          />
        </g>
      )}
    </svg>
  );
}
