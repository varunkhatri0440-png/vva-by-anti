import type { CSSProperties } from "react";

interface PlaceholderImageProps {
  aspect?: "16:9" | "3:2" | "4:5" | "1:1";
  label?: string;
  slot?: string;
  className?: string;
  tone?: "beige" | "forest";
}

// Abstract studies of proportion. Slot keys stay in the DOM for the content handover.
export function PlaceholderImage({
  aspect = "16:9",
  slot = "",
  className = "",
  tone = "beige",
}: PlaceholderImageProps) {
  const study = /construction|slot-03/.test(slot)
    ? "structure"
    : /architecture|slot-02/.test(slot)
      ? "elevation"
      : /sustainability|slot-04/.test(slot)
        ? "sun"
        : /interior|slot-01/.test(slot)
          ? "interior"
          : "portal";
  return (
    <div
      aria-hidden="true"
      data-placeholder="vva-image"
      data-slot={slot}
      data-study={study}
      data-tone={tone}
      style={{ aspectRatio: aspect.replace(":", "/") }}
      className={`study ${className}`}
    >
      <div className="study-field">
        <div className="study-depth">
          {Array.from({ length: 6 }, (_, i) => (
            <i key={i} style={{ "--i": i } as CSSProperties} />
          ))}
          <span className="study-sun" />
        </div>
        <div className="study-stairs">
          {Array.from({ length: 8 }, (_, i) => (
            <b key={i} style={{ "--i": i } as CSSProperties} />
          ))}
        </div>
      </div>
    </div>
  );
}
