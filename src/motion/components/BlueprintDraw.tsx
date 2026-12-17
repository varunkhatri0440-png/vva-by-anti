"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { repeatSvg } from "@/components/studies/projection";
import {
  ensureDrawSVG,
  ensureScrollTrigger,
  registerGsap,
  scheduleScrollTriggerRefresh,
} from "@/motion/registerGsap";
import { EASE, MOTION_CONFIG } from "@/motion/tokens";

type FocusMode = "all" | "plan" | "section";

interface BlueprintDrawProps {
  slot?: string;
  image?: { src: string; alt: string } | null;
  aspect?: "16:9" | "3:2";
  resolveIntoPhoto?: boolean;
  className?: string;
}

const COLS = [
  { x: 76, label: "A" },
  { x: 218, label: "B" },
  { x: 356, label: "C" },
  { x: 498, label: "D" },
] as const;

const ROWS = [
  { y: 86, label: "01" },
  { y: 220, label: "02" },
  { y: 366, label: "03" },
] as const;

export function BlueprintDraw({
  slot = "architecture-blueprint-resolution",
  image = null,
  aspect = "16:9",
  resolveIntoPhoto = true,
  className = "",
}: BlueprintDrawProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const photoLayerRef = useRef<HTMLDivElement>(null);
  const [focusMode, setFocusMode] = useState<FocusMode>("all");

  useEffect(() => {
    registerGsap();
    const container = containerRef.current;
    const svg = svgRef.current;
    const photo = photoLayerRef.current;
    if (!container || !svg) return;

    let cancelled = false;
    let tl: gsap.core.Timeline | null = null;
    const mm = gsap.matchMedia();

    mm.add(
      {
        reduced: MOTION_CONFIG.reducedMotionQuery,
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { reduced } = ctx.conditions as { reduced: boolean };
        if (reduced) {
          if (photo && resolveIntoPhoto) {
            gsap.set(photo, { opacity: 1 });
          }
          return;
        }

        const run = async () => {
          await Promise.all([ensureDrawSVG(), ensureScrollTrigger()]);
          if (cancelled || !containerRef.current || !svgRef.current) return;

          const gridStrokes = svgRef.current.querySelectorAll(
            '[data-bp-layer="grid"] :is(path, rect, line, circle)',
          );
          const wallStrokes = svgRef.current.querySelectorAll(
            '[data-bp-layer="walls"] :is(path, rect, line, circle)',
          );
          const detailStrokes = svgRef.current.querySelectorAll(
            '[data-bp-layer="detail"] :is(path, rect, line, circle)',
          );
          const washFills = svgRef.current.querySelectorAll("[data-bp-fill]");

          tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 88%",
              end: "center 50%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            gridStrokes,
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: 0.35, stagger: 0.014, ease: EASE.scrub },
            0,
          )
            .fromTo(
              wallStrokes,
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.45, stagger: 0.016, ease: EASE.scrub },
              0.16,
            )
            .fromTo(
              washFills,
              { opacity: 0 },
              { opacity: 1, duration: 0.38, stagger: 0.03, ease: EASE.out },
              0.36,
            )
            .fromTo(
              detailStrokes,
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.48, stagger: 0.014, ease: EASE.scrub },
              0.4,
            );

          if (photo && resolveIntoPhoto) {
            tl.fromTo(photo, { opacity: 0 }, { opacity: 1, ease: EASE.scrub }, 0.65);
          }

          scheduleScrollTriggerRefresh();
        };

        void run();
      },
    );

    return () => {
      cancelled = true;
      tl?.scrollTrigger?.kill();
      tl?.kill();
      mm.revert();
    };
  }, [resolveIntoPhoto]);

  const planDim = focusMode === "section" ? "opacity-25" : "opacity-100";
  const secDim = focusMode === "plan" ? "opacity-25" : "opacity-100";

  return (
    <div
      ref={containerRef}
      className={`border-forest/25 relative overflow-hidden border bg-[#0F2A20] ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 68% 35%, rgba(180,154,114,0.16), transparent 60%), linear-gradient(rgba(232,226,214,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(232,226,214,0.045) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 36px 36px, 36px 36px",
      }}
    >
      {/* Interactive Sheet Header & View Isolation Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-2 sm:px-6">
        <span className="text-beige flex items-center gap-2.5 font-sans text-[10px] tracking-[0.22em] uppercase">
          <i
            aria-hidden="true"
            className="bg-gold inline-block h-1.5 w-1.5 rounded-full"
          />
          Architectural Sheet ARCH-02 // Concept Resolution
        </span>
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Inspect architectural blueprint zones"
        >
          {(
            [
              { id: "all", label: "Full Sheet" },
              { id: "plan", label: "Floorplan" },
              { id: "section", label: "Section & Climate" },
            ] as const
          ).map((tab) => {
            const active = focusMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFocusMode(tab.id)}
                className={`min-h-11 border px-3 text-[10px] font-medium tracking-[0.14em] uppercase transition-colors ${
                  active
                    ? "border-gold bg-white text-[#173F30]"
                    : "hover:border-gold border-white/20 text-white/90"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`relative w-full ${
          aspect === "16:9" ? "aspect-video" : "aspect-[3/2]"
        }`}
      >
        <svg
          ref={svgRef}
          aria-hidden="true"
          viewBox="0 0 800 450"
          fill="none"
          className="text-gold h-full w-full p-2 sm:p-3.5"
        >
          {/* =====================================================================
              LAYER 1: SHEET BORDER, AXIS BUBBLES A-D / 01-03 & TITLE BLOCK
          ===================================================================== */}
          <g data-bp-layer="grid">
            <rect
              x="12"
              y="12"
              width="776"
              height="426"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <rect
              x="18"
              y="18"
              width="764"
              height="414"
              stroke="#E8E2D6"
              strokeOpacity="0.26"
              strokeWidth="0.7"
            />

            {COLS.map((c) => (
              <g key={c.label}>
                <line
                  x1={c.x}
                  y1="44"
                  x2={c.x}
                  y2="404"
                  stroke="#E8E2D6"
                  strokeOpacity="0.2"
                  strokeDasharray="4 4"
                  strokeWidth="0.75"
                />
                <circle cx={c.x} cy="34" r="9" stroke="currentColor" strokeWidth="0.9" />
              </g>
            ))}
            {ROWS.map((r) => (
              <g key={r.label}>
                <line
                  x1="46"
                  y1={r.y}
                  x2="528"
                  y2={r.y}
                  stroke="#E8E2D6"
                  strokeOpacity="0.2"
                  strokeDasharray="4 4"
                  strokeWidth="0.75"
                />
                <circle cx="34" cy={r.y} r="9" stroke="currentColor" strokeWidth="0.9" />
              </g>
            ))}

            {/* Zone Separator + Formal Title Block */}
            <line
              x1="542"
              y1="18"
              x2="542"
              y2="432"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <rect
              x="554"
              y="348"
              width="218"
              height="74"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line
              x1="554"
              y1="374"
              x2="772"
              y2="374"
              stroke="#E8E2D6"
              strokeOpacity="0.35"
              strokeWidth="0.8"
            />
            <line
              x1="554"
              y1="398"
              x2="772"
              y2="398"
              stroke="#E8E2D6"
              strokeOpacity="0.25"
              strokeWidth="0.7"
            />
          </g>

          {/* Crisp Axis Numerals & Title Block */}
          <g
            data-bp-fill="true"
            fill="#E8E2D6"
            stroke="none"
            fontSize="8.5"
            fontWeight="500"
            letterSpacing="0.12em"
          >
            {COLS.map((c) => (
              <text key={c.label} x={c.x} y="37" textAnchor="middle">
                {c.label}
              </text>
            ))}
            {ROWS.map((r) => (
              <text key={r.label} x="34" y={r.y + 3} textAnchor="middle">
                {r.label}
              </text>
            ))}
            <text x="564" y="365">
              VVA STUDIO // RESIDENCE ARCH-02
            </text>
            <text x="564" y="390" opacity="0.82">
              FLOORPLAN &amp; SECTION A—A
            </text>
            <text x="564" y="413" opacity="0.68">
              SCALE 1:50 • NORTH ↑ • P-01
            </text>
          </g>

          {/* =====================================================================
              LAYER 2: MASTER DOUBLE-WALL FLOORPLAN, POOL & STAIR CORE (LEFT)
          ===================================================================== */}
          <g
            data-bp-layer="walls"
            className={`transition-opacity duration-300 ${planDim}`}
          >
            {/* Subtle Architectural Zone Washes */}
            <rect
              data-bp-fill="true"
              x="232"
              y="98"
              width="110"
              height="108"
              fill="#E8E2D6"
              fillOpacity="0.1"
              stroke="none"
            />
            <rect
              data-bp-fill="true"
              x="80"
              y="90"
              width="134"
              height="126"
              fill="currentColor"
              fillOpacity="0.06"
              stroke="none"
            />
            <rect
              data-bp-fill="true"
              x="360"
              y="90"
              width="134"
              height="272"
              fill="#E8E2D6"
              fillOpacity="0.05"
              stroke="none"
            />
            {/* Outdoor South Deck Terrace Wash */}
            <rect
              data-bp-fill="true"
              x="80"
              y="368"
              width="414"
              height="40"
              fill="#B49A72"
              fillOpacity="0.08"
              stroke="none"
            />

            {/* Double-Line Perimeter Poche Walls */}
            <path
              d="M76 86H126M170 86H498V366H436M386 366H76V86"
              stroke="#E8E2D6"
              strokeWidth="1.65"
            />
            <path
              d="M80 90H126M170 90H494V362H436M386 362H80V90"
              stroke="currentColor"
              strokeWidth="0.9"
            />

            {/* Interior Partition Walls + Doorway Thresholds */}
            <path
              d="M218 86V146M218 186V366M356 86V132M356 172V366M80 220H184M218 220H322M356 220H412M454 220H494"
              stroke="#E8E2D6"
              strokeWidth="1.2"
            />

            {/* Entry Apron & Pivot Door Swing */}
            <path
              stroke="currentColor"
              strokeWidth="0.95"
              d={repeatSvg(4, (i) => `M${104 - i * 4} ${54 + i * 7}H${190 + i * 4}`)}
            />
            <line x1="130" y1="86" x2="130" y2="122" stroke="#E8E2D6" strokeWidth="1" />
            <path
              d="M130 122A36 36 0 0 0 166 86"
              stroke="currentColor"
              strokeWidth="0.95"
            />

            {/* Suite & Courtyard Door Arcs */}
            <path
              d="M218 148A36 36 0 0 1 254 184"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <line
              x1="218"
              y1="184"
              x2="254"
              y2="184"
              stroke="#E8E2D6"
              strokeWidth="0.85"
            />
            <path
              d="M356 134A36 36 0 0 0 320 170"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <line
              x1="356"
              y1="170"
              x2="320"
              y2="170"
              stroke="#E8E2D6"
              strokeWidth="0.85"
            />

            {/* Water Court + 3 Elevated Stepping Pads (`y=124..142` clear above WATER COURT label) */}
            <rect
              x="232"
              y="98"
              width="110"
              height="108"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <rect
              x="240"
              y="106"
              width="94"
              height="92"
              stroke="#E8E2D6"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
            <rect
              x="248"
              y="128"
              width="22"
              height="18"
              stroke="#E8E2D6"
              strokeWidth="0.9"
            />
            <rect
              x="278"
              y="128"
              width="22"
              height="18"
              stroke="#E8E2D6"
              strokeWidth="0.9"
            />
            <rect
              x="308"
              y="128"
              width="22"
              height="18"
              stroke="#E8E2D6"
              strokeWidth="0.9"
            />
            <path
              stroke="#E8E2D6"
              strokeOpacity="0.35"
              strokeWidth="0.7"
              d="M248 164H284M298 118H326"
            />

            {/* West Floating Staircase Treads + Guard Handrails + UP Arrow */}
            <line
              x1="88"
              y1="234"
              x2="88"
              y2="352"
              stroke="#E8E2D6"
              strokeOpacity="0.55"
              strokeWidth="0.85"
            />
            <line
              x1="168"
              y1="234"
              x2="168"
              y2="352"
              stroke="#E8E2D6"
              strokeOpacity="0.55"
              strokeWidth="0.85"
            />
            <path
              stroke="currentColor"
              strokeWidth="0.95"
              d={repeatSvg(9, (i) => `M88 ${240 + i * 13}H168`)}
            />
            <path
              d="M128 352V246M122 254L128 246L134 254"
              stroke="#E8E2D6"
              strokeWidth="1.05"
            />

            {/* Modular Structural Column Anchor Nodes */}
            {COLS.map((c) =>
              ROWS.map((r) => (
                <rect
                  key={`${c.label}_${r.label}`}
                  x={c.x - 4}
                  y={r.y - 4}
                  width="8"
                  height="8"
                  fill="#0F2A20"
                  stroke="currentColor"
                  strokeWidth="1.15"
                />
              )),
            )}
          </g>

          {/* =====================================================================
              LAYER 3: DETAILED FURNITURE PLANS, SUNLIT SECTION A-A & HELIODON
          ===================================================================== */}
          <g data-bp-layer="detail">
            {/* Furniture Plans & Outdoor Terrace Details */}
            <g className={`transition-opacity duration-300 ${planDim}`}>
              {/* Living Salon L-Sofa + Coffee Table + Hearth Trim */}
              <path
                d="M96 116H172V140H122V194H96Z"
                stroke="#E8E2D6"
                strokeOpacity="0.85"
                strokeWidth="1"
              />
              <circle cx="154" cy="172" r="14" stroke="currentColor" strokeWidth="1" />

              {/* Dining Slab + 6 Architectural Dining Stool Circles + Fluted Kitchen Island */}
              <rect
                x="248"
                y="246"
                width="78"
                height="32"
                stroke="#E8E2D6"
                strokeOpacity="0.85"
                strokeWidth="1"
              />
              {[258, 287, 316].map((sx) => (
                <g key={sx}>
                  <circle
                    cx={sx}
                    cy="238"
                    r="4.5"
                    stroke="currentColor"
                    strokeWidth="0.85"
                  />
                  <circle
                    cx={sx}
                    cy="286"
                    r="4.5"
                    stroke="currentColor"
                    strokeWidth="0.85"
                  />
                </g>
              ))}
              <rect
                x="242"
                y="322"
                width="94"
                height="20"
                stroke="currentColor"
                strokeWidth="1"
              />
              <rect
                x="252"
                y="326"
                width="26"
                height="12"
                stroke="#E8E2D6"
                strokeOpacity="0.5"
                strokeWidth="0.75"
              />

              {/* Master Suite Bed Monolith + Nightstands + Fluted Wardrobes */}
              <rect
                x="382"
                y="106"
                width="66"
                height="58"
                stroke="#E8E2D6"
                strokeOpacity="0.85"
                strokeWidth="1"
              />
              <rect
                x="382"
                y="168"
                width="22"
                height="14"
                stroke="currentColor"
                strokeWidth="0.9"
              />
              <rect
                x="426"
                y="168"
                width="22"
                height="14"
                stroke="currentColor"
                strokeWidth="0.9"
              />
              <rect
                x="470"
                y="96"
                width="18"
                height="114"
                stroke="currentColor"
                strokeWidth="0.95"
              />

              {/* Library Lounge Bay (`356..498, 220..366`): Twin Reading Chairs, Round Table & Hearth */}
              <rect
                x="376"
                y="246"
                width="42"
                height="42"
                rx="4"
                stroke="#E8E2D6"
                strokeOpacity="0.82"
                strokeWidth="0.95"
              />
              <rect
                x="434"
                y="246"
                width="42"
                height="42"
                rx="4"
                stroke="#E8E2D6"
                strokeOpacity="0.82"
                strokeWidth="0.95"
              />
              <circle cx="426" cy="306" r="14" stroke="currentColor" strokeWidth="1" />
              <rect
                x="484"
                y="248"
                width="10"
                height="76"
                stroke="currentColor"
                strokeWidth="1"
              />

              {/* South Garden Deck Lines + Timber Bench + Twin Architectural Canopy Trees */}
              <line
                x1="76"
                y1="406"
                x2="498"
                y2="406"
                stroke="#E8E2D6"
                strokeOpacity="0.4"
                strokeWidth="0.9"
              />
              <line
                x1="386"
                y1="364"
                x2="436"
                y2="364"
                stroke="currentColor"
                strokeWidth="2.4"
              />
              <rect
                x="242"
                y="382"
                width="104"
                height="14"
                stroke="currentColor"
                strokeWidth="0.9"
              />
              {/* East Tree Canopy */}
              <circle cx="448" cy="392" r="16" stroke="currentColor" strokeWidth="0.95" />
              <circle
                cx="448"
                cy="392"
                r="8"
                stroke="#E8E2D6"
                strokeOpacity="0.5"
                strokeDasharray="2 3"
                strokeWidth="0.8"
              />
              {/* West Tree Canopy */}
              <circle cx="116" cy="392" r="14" stroke="currentColor" strokeWidth="0.95" />
              <circle
                cx="116"
                cy="392"
                r="7"
                stroke="#E8E2D6"
                strokeOpacity="0.5"
                strokeDasharray="2 3"
                strokeWidth="0.8"
              />
            </g>

            {/* Plan & Section Architectural Zone Typography */}
            <g
              data-bp-fill="true"
              fill="#E8E2D6"
              fillOpacity="0.78"
              stroke="none"
              fontSize="7.2"
              letterSpacing="0.14em"
            >
              <text x="148" y="210" textAnchor="middle">
                LIVING SALON
              </text>
              <text x="128" y="357" textAnchor="middle">
                UP • 14 TREADS
              </text>
              <text x="287" y="186" textAnchor="middle">
                WATER COURT
              </text>
              <text x="287" y="308" textAnchor="middle">
                DINING &amp; KITCHEN
              </text>
              <text x="424" y="206" textAnchor="middle">
                MASTER SUITE
              </text>
              <text x="426" y="344" textAnchor="middle">
                LIBRARY LOUNGE
              </text>
              <text x="560" y="54">
                SECTION A—A // CANTILEVER STUDY
              </text>
              <text x="560" y="216">
                SOLAR HELIODON &amp; WIND AXIS
              </text>
            </g>

            {/* Sunlit Section A-A Elevation Slice & Architectural Heliodon (Right Column) */}
            <g className={`transition-opacity duration-300 ${secDim}`}>
              {/* Ground Plinth & Elevation Tick Scale (`0.0 / +3.6 / +7.2`) */}
              <line
                x1="556"
                y1="184"
                x2="766"
                y2="184"
                stroke="#E8E2D6"
                strokeWidth="1.3"
              />
              <path
                stroke="currentColor"
                strokeWidth="0.8"
                d="M558 184V92M554 184H562M554 144H562M554 92H562"
              />
              {/* Translucent Sunbeam Casting Diagonally From Clerestory Atrium Into Pool */}
              <polygon
                data-bp-fill="true"
                points="632,104 676,104 740,184 700,184"
                fill="#B49A72"
                fillOpacity="0.18"
                stroke="none"
              />
              {/* Double-Height Structural Poche Volume */}
              <rect
                data-bp-fill="true"
                x="576"
                y="104"
                width="124"
                height="80"
                fill="#E8E2D6"
                fillOpacity="0.06"
                stroke="none"
              />
              <path
                d="M576 184V104H700V184M632 104V184M576 144H700"
                stroke="#E8E2D6"
                strokeWidth="1.15"
              />
              {/* Courtyard Studio Glazing & Canopy Fin Louvers */}
              <rect
                x="700"
                y="128"
                width="52"
                height="56"
                stroke="currentColor"
                strokeWidth="1"
              />
              <rect
                x="564"
                y="92"
                width="194"
                height="12"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <path
                stroke="currentColor"
                strokeWidth="0.95"
                d={repeatSvg(8, (i) => `M${584 + i * 22} 104V112`)}
              />
              {/* Stepped Architectural Section Stair Profile */}
              <path
                stroke="currentColor"
                strokeWidth="1.15"
                d="M584 184V176H592V168H600V160H608V152H616V144"
              />

              {/* Circular Heliodon Compass Rose & Solstice Rays + Monsoon Breeze Streamline */}
              <circle cx="662" cy="278" r="46" stroke="currentColor" strokeWidth="1.1" />
              <circle
                cx="662"
                cy="278"
                r="28"
                stroke="#E8E2D6"
                strokeOpacity="0.55"
                strokeDasharray="3 3"
                strokeWidth="0.85"
              />
              <line
                x1="604"
                y1="278"
                x2="720"
                y2="278"
                stroke="#E8E2D6"
                strokeOpacity="0.45"
                strokeWidth="0.8"
              />
              <line
                x1="662"
                y1="220"
                x2="662"
                y2="336"
                stroke="#E8E2D6"
                strokeOpacity="0.45"
                strokeWidth="0.8"
              />
              <path d="M662 222L667 232H657Z" fill="currentColor" stroke="none" />
              {/* Glowing Sun Orb & Solstice Shaft */}
              <line
                x1="696"
                y1="240"
                x2="646"
                y2="294"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <circle
                cx="696"
                cy="240"
                r="9"
                fill="#B49A72"
                fillOpacity="0.24"
                stroke="none"
                data-bp-fill="true"
              />
              <circle
                cx="696"
                cy="240"
                r="4.5"
                fill="currentColor"
                stroke="#E8E2D6"
                strokeWidth="0.9"
              />
              {/* Aerodynamic Wind Flow Arc + Arrowhead */}
              <path
                d="M578 308Q624 294 676 312Q714 322 748 302"
                stroke="#E8E2D6"
                strokeOpacity="0.72"
                strokeDasharray="4 3"
                strokeWidth="1"
              />
              <path d="M742 300L750 301L746 308" stroke="#E8E2D6" strokeWidth="1" />
            </g>
          </g>
        </svg>

        {resolveIntoPhoto ? (
          <div
            ref={photoLayerRef}
            className="absolute inset-0 opacity-0 will-change-[opacity]"
          >
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover"
              />
            ) : (
              <PlaceholderImage aspect={aspect} slot={slot} className="h-full border-0" />
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
