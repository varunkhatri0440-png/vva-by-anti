"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { TextLink } from "@/components/primitives/TextLink";
import { ImageReveal } from "@/motion/components/ImageReveal";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { useParallax } from "@/motion/hooks/useParallax";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";

export interface HomeHeroCopy {
  eyebrow: string;
  headingLead: string;
  headingItalic: string;
  subcopy: string;
  primaryCta: string;
  secondaryCta: string;
}

export function HomeHero({ hero }: { hero: HomeHeroCopy }) {
  const heroSectionRef = useRef<HTMLElement>(null);
  const mediaParallaxRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLSpanElement>(null);

  useParallax(heroSectionRef, mediaParallaxRef, { percent: 6 });

  useGSAP(() => {
    registerGsap();
    const line = scrollLineRef.current;
    const mediaFrame = mediaParallaxRef.current;
    const section = heroSectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        reduced: MOTION_CONFIG.reducedMotionQuery,
        desktopFine: `${MOTION_CONFIG.desktopQuery} and ${MOTION_CONFIG.finePointerQuery}`,
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { reduced, desktopFine } = ctx.conditions as {
          reduced: boolean;
          desktopFine: boolean;
          motion: boolean;
        };
        if (reduced) return undefined;

        if (line) {
          gsap.set(line, { scaleY: 0, transformOrigin: "top center" });
          gsap.to(line, {
            scaleY: 1,
            duration: DUR.hairline,
            ease: EASE.inOut,
            repeat: -1,
            yoyo: true,
            repeatDelay: 0.4,
          });
        }

        if (desktopFine && mediaFrame) {
          const xTo = gsap.quickTo(mediaFrame, "x", {
            duration: 0.7,
            ease: EASE.soft,
          });
          const yTo = gsap.quickTo(mediaFrame, "y", {
            duration: 0.7,
            ease: EASE.soft,
          });

          const onPointerMove = (e: PointerEvent) => {
            const rect = section.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
            const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
            xTo(nx * -18);
            yTo(ny * -14);
          };

          const onPointerLeave = () => {
            xTo(0);
            yTo(0);
          };

          section.addEventListener("pointermove", onPointerMove);
          section.addEventListener("pointerleave", onPointerLeave);
          return () => {
            section.removeEventListener("pointermove", onPointerMove);
            section.removeEventListener("pointerleave", onPointerLeave);
          };
        }

        return undefined;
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
      className="text-forest relative flex overflow-hidden bg-white pt-28 pb-16 md:pt-32 md:pb-24 lg:min-h-[100svh] lg:items-center"
    >
      <div className="px-gutter mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="relative z-10 flex flex-col justify-between lg:col-span-6">
          <div>
            <Reveal trigger="ready">
              <Eyebrow withRule>{hero.eyebrow}</Eyebrow>
            </Reveal>

            <SplitHeading
              as="h1"
              id="hero-heading"
              tabIndex={-1}
              trigger="ready"
              delay={0.08}
              className="text-h1 mt-6 font-serif leading-[1.01] font-light tracking-[-0.025em] outline-none"
            >
              {hero.headingLead}
              <em className="font-light italic">{hero.headingItalic}</em>
            </SplitHeading>

            <p className="text-forest/85 text-body mt-7 max-w-xl leading-relaxed">
              {hero.subcopy}
            </p>

            <Reveal
              trigger="ready"
              delay={0.2}
              className="mt-10 flex flex-wrap items-center gap-6"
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
          <div ref={mediaParallaxRef} className="will-change-transform">
            <ImageReveal trigger="ready" heroScale className="w-full">
              <PlaceholderImage
                aspect="4:5"
                slot="home-hero-flagship"
                className="max-h-[78svh] w-full shadow-[0_24px_60px_-24px_rgba(23,63,48,0.18)]"
              />
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
