"use client";

import { useRef } from "react";
import { TextRoll } from "@/motion/components/TextRoll";
import { useMagnetic } from "@/motion/hooks/useMagnetic";

interface MagneticButtonProps {
  label: string;
  className?: string;
  enabled?: boolean;
}

export function MagneticButton({
  label,
  className = "",
  enabled = true,
}: MagneticButtonProps) {
  const magnetRef = useRef<HTMLSpanElement>(null);
  useMagnetic(magnetRef, enabled);

  return (
    <span
      ref={magnetRef}
      className={`inline-flex items-center justify-center will-change-transform ${className}`}
    >
      <TextRoll label={label} />
    </span>
  );
}
