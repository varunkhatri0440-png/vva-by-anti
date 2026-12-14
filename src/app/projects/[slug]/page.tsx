import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/primitives/PageShell";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { SplitHeading } from "@/motion/components/SplitHeading";

export const metadata: Metadata = {
  title: "Project Detail Slot",
  description: "Project presentation slot awaiting VVA project case study content.",
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <PageShell page="project-detail">
      <section data-surface="white" className="vva-section">
        <div className="vva-container space-y-10">
          <p className="text-forest font-sans text-xs tracking-[0.18em] uppercase">
            DRAFT: needs VVA approval &mdash; {slug}
          </p>
          <div data-flip-hero="">
            <PlaceholderImage aspect="16:9" slot={`project-detail-hero-${slug}`} />
          </div>
          <SplitHeading as="h1" trigger="ready" className="text-h1 font-serif">
            Project Case <em className="italic">Study</em>
          </SplitHeading>
          <p className="text-body max-w-[60ch]">
            DRAFT: needs VVA approval. Awaiting verified VVA project overview, brief, and
            rights-confirmed imagery.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link
              href="/projects"
              className="border-forest/30 border px-5 py-3 text-xs tracking-[0.16em] uppercase"
            >
              Back to Projects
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
