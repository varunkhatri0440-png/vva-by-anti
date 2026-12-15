import { HairlineRule } from "@/motion/components/HairlineRule";

interface EyebrowProps {
  children: React.ReactNode;
  surface?: "white" | "beige" | "forest";
  withRule?: boolean;
  className?: string;
}

export function Eyebrow({
  children,
  surface = "white",
  withRule = false,
  className = "",
}: EyebrowProps) {
  // Uses a high-contrast gold-tinted white on forest so 12 px eyebrows pass WCAG 2.2 AA (>= 4.5:1).
  const colorStyle =
    surface === "forest"
      ? { color: "color-mix(in srgb, var(--color-gold) 70%, var(--color-white))" }
      : undefined;

  return (
    <div className={className}>
      <p
        style={colorStyle}
        className={`font-sans text-[length:var(--text-label)] font-medium tracking-[0.18em] uppercase ${
          surface === "forest" ? "" : "text-forest"
        }`}
      >
        {children}
      </p>
      {withRule ? (
        <HairlineRule
          tone={surface === "forest" ? "gold" : "forest"}
          className="mt-3 max-w-28"
        />
      ) : null}
    </div>
  );
}
