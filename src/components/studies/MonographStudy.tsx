import type { CSSProperties } from "react";
import { repeatSvg, STUDY_INK } from "./projection";

const { forest, brass, paper, shade, sand } = STUDY_INK;

/** Golden-Ratio (phi = 1:1.618) Editorial Treatise & Drafting Grid for /insights. */
export function MonographStudy({ className = "" }: { className?: string }) {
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
      {/* Golden-ratio outer board & Fibonacci proportion dividers */}
      <g data-study-layer="true" data-dy="16" style={{ "--dy": "16px" } as CSSProperties}>
        <rect x="116" y="108" width="628" height="388" fill={paper} stroke={forest} />
        <path fill={sand} d="M116 108H504V496H116Z" />
        <path fill={shade} fillOpacity=".4" d="M504 108H744V348H504Z" />
        {/* Manuscript lines abstract */}
        <path
          stroke={forest}
          strokeWidth=".85"
          opacity=".6"
          d={repeatSvg(8, (i) => `M162 ${290 + i * 20}H454`)}
        />
        <path
          stroke={forest}
          strokeWidth=".85"
          opacity=".5"
          d={repeatSvg(4, (i) => `M540 ${382 + i * 20}H704`)}
        />
        {/* Typographic header rule */}
        <rect x="162" y="156" width="210" height="84" fill={paper} stroke={brass} />
      </g>

      {/* Regulating Golden-Ratio Compass Arcs & Diagonals (Toggle overlay) */}
      <g
        data-study-layer="true"
        data-dy="-22"
        style={{ "--dy": "-22px" } as CSSProperties}
      >
        <path stroke={brass} strokeWidth="1.3" d="M116 496A388 388 0 0 1 504 108" />
        <path stroke={brass} strokeWidth="1.15" d="M504 108A240 240 0 0 1 744 348" />
        <path stroke={brass} strokeWidth="1" d="M744 348A148 148 0 0 1 596 496" />
        <path stroke={brass} strokeWidth=".85" d="M596 496A92 92 0 0 1 504 404" />
        {/* Construction diagonals */}
        <path
          stroke={brass}
          strokeWidth=".8"
          strokeDasharray="6 4"
          d="M116 496L744 108M504 108L744 496M504 348H744M596 348V496"
        />
        <circle cx="504" cy="348" r="5" fill={brass} stroke="none" />
      </g>

      {/* Horizontal scale ruler */}
      <g stroke={brass} strokeWidth=".94">
        <path d="M116 554H744M116 542v24M504 542v24M744 542v24" />
        <path d={repeatSvg(62, (i) => `M${120 + i * 10} 554v${i % 5 === 0 ? 6 : 3}`)} />
      </g>
    </svg>
  );
}
