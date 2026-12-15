import { LineIcon } from "@/components/primitives/LineIcon";
import { UnderlineLink } from "@/motion/components/UnderlineLink";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

interface TextLinkProps {
  href: string;
  label: string;
  surface?: "light" | "forest";
  className?: string;
}

export function TextLink({
  href,
  label,
  surface = "light",
  className = "",
}: TextLinkProps) {
  return (
    <TransitionLink
      href={href}
      data-cursor="link"
      className={`inline-flex items-center font-sans text-xs font-medium tracking-[0.16em] uppercase ${
        surface === "forest" ? "text-white" : "text-forest"
      } ${className}`}
    >
      <UnderlineLink lineClassName={surface === "forest" ? "bg-gold" : "bg-forest"}>
        <span>{label}</span>
        <LineIcon name="arrow-right" className="h-4 w-4 shrink-0" />
      </UnderlineLink>
    </TransitionLink>
  );
}
