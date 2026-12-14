import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/primitives/PageShell";
import { SplitHeading } from "@/motion/components/SplitHeading";

export const metadata: Metadata = {
  title: "Book a Private Consultation",
  description:
    "Start a conversation with VVA Interiors & Architects for bespoke interior design, architecture, or construction.",
};

export default function ContactPage() {
  return (
    <PageShell page="contact">
      <section data-surface="white" className="vva-section">
        <div className="vva-container space-y-8">
          <p className="text-forest font-sans text-xs tracking-[0.18em] uppercase">
            Consultation
          </p>
          <SplitHeading as="h1" trigger="ready" className="text-h1 font-serif">
            Book a Private <em className="italic">Consultation</em>
          </SplitHeading>
          <p className="text-body max-w-[60ch]">
            Your next space deserves thoughtful planning and exceptional execution.
            Let&apos;s start a conversation.
          </p>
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
              href="/projects"
              className="border-forest/30 border px-5 py-3 text-xs tracking-[0.16em] uppercase"
            >
              Our Projects
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
