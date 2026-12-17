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
            { drawSVG: "100%", duration: 0.35, stagger: 0.015, ease: EASE.scrub },
            0,
          )
            .fromTo(
              wallStrokes,
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.45, stagger: 0.018, ease: EASE.scrub },
              0.18,
            )
            .fromTo(
              washFills,
              { opacity: 0 },
              { opacity: 1, duration: 0.38, stagger: 0.04, ease: EASE.out },
              0.38,
            )
            .fromTo(
              detailStrokes,
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.48, stagger: 0.015, ease: EASE.scrub },
              0.42,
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
          "radial-gradient(circle at 68% 35%, rgba(180,154,114,0.14), transparent 60%), linear-gradient(rgba(232,226,214,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(232,226,214,0.04) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 36px 36px, 36px 36px",
      }}
    >
      {/* Interactive Sheet Header & View Isolation Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-2 sm:px-6">
        <span className="text-beige font-sans text-[10px] tracking-[0.22em] uppercase">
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
          className="text-gold h-full w-full p-4 md:p-6"
        >
          {/* =====================================================================
            LAYER 1: SHEET MARGIN, MODULAR AXIS GRID A-D / 01-03 & TITLE BLOCK
        ===================================================================== */}
          <g data-bp-layer="grid">
            <rect
              x="16"
              y="16"
              width="768"
              height="418"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <rect
              x="22"
              y="22"
              width="756"
              height="406"
              stroke="#E8E2D6"
              strokeOpacity="0.24"
              strokeWidth="0.7"
            />

            {/* Structural Column Grid Axes + Top Axis Callout Bubbles */}
            {COLS.map((c) => (
              <g key={c.label}>
                <line
                  x1={c.x}
                  y1="44"
                  x2={c.x}
                  y2="394"
                  stroke="#E8E2D6"
                  strokeOpacity="0.22"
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
                  strokeOpacity="0.22"
                  strokeDasharray="4 4"
                  strokeWidth="0.75"
                />
                <circle cx="36" cy={r.y} r="9" stroke="currentColor" strokeWidth="0.9" />
              </g>
            ))}

            {/* Zone Separator + Drafting Title Block Frame */}
            <line
              x1="542"
              y1="22"
              x2="542"
              y2="428"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <rect
              x="556"
              y="348"
              width="210"
              height="68"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line
              x1="556"
              y1="376"
              x2="766"
              y2="376"
              stroke="#E8E2D6"
              strokeOpacity="0.35"
              strokeWidth="0.8"
            />
            <line
              x1="556"
              y1="396"
              x2="766"
              y2="396"
              stroke="#E8E2D6"
              strokeOpacity="0.25"
              strokeWidth="0.7"
            />
          </g>

          {/* Crisp Beige Axis Labels & Title Block Typography (high contrast on #0F2A20) */}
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
              <text key={r.label} x="36" y={r.y + 3} textAnchor="middle">
                {r.label}
              </text>
            ))}
            <text x="566" y="366">
              VVA STUDIO // RESIDENCE ARCH-02
            </text>
            <text x="566" y="389" opacity="0.8">
              FLOORPLAN &amp; SECTION A—A
            </text>
            <text x="566" y="409" opacity="0.65">
              SCALE 1:50 • NORTH ↑
            </text>
          </g>

          {/* =====================================================================
            LAYER 2: MASTER ARCHITECTURAL FLOORPLAN (LEFT SHEET)
        ===================================================================== */}
          <g
            data-bp-layer="walls"
            className={`transition-opacity duration-300 ${planDim}`}
          >
            {/* Ambient Spatial Zone Fills (`data-bp-fill`) */}
            <rect
              data-bp-fill="true"
              x="232"
              y="100"
              width="110"
              height="106"
              fill="#E8E2D6"
              fillOpacity="0.09"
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

            {/* Main Perimeter Double-Line Structural Walls with Garden Openings */}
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

            {/* Interior Partition Walls + Doorway Swing Breaks */}
            <path
              d="M218 86V146M218 186V366M356 86V132M356 172V366M80 220H184M218 220H322M356 220H412M454 220H494"
              stroke="#E8E2D6"
              strokeWidth="1.2"
            />

            {/* Stepped Architectural Entry Apron + Swing Door Arc at Foyer */}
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

            {/* Internal Suite / Courtyard Door Swing Arcs */}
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

            {/* Central Reflecting Courtyard Water Pool & Floating Stepping Stones */}
            <rect
              x="232"
              y="100"
              width="110"
              height="106"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <rect
              x="240"
              y="108"
              width="94"
              height="90"
              stroke="#E8E2D6"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
            <rect
              x="248"
              y="144"
              width="22"
              height="18"
              stroke="#E8E2D6"
              strokeWidth="0.9"
            />
            <rect
              x="278"
              y="144"
              width="22"
              height="18"
              stroke="#E8E2D6"
              strokeWidth="0.9"
            />
            <rect
              x="308"
              y="144"
              width="22"
              height="18"
              stroke="#E8E2D6"
              strokeWidth="0.9"
            />

            {/* Floating Staircase Flight (West Wing) + Direction Vector */}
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

            {/* Structural Column Nodes across modular axes */}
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
            LAYER 3: INTERIOR PLAN ZONING, SECTION A-A ELEVATION & HELIODON
        ===================================================================== */}
          <g data-bp-layer="detail">
            {/* Furniture Zoning inside Floorplan (Salon, Dining, Studio Suite) */}
            <g className={`transition-opacity duration-300 ${planDim}`}>
              {/* Salon L-Sofa + Coffee Drum + Hearth */}
              <path
                d="M96 116H172V140H122V194H96Z"
                stroke="#E8E2D6"
                strokeOpacity="0.82"
                strokeWidth="1"
              />
              <circle cx="152" cy="172" r="14" stroke="currentColor" strokeWidth="1" />
              {/* Dining Table + Chairs & Kitchen Prep Counter */}
              <rect
                x="248"
                y="242"
                width="78"
                height="36"
                stroke="#E8E2D6"
                strokeOpacity="0.82"
                strokeWidth="1"
              />
              <rect
                x="242"
                y="316"
                width="94"
                height="22"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* Master Suite Bed Plinth + Side Pedestals + Timber Wardrobes */}
              <rect
                x="382"
                y="106"
                width="66"
                height="58"
                stroke="#E8E2D6"
                strokeOpacity="0.82"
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
              {/* Lounge Daybed + Terrace Glazing Track */}
              <rect
                x="376"
                y="246"
                width="94"
                height="44"
                stroke="#E8E2D6"
                strokeOpacity="0.72"
                strokeWidth="0.95"
              />
              <line
                x1="386"
                y1="364"
                x2="436"
                y2="364"
                stroke="currentColor"
                strokeWidth="2.4"
              />
              {/* Planimetric Courtyard Tree Canopy Symbol */}
              <circle cx="446" cy="396" r="18" stroke="currentColor" strokeWidth="0.95" />
              <circle
                cx="446"
                cy="396"
                r="10"
                stroke="#E8E2D6"
                strokeOpacity="0.55"
                strokeDasharray="2 3"
                strokeWidth="0.8"
              />
            </g>

            {/* Architectural Micro-Labels in Floorplan & Section */}
            <g
              data-bp-fill="true"
              fill="#E8E2D6"
              fillOpacity="0.75"
              stroke="none"
              fontSize="7.5"
              letterSpacing="0.14em"
            >
              <text x="148" y="208" textAnchor="middle">
                LIVING SALON
              </text>
              <text x="287" y="182" textAnchor="middle">
                WATER COURT
              </text>
              <text x="287" y="294" textAnchor="middle">
                DINING &amp; KITCHEN
              </text>
              <text x="424" y="202" textAnchor="middle">
                MASTER SUITE
              </text>
              <text x="562" y="54">
                SECTION A—A // CANTILEVER STUDY
              </text>
              <text x="562" y="216">
                SOLAR HELIODON &amp; WIND AXIS
              </text>
            </g>

            {/* Section A-A Elevation Slice & Heliodon Study (Right Column) */}
            <g className={`transition-opacity duration-300 ${secDim}`}>
              {/* Ground Plinth Datum */}
              <line
                x1="560"
                y1="184"
                x2="764"
                y2="184"
                stroke="#E8E2D6"
                strokeWidth="1.3"
              />
              {/* Double-Height Structural Section Volume & Skylight Canopy */}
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
              {/* Glass Courtyard Studio Pavilion in Section */}
              <rect
                x="700"
                y="128"
                width="52"
                height="56"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* Dramatic Overhanging Louvered Roof Canopy */}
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
              {/* Stepped Stair Diagonal Profile in Section */}
              <path d="M586 182L622 146" stroke="currentColor" strokeWidth="1.2" />

              {/* Circular Solar Heliodon & Wind Vector Compass */}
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
                x1="606"
                y1="278"
                x2="718"
                y2="278"
                stroke="#E8E2D6"
                strokeOpacity="0.45"
                strokeWidth="0.8"
              />
              <line
                x1="662"
                y1="222"
                x2="662"
                y2="334"
                stroke="#E8E2D6"
                strokeOpacity="0.45"
                strokeWidth="0.8"
              />
              {/* Angled Summer Solstice Sun Vector + Breezing Wind Stream */}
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
                r="4.5"
                fill="currentColor"
                stroke="#E8E2D6"
                strokeWidth="0.9"
              />
              <path
                d="M578 308Q624 294 676 312Q714 322 748 302"
                stroke="#E8E2D6"
                strokeOpacity="0.7"
                strokeDasharray="4 3"
                strokeWidth="1"
              />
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
