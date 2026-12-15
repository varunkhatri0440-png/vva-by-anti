import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { NextChapter } from "@/components/global/NextChapter";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PageShell } from "@/components/primitives/PageShell";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { getPublishedInsights } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights",
  description:
    "Perspectives on spatial proportion, residential architecture, construction craft, and interior materiality from VVA Interiors & Architects.",
  path: "/insights",
});

const EDITORIAL_PLACEHOLDERS = [
  {
    slug: "sample-article",
    category: "Editorial Slot · Architecture",
    title: "Insight Slot 01 — Proportion, Daylight & Passive Thermal Mass",
    excerpt:
      "DRAFT: needs VVA approval. Editorial essay frame prepared for VVA architectural perspectives.",
    slot: "insights-card-01",
  },
  {
    slug: "sample-article",
    category: "Editorial Slot · Interiors",
    title: "Insight Slot 02 — Specifying Natural Stone & Timber Joinery",
    excerpt:
      "DRAFT: needs VVA approval. Editorial essay frame prepared for material and millwork notes.",
    slot: "insights-card-02",
  },
  {
    slug: "sample-article",
    category: "Editorial Slot · Construction",
    title: "Insight Slot 03 — Aligning Site Structure Ahead of Fit-Out",
    excerpt:
      "DRAFT: needs VVA approval. Editorial essay frame prepared for construction sequencing insights.",
    slot: "insights-card-03",
  },
] as const;

export default async function InsightsPage() {
  const articles = await getPublishedInsights();

  return (
    <PageShell page="insights" className="pt-20">
      <Section surface="white" id="insights-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/insights" },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow withRule>Journal &amp; Perspectives</Eyebrow>
            <SplitHeading
              as="h1"
              id="hero-heading"
              tabIndex={-1}
              trigger="ready"
              className="text-h1 mt-5 font-serif leading-[1.04] font-light outline-none"
            >
              Measured Thinking on{" "}
              <em className="font-light italic">Space &amp; Craft.</em>
            </SplitHeading>
          </div>
          <p className="text-forest/85 text-body leading-relaxed lg:col-span-5">
            Notes from our studio desks covering residential architecture, interior
            detailing, and disciplined site construction.
          </p>
        </div>
      </Section>

      <Section surface="beige" id="insights-list">
        {articles.length === 0 ? (
          <DraftNotice area="Journal & Insights" className="mb-10">
            Structural article layout slots displayed until verified VVA essays are
            published in Sanity CMS.
          </DraftNotice>
        ) : null}

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {articles.length > 0
            ? articles.map((article) => (
                <article key={article.id} className="flex flex-col">
                  <TransitionLink
                    href={`/insights/${article.slug}`}
                    data-cursor="view"
                    className="group focus-visible:outline-forest block space-y-4 focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-white">
                      {article.coverImage?.url ? (
                        <Image
                          src={article.coverImage.url}
                          alt={article.coverImage.alt}
                          fill
                          sizes="(min-width: 768px) 30vw, 94vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <PlaceholderImage aspect="3:2" slot={`insight-${article.slug}`} />
                      )}
                    </div>
                    <p className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                      {article.category}
                    </p>
                    <h2 className="font-serif text-2xl font-light">{article.title}</h2>
                    <p className="text-forest/85 text-sm leading-relaxed">
                      {article.excerpt}
                    </p>
                  </TransitionLink>
                </article>
              ))
            : EDITORIAL_PLACEHOLDERS.map((item) => (
                <article key={item.slot} className="flex flex-col">
                  <TransitionLink
                    href={`/insights/${item.slug}`}
                    data-cursor="view"
                    className="group focus-visible:outline-forest block space-y-4 focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <PlaceholderImage aspect="3:2" slot={item.slot} />
                    <p className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                      {item.category}
                    </p>
                    <h2 className="font-serif text-2xl font-light">{item.title}</h2>
                    <p className="text-forest/85 text-sm leading-relaxed">
                      {item.excerpt}
                    </p>
                  </TransitionLink>
                </article>
              ))}
        </div>

        <div className="mt-12">
          <PrimaryButton
            label="Book a Private Consultation"
            href="/contact"
            analyticsEvent="book_consultation_click"
            ctaLocation="insights_directory"
            pageName="insights"
          />
        </div>
      </Section>

      <NextChapter currentPath="/insights" />
    </PageShell>
  );
}
