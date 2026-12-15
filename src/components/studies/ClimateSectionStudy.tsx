import type { CSSProperties } from "react";
import { repeatSvg, STUDY_INK } from "./projection";

const { forest, brass, paper, shade, sand, deep } = STUDY_INK;

/** Passive solar & cross-ventilation courtyard section for /sustainability. */
export function ClimateSectionStudy({ className = "" }: { className?: string }) {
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
      {/* Heliodon solar paths & zenith arc */}
      <g
        data-study-layer="true"
        data-dy="-28"
        style={{ "--dy": "-28px" } as CSSProperties}
      >
        <circle cx="655" cy="148" r="46" fill={brass} fillOpacity=".2" stroke={brass} />
        <circle
          cx="655"
          cy="148"
          r="70"
          stroke={brass}
          strokeWidth=".75"
          strokeDasharray="5 5"
        />
        {/* High summer solar rays stopped by deep verandah overhang */}
        <path
          stroke={brass}
          strokeWidth="1.2"
          strokeDasharray="6 4"
          d="M622 184L448 256M646 196L535 256M602 162L364 256"
        />
        {/* Winter low sun entering deep courtyard floor */}
        <path stroke={brass} strokeWidth="1" opacity=".75" d="M726 306L266 436" />
      </g>

      {/* Grade datum & horizon ticks */}
      <g stroke={brass} strokeWidth=".85" opacity=".75">
        <path strokeDasharray="8 4 2 4" d="M54 436H806" />
        <path d={repeatSvg(64, (i) => `M${90 + i * 10} 556v${i % 5 === 0 ? 6 : 3}`)} />
        <path d="M74 556H786M90 544v24M430 544v24M770 544v24" />
      </g>

      {/* Sub-grade rainwater recharge bed & thermal earth slab */}
      <g data-study-layer="true" data-dy="28" style={{ "--dy": "28px" } as CSSProperties}>
        <path fill={sand} d="M98 436H762V490H98Z" />
        <path fill={shade} d="M352 436H528V484H352Z" />
        {/* Harvested rainwater cistern lines */}
        <path
          stroke={brass}
          strokeWidth="1.2"
          d={repeatSvg(4, (i) => `M366 ${450 + i * 9}H514`)}
        />
        <path fill={paper} d="M138 408H342V436H138Z" />
        <path fill={paper} d="M538 408H722V436H538Z" />
      </g>

      {/* Primary breathable stone pavilion & staggered butterfly clerestory roof */}
      <g>
        {/* Thermal-mass rear & court walls */}
        <path fill={paper} d="M156 244H202V436H156Z" />
        <path fill={sand} d="M202 244H342V436H202Z" />
        <path fill={paper} d="M538 258H704V436H538Z" />
        <path fill={shade} d="M680 258H704V436H680Z" />
        {/* Timber louvre screens */}
        <path
          strokeWidth=".85"
          d={repeatSvg(9, (i) => `M230 ${262 + i * 18}H322M556 ${272 + i * 16}H650`)}
        />
        {/* Deep overhanging slab & raised clerestory roof */}
        <path fill={shade} d="M108 214L405 170V196L108 240Z" />
        <path fill={paper} d="M442 224L756 246V268L442 246Z" />
        <path strokeWidth="2.4" d="M108 240L405 196M442 246L756 268" />
        {/* Clerestory louvres between roofs */}
        <path
          stroke={brass}
          strokeWidth="1.4"
          d={repeatSvg(5, (i) => `M412 ${178 + i * 9}l24 6`)}
        />
        {/* Planted court tree abstraction */}
        <path stroke={deep} d="M440 436V346M440 388l-28-24M440 374l30-26" />
        <circle cx="440" cy="334" r="36" fill={sand} fillOpacity=".55" stroke={forest} />
      </g>

      {/* Natural cross-ventilation & warm stack airflow curves */}
      <g
        data-study-layer="true"
        data-dx="18"
        data-dy="-16"
        style={{ "--dx": "18px", "--dy": "-16px" } as CSSProperties}
      >
        <path
          stroke={brass}
          strokeWidth="1.75"
          d="M92 344C178 344 275 342 355 318C410 302 426 244 432 146"
        />
        <path
          stroke={forest}
          strokeWidth="1.35"
          strokeDasharray="6 4"
          d="M92 372C195 372 315 368 415 332C510 298 615 322 764 316"
        />
        {/* Airflow arrowheads */}
        <path stroke={brass} strokeWidth="1.6" d="M424 162l8-16 8 16" />
        <path stroke={forest} strokeWidth="1.4" d="M750 308l14 8-14 8" />
      </g>
    </svg>
  );
}
