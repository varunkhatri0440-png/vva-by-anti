"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

export interface HoverPreviewItem {
  id: string;
  label: string;
  href: string;
  slot?: string;
  subtitle?: string;
}

interface HoverPreviewListProps {
  items: readonly HoverPreviewItem[];
  renderItem?: (item: HoverPreviewItem, index: number) => React.ReactNode;
  className?: string;
}

export function HoverPreviewList({
  items,
  renderItem,
  className = "",
}: HoverPreviewListProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [activeItem, setActiveItem] = useState<HoverPreviewItem | null>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      registerGsap();
      const container = containerRef.current;
      const preview = previewRef.current;
      if (!container || !preview || !contextSafe) return;
      if (document.documentElement.classList.contains("motion-lite")) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: MOTION_CONFIG.desktopQuery,
          fine: MOTION_CONFIG.finePointerQuery,
          reduced: MOTION_CONFIG.reducedMotionQuery,
        },
        (ctx) => {
          const { desktop, fine, reduced } = ctx.conditions as {
            desktop: boolean;
            fine: boolean;
            reduced: boolean;
          };
          if (reduced || !desktop || !fine) return;

          gsap.set(preview, {
            clipPath: "inset(100% 0% 0% 0%)",
            opacity: 0,
            xPercent: 12,
            yPercent: -50,
          });

          const xTo = gsap.quickTo(preview, "x", {
            duration: DUR.cursorFollow,
            ease: EASE.soft,
          });
          const yTo = gsap.quickTo(preview, "y", {
            duration: DUR.cursorFollow,
            ease: EASE.soft,
          });

          const onPointerMove = (event: PointerEvent) => {
            xTo(event.clientX);
            yTo(event.clientY);
          };

          const showPreview = contextSafe((item: HoverPreviewItem) => {
            setActiveItem(item);
            gsap.to(preview, {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: DUR.ui,
              ease: EASE.out,
              overwrite: "auto",
            });
          });

          const hidePreview = contextSafe(() => {
            gsap.to(preview, {
              clipPath: "inset(0% 0% 100% 0%)",
              opacity: 0,
              duration: DUR.stepOut,
              ease: EASE.inOut,
              overwrite: "auto",
            });
          });

          const rowEls = gsap.utils.toArray<HTMLElement>(
            "[data-preview-item]",
            container,
          );
          const cleanups: Array<() => void> = [];

          rowEls.forEach((row) => {
            const id = row.dataset.previewId;
            const matched = items.find((item) => item.id === id);
            if (!matched) return;

            const onEnter = () => showPreview(matched);
            row.addEventListener("pointerenter", onEnter);
            cleanups.push(() => row.removeEventListener("pointerenter", onEnter));
          });

          container.addEventListener("pointermove", onPointerMove, { passive: true });
          container.addEventListener("pointerleave", hidePreview);

          return () => {
            container.removeEventListener("pointermove", onPointerMove);
            container.removeEventListener("pointerleave", hidePreview);
            for (const fn of cleanups) fn();
          };
        },
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [items] },
  );

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <ul className="divide-forest/20 border-forest/20 divide-y border-y">
        {items.map((item, idx) => (
          <li
            key={item.id}
            data-preview-item=""
            data-preview-id={item.id}
            className="group"
          >
            {renderItem ? (
              renderItem(item, idx)
            ) : (
              <a
                href={item.href}
                className="flex items-baseline justify-between gap-6 py-6 transition-opacity"
              >
                <span className="text-h3 font-serif">
                  <span className="text-forest/60 mr-4 font-sans text-xs tracking-[0.18em]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </span>
                {item.subtitle ? (
                  <span className="text-forest/75 hidden text-sm md:inline">
                    {item.subtitle}
                  </span>
                ) : null}
              </a>
            )}
          </li>
        ))}
      </ul>

      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden w-64 will-change-[transform,clip-path,opacity] lg:block"
      >
        <div className="border-gold/70 bg-beige border p-2">
          <PlaceholderImage
            aspect="4:5"
            label="Replace with VVA project image"
            slot={activeItem?.slot ?? activeItem?.label}
          />
        </div>
      </div>
    </div>
  );
}
