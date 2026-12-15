import { DUR } from "@/motion/tokens";

interface MarqueeProps {
  items: readonly string[];
  className?: string;
}

export function Marquee({ items, className = "" }: MarqueeProps) {
  const line = items.join("  ·  ");

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden whitespace-nowrap select-none ${className}`}
    >
      <div
        style={{
          animation: `vva-marquee ${DUR.marqueeLoop}s linear infinite`,
        }}
        className="inline-flex w-max will-change-transform motion-reduce:animate-none"
      >
        <span className="pr-12">{line} &nbsp;&middot;&nbsp;</span>
        <span className="pr-12">{line} &nbsp;&middot;&nbsp;</span>
      </div>
    </div>
  );
}
