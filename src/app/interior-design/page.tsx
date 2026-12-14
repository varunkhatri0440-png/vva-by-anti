import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/primitives/PageShell";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { SplitHeading } from "@/motion/components/SplitHeading";

export const metadata: Metadata = {
  title: "Interior Design",
  description:
    "Interior design services by VVA Interiors & Architects across residential and commercial spaces.",
};

export default function InteriorDesignPage() {
  return (
    <PageShell page="interior-design">
      <section data-surface="white" className="vva-section">
        <div className="vva-container space-y-8">
          <p className="text-forest font-sans text-xs tracking-[0.18em] uppercase">
            01 &mdash; Interior Design
          </p>
          <SplitHeading as="h1" trigger="ready" className="text-h1 font-serif">
            Interior <em className="italic">Design</em>
          </SplitHeading>
          <p className="text-body max-w-[60ch]">
            Thoughtfully crafted interiors that balance luxury, comfort and functionality.
          </p>
          <div className="flex flex-wrap gap-6 pt-4">
            <Link
              href="/"
              className="border-forest/30 border px-5 py-3 text-xs tracking-[0.16em] uppercase"
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="border-forest/30 border px-5 py-3 text-xs tracking-[0.16em] uppercase"
            >
              Our Projects
            </Link>
            <Link
              href="/contact"
              className="bg-forest px-5 py-3 text-xs tracking-[0.16em] text-white uppercase"
            >
              Book a Private Consultation
            </Link>
          </div>
          <div className="pt-8">
            <PlaceholderImage aspect="16:9" slot="interior-design-hub-hero" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
