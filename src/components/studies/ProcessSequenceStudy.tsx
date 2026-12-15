import type { CSSProperties } from "react";
import { repeatSvg, STUDY_INK } from "./projection";

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;

/** 8-bay stepped critical-path colonnade diagram for /process hero. */
export function ProcessSequenceStudy({ className = "" }: { className?: string }) {
  const bays = 8;

  return (
    <svg
      data-study-canvas="true"
      className={`residence ${className}`}
      viewBox="0 0 860 620"
      fill="none"
      stroke={forest}
      strokeWidth="1.15"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Background perspective coordinates */}
      <g stroke={brass} strokeWidth=".75" opacity=".7">
        <path strokeDasharray="8 4 2 4" d="M56 168H804M56 462H804" />
        <path d={repeatSvg(9, (i) => `M${110 + i * 80} 118V506`)} opacity=".55" />
      </g>

      {/* Stepped Foundation / Client Input Plinths */}
      <g data-study-layer="true" data-dy="26" style={{ "--dy": "26px" } as CSSProperties}>
        {Array.from({ length: bays }, (_, i) => {
          const x = 110 + i * 80;
          const stepY = 462 - i * 18;
          return (
            <g key={i}>
              <path
                fill={i % 2 === 0 ? sand : shade}
                d={`M${x} ${stepY}H${x + 68}V494H${x}Z`}
              />
              <path stroke={brass} strokeWidth="1.4" d={`M${x} ${stepY}H${x + 68}`} />
            </g>
          );
        })}
      </g>

      {/* Rising Colonnade Columns (Stages 01-08) */}
      <g>
        {Array.from({ length: bays }, (_, i) => {
          const x = 110 + i * 80;
          const baseBottom = 462 - i * 18;
          const colTop = 310 - i * 18;
          return (
            <g key={i}>
              <path
                fill={paper}
                d={`M${x + 8} ${colTop}H${x + 60}V${baseBottom}H${x + 8}Z`}
              />
              <path
                fill={i === 3 || i === 7 ? deep : sand}
                fillOpacity={i === 3 || i === 7 ? "0.14" : "0.7"}
                d={`M${x + 14} ${colTop + 12}H${x + 54}V${baseBottom - 10}H${x + 14}Z`}
              />
              <circle
                cx={x + 34}
                cy={colTop - 20}
                r="5"
                fill={i === 0 || i === 3 || i === 7 ? brass : paper}
                stroke={brass}
              />
            </g>
          );
        })}
        {/* Gold ascending critical path curve */}
        <path
          stroke={brass}
          strokeWidth="1.8"
          d="M144 290L224 272L304 254L384 236L464 218L544 200L624 182L704 164"
        />
      </g>

      {/* Upper Deliverable & QA Gate Canopy */}
      <g
        data-study-layer="true"
        data-dy="-28"
        style={{ "--dy": "-28px" } as CSSProperties}
      >
        <path fill={paper} d="M98 258L754 110V138L98 286Z" />
        <path fill={sand} d="M98 286L754 138V148L98 296Z" />
        <path strokeWidth="2.4" d="M98 286L754 138" />
        {Array.from({ length: bays }, (_, i) => {
          const x = 144 + i * 80;
          const yTop = 270 - i * 18;
          return (
            <path
              key={i}
              stroke={brass}
              strokeWidth="1.1"
              d={`M${x} ${yTop}V${yTop - 32}`}
            />
          );
        })}
      </g>

      {/* Dimension scale rail */}
      <g stroke={brass} strokeWidth=".94">
        <path d="M96 558H764M110 546v24M430 546v24M750 546v24" />
        <path d={repeatSvg(64, (i) => `M${110 + i * 10} 558v${i % 5 === 0 ? 6 : 3}`)} />
      </g>
    </svg>
  );
}
