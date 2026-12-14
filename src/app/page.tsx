import Link from "next/link";
import { FoundationScrollProbe } from "@/components/primitives/FoundationScrollProbe";
import { PageShell } from "@/components/primitives/PageShell";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";

export default function HomePage() {
  return (
    <PageShell page="foundation-home">
      <section
        data-surface="white"
        className="vva-screen-h vva-section flex items-center"
      >
        <div className="vva-container">
          <div className="vva-grid items-end">
            <div className="col-span-4 md:col-span-5 lg:col-span-6">
              <p className="text-forest mb-6 font-sans text-xs tracking-[0.18em] uppercase">
                VVA Interiors &amp; Architects
              </p>
              <h1 className="text-h1 font-serif leading-[1.02] font-normal">
                Spaces That Inspire. Designs <em className="italic">That Last.</em>
              </h1>
              <p className="text-body mt-8 max-w-[60ch]">
                Creating Timeless Spaces Through Design, Architecture &amp; Construction.
              </p>
              <nav
                aria-label="Primary routes preview"
                className="mt-8 flex flex-wrap gap-4"
              >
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
                <Link
                  href="/contact"
                  className="bg-forest px-5 py-3 text-xs tracking-[0.16em] text-white uppercase"
                >
                  Book a Private Consultation
                </Link>
              </nav>
            </div>
            <div className="col-span-4 md:col-span-3 lg:col-span-6">
              <PlaceholderImage aspect="16:9" slot="home-hero-visual" />
            </div>
          </div>
        </div>
      </section>

      <section data-surface="beige" className="bg-beige text-forest vva-section">
        <div className="vva-container">
          <div className="vva-grid items-start">
            <div className="col-span-4 md:col-span-4 lg:col-span-5">
              <p className="text-forest mb-4 font-sans text-xs tracking-[0.18em] uppercase">
                Divisions
              </p>
              <h2 className="text-h2 font-serif leading-[1.05] font-normal">
                Design Beyond Spaces. Build{" "}
                <em className="italic">Beyond Expectations.</em>
              </h2>
            </div>
            <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-7">
              <ul className="border-forest/20 divide-forest/20 divide-y border-y">
                <li className="text-h3 py-5 font-serif">01 &mdash; Interior Design</li>
                <li className="text-h3 py-5 font-serif">02 &mdash; Architecture</li>
                <li className="text-h3 py-5 font-serif">03 &mdash; Construction</li>
              </ul>
              <div className="mt-8">
                <FoundationScrollProbe />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-surface="forest" className="bg-forest vva-section text-white">
        <div className="vva-container">
          <div className="border-gold/60 border-t pt-12">
            <p className="text-beige mb-4 font-sans text-xs tracking-[0.18em] uppercase">
              Foundation Phase
            </p>
            <h2 className="text-h2 font-serif leading-[1.05] font-normal">
              Let&apos;s Create Something <em className="italic">Exceptional.</em>
            </h2>
            <p className="mt-6 max-w-[55ch] text-white/85">
              Phase 1 foundation rails active: Next.js App Router, strict TypeScript,
              Tailwind v4 tokens, GSAP, and Lenis ticker sync.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
