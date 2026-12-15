export type SurfaceTheme = "white" | "beige" | "forest";

interface SectionProps {
  surface: SurfaceTheme;
  children: React.ReactNode;
  id?: string;
  className?: string;
  padded?: boolean;
}

const surfaces = {
  white: "bg-white text-forest",
  beige: "bg-beige text-forest",
  forest: "bg-forest text-white",
};

export function Section({
  surface,
  children,
  id,
  className = "",
  padded = true,
}: SectionProps) {
  return (
    <section
      id={id}
      data-surface={surface}
      className={`${surfaces[surface]} ${padded ? "vva-section" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
