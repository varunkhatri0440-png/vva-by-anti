import { Eyebrow } from "@/components/primitives/Eyebrow";
import type { SurfaceTheme } from "@/components/primitives/Section";
import { SplitHeading } from "@/motion/components/SplitHeading";

interface SectionHeadingProps {
  eyebrow: string;
  children: React.ReactNode;
  numeral?: string;
  surface?: SurfaceTheme;
  as?: "h1" | "h2" | "h3";
  trigger?: "scroll" | "ready";
  withRule?: boolean;
  className?: string;
  headingClassName?: string;
}

export function SectionHeading({
  eyebrow,
  children,
  numeral,
  surface = "white",
  as = "h2",
  trigger = "scroll",
  withRule = false,
  className = "",
  headingClassName = "text-h2 font-serif",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {numeral ? (
        <span
          aria-hidden="true"
          className={`mb-3 block font-serif text-3xl font-light tracking-tight ${
            surface === "forest" ? "text-gold" : "text-forest/45"
          }`}
        >
          {numeral}
        </span>
      ) : null}
      <Eyebrow surface={surface} withRule={withRule} className="mb-4">
        {eyebrow}
      </Eyebrow>
      <SplitHeading as={as} trigger={trigger} className={headingClassName}>
        {children}
      </SplitHeading>
    </div>
  );
}
