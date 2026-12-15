"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { TextLink } from "@/components/primitives/TextLink";
import { HOME_COPY } from "@/lib/data/home";
import { ImageReveal } from "@/motion/components/ImageReveal";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { useParallax } from "@/motion/hooks/useParallax";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

export function HomeHero() {
  const { hero } = HOME_COPY;
  const heroSectionRef = useRef<HTMLElement>(null);
  const mediaParallaxRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLSpanElement>(null);

  useParallax(heroSectionRef, mediaParallaxRef, { percent: 6 });

  useGSAP(() => {
    registerGsap();
    const line = scrollLineRef.current;
    if (!line) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        reduced: MOTION_CONFIG.reducedMotionQuery,
      },
      (ctx) => {
        const { reduced } = ctx.conditions as { reduced: boolean };
        if (reduced) return;

        gsap.set(line, { scaleY: 0, transformOrigin: "top center" });
        gsap.to(line, {
          scaleY: 1,
          duration: DUR.hairline,
          ease: EASE.inOut,
          repeat: -1,
          yoyo: true,
          repeatDelay: 0.4,
        });
      },
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={heroSectionRef}
      data-surface="white"
      aria-labelledby="hero-heading"
      className="text-forest relative overflow-hidden bg-white pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="px-gutter mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="relative z-10 flex flex-col justify-between lg:col-span-6 lg:pb-8">
          <div>
            <Reveal trigger="ready">
              <Eyebrow withRule>{hero.eyebrow}</Eyebrow>
            </Reveal>

            <SplitHeading
              as="h1"
              id="hero-heading"
              tabIndex={-1}
              trigger="ready"
              delay={0.1}
              className="text-h1 mt-6 font-serif leading-[1.03] font-light tracking-[-0.025em] outline-none"
            >
              {hero.headingLead}
              <em className="font-light italic">{hero.headingItalic}</em>
            </SplitHeading>

            <p className="text-forest/85 text-body mt-6 max-w-xl leading-relaxed">
              {hero.subcopy}
            </p>

            <Reveal
              trigger="ready"
              delay={0.2}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <PrimaryButton
                label={hero.primaryCta}
                href="/contact"
                analyticsEvent="book_consultation_click"
                ctaLocation="hero"
                pageName="home"
              />
              <TextLink href="/projects" label={hero.secondaryCta} />
            </Reveal>
          </div>

          <div aria-hidden="true" className="mt-14 hidden items-center gap-4 lg:flex">
            <span className="bg-forest/15 relative block h-14 w-px overflow-hidden">
              <span
                ref={scrollLineRef}
                className="bg-gold absolute inset-0 block h-full w-full"
              />
            </span>
            <span className="text-forest/80 text-[length:var(--text-label)] tracking-[0.2em] uppercase">
              Scroll to explore
            </span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div ref={mediaParallaxRef}>
            <ImageReveal trigger="ready" heroScale className="w-full">
              <PlaceholderImage
                aspect="4:5"
                slot="home-hero-flagship"
                className="max-h-[78svh] w-full"
              />
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
