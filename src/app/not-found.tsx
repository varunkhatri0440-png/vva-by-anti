"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { TextLink } from "@/components/primitives/TextLink";
import { BRAND_FACTS } from "@/lib/siteConfig";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { ensureDrawSVG, registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

export default function NotFoundPage() {
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const svg = svgRef.current;
      if (!svg) return;

      const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;
      if (reduced) return;

      let cancelled = false;
      let tween: gsap.core.Tween | null = null;

      const draw = async () => {
        await ensureDrawSVG();
        if (cancelled || !svgRef.current) return;
        const paths = svgRef.current.querySelectorAll("path, rect, line");
        tween = gsap.fromTo(
          paths,
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: DUR.hero, stagger: 0.1, ease: EASE.inOut },
        );
      };

      void draw();

      return () => {
        cancelled = true;
        tween?.kill();
      };
    },
    { scope: svgRef },
  );

  return (
    <PageShell page="not-found" className="pt-20">
      <section
        data-surface="white"
        className="vva-screen-h vva-section flex items-center"
      >
        <div className="vva-container">
          <div className="vva-grid items-center">
            <div className="col-span-4 space-y-6 lg:col-span-6">
              <Eyebrow withRule>Architectural Elevation &mdash; 404</Eyebrow>
              <SplitHeading as="h1" trigger="ready" className="text-h1 font-serif">
                This Space Does Not <em className="italic">Exist.</em>
              </SplitHeading>
              <p className="text-body text-forest/80 max-w-[50ch]">
                The drawing or route you requested could not be located. Return to the
                studio home or speak directly with our team.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <PrimaryButton href="/" label="Return Home" pageName="not-found" />
                <TextLink href="/contact" label={BRAND_FACTS.primaryCta} />
              </div>
            </div>

            <div className="col-span-4 lg:col-span-5 lg:col-start-8">
              <svg
                ref={svgRef}
                aria-hidden="true"
                viewBox="0 0 360 220"
                fill="none"
                className="text-forest border-forest/15 bg-beige/40 w-full border p-8"
              >
                <rect
                  x="20"
                  y="20"
                  width="320"
                  height="180"
                  stroke="#B49A72"
                  strokeWidth="1"
                />
                <path
                  d="M65 150V70L105 125H55M105 70V150"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <rect
                  x="145"
                  y="70"
                  width="70"
                  height="80"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M255 150V70L295 125H245M295 70V150"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
