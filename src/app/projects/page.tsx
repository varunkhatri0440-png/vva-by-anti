import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/primitives/PageShell";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore VVA Interiors & Architects residential, commercial, architectural, and construction projects.",
};

export default function ProjectsPage() {
  return (
    <PageShell page="projects">
      <section data-surface="white" className="vva-section">
        <div className="vva-container space-y-10">
          <p className="text-forest font-sans text-xs tracking-[0.18em] uppercase">
            Portfolio
          </p>
          <SplitHeading as="h1" trigger="ready" className="text-h1 font-serif">
            Our <em className="italic">Projects</em>
          </SplitHeading>
          <p className="text-body max-w-[60ch]">
            Explore our residential, commercial, architectural and construction projects
            through thoughtfully presented project stories and galleries.
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <TransitionLink
              href="/projects/sample-slot"
              variant="frame"
              flipId="sample-slot"
              data-flip-card="sample-slot"
              className="group block space-y-4"
            >
              <PlaceholderImage aspect="4:5" slot="project-card-slot-01" />
              <p className="font-sans text-xs tracking-[0.16em] uppercase">
                DRAFT: needs VVA approval &mdash; View Case Slot
              </p>
            </TransitionLink>
          </div>

          <div className="flex flex-wrap gap-6 pt-4">
            <Link
              href="/"
              className="border-forest/30 border px-5 py-3 text-xs tracking-[0.16em] uppercase"
            >
              Home
            </Link>
            <Link
              href="/interior-design"
              className="border-forest/30 border px-5 py-3 text-xs tracking-[0.16em] uppercase"
            >
              Interior Design
            </Link>
            <Link
              href="/contact"
              className="bg-forest px-5 py-3 text-xs tracking-[0.16em] text-white uppercase"
            >
              Book a Private Consultation
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
