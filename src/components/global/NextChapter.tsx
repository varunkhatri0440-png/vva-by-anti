"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { LineIcon } from "@/components/primitives/LineIcon";
import { NEXT_CHAPTER_MAP } from "@/lib/siteConfig";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { registerGsap } from "@/motion/registerGsap";
import { EASE, MOTION_CONFIG } from "@/motion/tokens";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

interface NextChapterProps {
  currentPath?: string;
  eyebrow?: string;
  title?: string;
  href?: string;
}

export function NextChapter({ currentPath, eyebrow, title, href }: NextChapterProps) {
  const blockRef = useRef<HTMLDivElement>(null);

  const mapped = currentPath ? NEXT_CHAPTER_MAP[currentPath] : undefined;
  const resolvedHref = href ?? mapped?.href ?? "/contact";
  const resolvedEyebrow = eyebrow ?? mapped?.eyebrow ?? "Next Chapter";
  const resolvedTitle = title ?? mapped?.title ?? "Let's Create Something Exceptional.";

  useGSAP(
    () => {
      registerGsap();
      const el = blockRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          reduced: MOTION_CONFIG.reducedMotionQuery,
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { reduced } = ctx.conditions as { reduced: boolean };
          if (reduced) {
            gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)" });
            return;
          }

          gsap.fromTo(
            el,
            { clipPath: "inset(8% 8% 8% 8%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: EASE.scrub,
              scrollTrigger: {
                trigger: el,
                start: "top 95%",
                end: "top 40%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        },
      );

      return () => mm.revert();
    },
    { scope: blockRef },
  );

  return (
    <section data-surface="forest" className="bg-white py-12 md:py-20">
      <div className="vva-container">
        <div ref={blockRef} className="bg-forest text-white will-change-[clip-path]">
          <TransitionLink
            href={resolvedHref}
            data-cursor="explore"
            className="group block px-6 py-16 md:px-14 md:py-24"
          >
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div className="space-y-4">
                <Eyebrow surface="forest">{resolvedEyebrow}</Eyebrow>
                <SplitHeading as="h2" className="text-h2 font-serif text-white">
                  {resolvedTitle}
                </SplitHeading>
              </div>
              <span className="border-gold/70 group-hover:bg-gold group-hover:text-forest inline-flex h-14 w-14 shrink-0 items-center justify-center border transition-colors">
                <LineIcon name="arrow-right" className="h-5 w-5" />
              </span>
            </div>
            <div className="bg-gold/55 mt-10 h-px w-full" />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
