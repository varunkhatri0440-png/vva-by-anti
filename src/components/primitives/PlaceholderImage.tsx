type AspectRatio = "16:9" | "3:2" | "4:5" | "1:1";

interface PlaceholderImageProps {
  aspect?: AspectRatio;
  label?: string;
  slot?: string;
  className?: string;
}

const ASPECT_CLASS: Record<AspectRatio, string> = {
  "16:9": "aspect-video",
  "3:2": "aspect-[3/2]",
  "4:5": "aspect-[4/5]",
  "1:1": "aspect-square",
};

export function PlaceholderImage({
  aspect = "16:9",
  label = "Replace with VVA project image",
  slot,
  className = "",
}: PlaceholderImageProps) {
  return (
    <figure
      data-placeholder="vva-image"
      data-slot={slot}
      className={`bg-beige text-forest border-forest/20 relative flex w-full items-center justify-center overflow-hidden border ${ASPECT_CLASS[aspect]} ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="text-forest/15 pointer-events-none absolute inset-0 h-full w-full"
      >
        <line
          x1="0"
          y1="0"
          x2="100"
          y2="100"
          stroke="currentColor"
          strokeWidth="0.35"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="100"
          y1="0"
          x2="0"
          y2="100"
          stroke="currentColor"
          strokeWidth="0.35"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <figcaption className="border-forest/25 bg-beige/90 relative z-10 border px-4 py-2 text-center font-sans text-xs tracking-[0.16em] uppercase">
        {label}
        {slot ? (
          <span className="text-forest/80 mt-1 block text-[11px] tracking-[0.12em]">
            {slot}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
