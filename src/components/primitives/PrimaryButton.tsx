"use client";

import { trackEvent, type VvaAnalyticsEvent } from "@/lib/analytics";
import { MagneticButton } from "@/motion/components/MagneticButton";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

interface PrimaryButtonProps {
  label: string;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  inverted?: boolean;
  magnetic?: boolean;
  className?: string;
  analyticsEvent?: VvaAnalyticsEvent;
  ctaLocation?: string;
  pageName?: string;
}

export function PrimaryButton({
  label,
  href,
  type = "button",
  onClick,
  disabled = false,
  inverted = false,
  magnetic = true,
  className = "",
  analyticsEvent,
  ctaLocation = "primary-cta",
  pageName = "site",
}: PrimaryButtonProps) {
  const paletteClass = inverted
    ? "bg-white text-forest border border-transparent hover:border-gold"
    : "bg-forest text-white border border-transparent hover:border-gold";

  const baseClass = `inline-flex h-14 min-w-44 items-center justify-center rounded-none px-7 font-sans text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${paletteClass} ${className}`;

  const handleClick = () => {
    if (analyticsEvent) {
      trackEvent(analyticsEvent, { page: pageName, ctaLocation });
    }
    onClick?.();
  };

  if (href) {
    return (
      <TransitionLink
        href={href}
        onClick={handleClick}
        data-cursor="link"
        className={baseClass}
      >
        <MagneticButton label={label} enabled={magnetic} />
      </TransitionLink>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      data-cursor="link"
      className={baseClass}
    >
      <MagneticButton label={label} enabled={magnetic} />
    </button>
  );
}
