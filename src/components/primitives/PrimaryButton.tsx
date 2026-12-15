"use client";

import { trackEvent, type VvaAnalyticsEvent } from "@/lib/analytics";
import { LineIcon } from "@/components/primitives/LineIcon";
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
  className = "",
  analyticsEvent,
  ctaLocation = "primary-cta",
  pageName = "site",
}: PrimaryButtonProps) {
  const baseClass = `primary-action ${inverted ? "is-light" : ""} ${className}`;
  const division = pageName.split("/")[0] ?? "";
  const target =
    href === "/contact" &&
    ["architecture", "construction", "interior-design"].includes(division)
      ? `/contact?division=${division}`
      : href;
  const handleClick = () => {
    if (analyticsEvent) {
      trackEvent(analyticsEvent, { page: pageName, ctaLocation });
    }
    onClick?.();
  };

  if (target) {
    return (
      <TransitionLink
        href={target}
        onClick={handleClick}
        data-cursor="link"
        className={baseClass}
      >
        {label} <LineIcon name="arrow-up-right" className="size-5 shrink-0" />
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
      {label} <LineIcon name="arrow-up-right" className="size-5 shrink-0" />
    </button>
  );
}
