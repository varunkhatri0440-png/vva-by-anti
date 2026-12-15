"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ArrivalRail } from "@/components/primitives/ArrivalRail";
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
    <PageShell page="not-found">
      <section className="arrival" data-surface="white" aria-labelledby="hero-heading">
        <div className="vva-container arrival-layout">
          <div className="arrival-main">
            <div className="arrival-copy">
              <p className="kicker">
                Architectural Elevation <i className="dot" /> 404
              </p>
              <SplitHeading as="h1" id="hero-heading" tabIndex={-1} trigger="ready">
                This Space Does Not <em className="italic">Exist.</em>
              </SplitHeading>
              <p className="intro-text">
                The drawing or route you requested could not be located. Return to the
                studio home or speak directly with our team.
              </p>
              <div className="actions">
                <PrimaryButton href="/" label="Return Home" pageName="not-found" />
                <TextLink href="/contact" label={BRAND_FACTS.primaryCta} />
              </div>
            </div>

            <div className="study-model">
              <svg
                ref={svgRef}
                aria-hidden="true"
                viewBox="0 0 360 220"
                fill="none"
                className="text-forest border-forest/15 bg-beige/40 w-full border p-8 md:p-12"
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

          <ArrivalRail
            scrollHref="/contact"
            scrollLabel="Book Consultation"
            ariaLabel="Studio divisions"
            items={[
              { number: "01", label: "Interior Design", href: "/interior-design" },
              { number: "02", label: "Architecture", href: "/architecture" },
              { number: "03", label: "Construction", href: "/construction" },
            ]}
          />
        </div>
      </section>
    </PageShell>
  );
}
