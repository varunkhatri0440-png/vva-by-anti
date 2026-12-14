"use client";

import { useRef } from "react";
import { useReveal } from "@/motion/hooks/useReveal";
import { type DistanceToken, TRIGGER_START } from "@/motion/tokens";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  trigger?: "scroll" | "ready";
  delay?: number;
  distance?: DistanceToken;
  start?: string;
  as?: "div" | "article" | "li" | "p" | "section";
}

export function Reveal({
  children,
  className = "",
  trigger = "scroll",
  delay = 0,
  distance = "md",
  start = TRIGGER_START.text,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  useReveal(ref, { trigger, delay, distance, start });

  return (
    <Tag ref={ref as React.RefObject<never>} data-reveal="" className={className}>
      {children}
    </Tag>
  );
}
