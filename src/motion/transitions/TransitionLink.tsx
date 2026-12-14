"use client";

import Link from "next/link";
import { type ComponentProps, useRef } from "react";
import { captureFlipCardElement } from "@/motion/transitions/sharedFrame";
import {
  setTransitionVariant,
  type TransitionVariant,
} from "@/motion/transitions/transitionStore";

interface TransitionLinkProps extends ComponentProps<typeof Link> {
  variant?: TransitionVariant;
  flipId?: string;
}

export function TransitionLink({
  variant,
  flipId,
  onClick,
  href,
  ...rest
}: TransitionLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);

  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    if (document.documentElement.hasAttribute("data-transitioning")) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (variant === "frame" && flipId) {
      setTransitionVariant("frame");
      captureFlipCardElement(flipId, linkRef.current);
    } else if (variant) {
      setTransitionVariant(variant);
    }

    onClick?.(event);
  };

  return <Link ref={linkRef} href={href} onClick={handleClick} {...rest} />;
}
