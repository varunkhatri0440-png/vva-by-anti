"use client";

import { useRef } from "react";
import { useSplitReveal } from "@/motion/hooks/useSplitReveal";
import { TRIGGER_START } from "@/motion/tokens";

type HeadingTag = "h1" | "h2" | "h3" | "p" | "span";

interface SplitHeadingProps {
  as?: HeadingTag;
  children: React.ReactNode;
  className?: string;
  trigger?: "scroll" | "ready";
  delay?: number;
  start?: string;
  id?: string;
  tabIndex?: number;
}

export function SplitHeading({
  as: Tag = "h2",
  children,
  className = "",
  trigger = "scroll",
  delay = 0,
  start = TRIGGER_START.text,
  id,
  tabIndex,
}: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  useSplitReveal(ref, { trigger, delay, start });

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      id={id}
      tabIndex={tabIndex}
      data-split=""
      className={className}
    >
      {children}
    </Tag>
  );
}
