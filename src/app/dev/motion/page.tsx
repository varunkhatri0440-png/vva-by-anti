import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/primitives/PageShell";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { HairlineRule } from "@/motion/components/HairlineRule";
import { HoverPreviewList } from "@/motion/components/HoverPreviewList";
import { ImageReveal } from "@/motion/components/ImageReveal";
import { MagneticButton } from "@/motion/components/MagneticButton";
import { ProjectHoverGrid } from "@/motion/components/ProjectHoverGrid";
import { Reveal } from "@/motion/components/Reveal";
import { RevealBatch } from "@/motion/components/RevealBatch";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { UnderlineLink } from "@/motion/components/UnderlineLink";
import { WordScrubText } from "@/motion/components/WordScrubText";

export const metadata: Metadata = {
  title: "Motion Playground (Dev Only)",
  robots: {
    index: false,
    follow: false,
  },
};

const PREVIEW_ITEMS = [
  {
    id: "residential",
    label: "Interior Design",
    href: "#m17-preview",
    slot: "m17-interior-design",
    subtitle: "M17 Floating Preview",
  },
  {
    id: "architecture",
    label: "Architecture",
    href: "#m17-preview",
    slot: "m17-architecture",
    subtitle: "M17 Floating Preview",
  },
  {
    id: "construction",
    label: "Construction",
    href: "#m17-preview",
    slot: "m17-construction",
    subtitle: "M17 Floating Preview",
  },
] as const;

export default function MotionPlaygroundPage() {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.VVA_ENABLE_PLAYGROUND !== "1"
  ) {
    notFound();
  }

  return (
    <PageShell page="dev-motion">
      <section data-surface="white" className="vva-section">
        <div className="vva-container space-y-10">
          <div>
            <p className="text-forest mb-4 font-sans text-xs tracking-[0.18em] uppercase">
              M1 / M4 / M12 / M14 / M15
            </p>
            <SplitHeading as="h1" trigger="ready" className="text-h1 font-serif">
              Spaces That Inspire. Designs <em className="italic">That Last.</em>
            </SplitHeading>
            <HairlineRule className="mt-6" />
          </div>

          <Reveal trigger="ready" delay={0.3}>
            <p className="text-body max-w-[60ch]">
              Creating Timeless Spaces Through Design, Architecture &amp; Construction.
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center gap-8">
            <button
              type="button"
              data-magnetic-demo=""
              className="bg-forest hover:border-gold border border-transparent px-8 py-4 font-sans text-xs tracking-[0.16em] text-white uppercase"
            >
              <MagneticButton label="Book a Consultation" />
            </button>

            <a
              href="#m5-word-scrub"
              className="text-forest font-sans text-xs tracking-[0.16em] uppercase"
            >
              <UnderlineLink>Explore Our Projects &rarr;</UnderlineLink>
            </a>
          </div>
        </div>
      </section>

      <section
        id="m5-word-scrub"
        data-surface="beige"
        className="bg-beige text-forest vva-section"
      >
        <div className="vva-container space-y-12">
          <SplitHeading as="h2" className="text-h2 font-serif">
            Beyond Design. <em className="italic">Beyond Construction.</em>
          </SplitHeading>

          <WordScrubText
            className="text-h3 max-w-[38ch] font-serif leading-[1.3]"
            text="We believe every space has the potential to become something exceptional. At VVA, we combine design thinking, architectural expertise and execution capabilities."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ImageReveal parallax className="w-full">
                <PlaceholderImage aspect="16:9" slot="m2-m6-curtain-parallax" />
              </ImageReveal>
            </div>
            <RevealBatch className="grid gap-4 lg:col-span-5">
              <div data-reveal="" className="border-forest/20 border bg-white p-6">
                01 &mdash; M3 ScrollTrigger.batch Reveal
              </div>
              <div data-reveal="" className="border-forest/20 border bg-white p-6">
                02 &mdash; M3 ScrollTrigger.batch Reveal
              </div>
              <div data-reveal="" className="border-forest/20 border bg-white p-6">
                03 &mdash; M3 ScrollTrigger.batch Reveal
              </div>
            </RevealBatch>
          </div>
        </div>
      </section>

      <section data-surface="white" className="vva-section">
        <div className="vva-container space-y-16">
          <div>
            <p className="text-forest mb-4 font-sans text-xs tracking-[0.18em] uppercase">
              M16 Project Hover Sibling Dimming
            </p>
            <ProjectHoverGrid className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {["01", "02", "03"].map((item) => (
                <article key={item} data-project-card="" className="overflow-hidden">
                  <div data-hover-image="" className="will-change-transform">
                    <PlaceholderImage aspect="4:5" slot={`m16-card-${item}`} />
                  </div>
                </article>
              ))}
            </ProjectHoverGrid>
          </div>

          <div id="m17-preview">
            <p className="text-forest mb-4 font-sans text-xs tracking-[0.18em] uppercase">
              M17 Hover Preview List
            </p>
            <HoverPreviewList items={PREVIEW_ITEMS} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
