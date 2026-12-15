import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { NextChapter } from "@/components/global/NextChapter";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { JsonLd } from "@/components/primitives/JsonLd";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { TextLink } from "@/components/primitives/TextLink";
import { ArticleToc } from "@/components/sections/ArticleToc";
import { MonographStudy } from "@/components/studies/MonographStudy";
import { getInsightBySlug } from "@/lib/cms/repository";
import { buildArticleSchema } from "@/lib/schema";
import { SplitHeading } from "@/motion/components/SplitHeading";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SAMPLE_SECTIONS = [
  {
    id: "proportion-before-finish",
    heading: "01. Proportion Before Ornament",
    body: "DRAFT: needs VVA approval. Placeholder editorial section demonstrating long-form reading hierarchy, sticky table of contents scroll spy, and clean contrast across long prose blocks.",
  },
  {
    id: "daylight-and-services",
    heading: "02. Resolving Light & Services Early",
    body: "DRAFT: needs VVA approval. Placeholder editorial section illustrating how HVAC vents, curtain pockets, and structural slab drops align ahead of interior finishes.",
  },
  {
    id: "material-longevity",
    heading: "03. Materials Selected for Patina",
    body: "DRAFT: needs VVA approval. Placeholder editorial section highlighting stone permeability, timber conditioning, and detail joints engineered to mature quietly over decades.",
  },
] as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getInsightBySlug(slug);
  if (article) {
    return { title: article.title, description: article.excerpt };
  }
  return {
    title: "Studio Article Frame · Insights",
    description: "Editorial reading template awaiting VVA published insights.",
  };
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getInsightBySlug(slug);

  if (!article && slug !== "sample-article") {
    notFound();
  }

  const title = article?.title ?? "Editorial Essay Frame — Awaiting VVA Publication";
  const category = article?.category ?? "Studio Journal";
  const excerpt =
    article?.excerpt ??
    "DRAFT: needs VVA approval. Structured long-form essay template ready for verified VVA manuscripts and photography.";
  const sections = article?.sections ?? SAMPLE_SECTIONS;

  return (
    <PageShell page="insight-article" className="pt-20">
      {article ? (
        <JsonLd
          data={buildArticleSchema({
            headline: article.title,
            description: article.excerpt,
            path: `/insights/${article.slug}`,
            datePublished: article.publishedAt,
          })}
        />
      ) : null}
      <Section surface="white" id="article-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/insights" },
            { label: title, href: `/insights/${slug}` },
          ]}
        />

        <div className="mt-8 space-y-6">
          <Eyebrow withRule>{category}</Eyebrow>
          <SplitHeading
            as="h1"
            id="hero-heading"
            tabIndex={-1}
            trigger="ready"
            className="text-h1 max-w-4xl font-serif leading-[1.06] font-light outline-none"
          >
            {title}
          </SplitHeading>
          <p className="text-forest/85 text-body max-w-[62ch] leading-relaxed">
            {excerpt}
          </p>

          {!article ? (
            <DraftNotice area="Insight article layout">
              Template article structure awaiting approved VVA copy and curated imagery.
            </DraftNotice>
          ) : null}

          <div className="bg-beige/40 border-forest/15 relative flex aspect-video w-full items-center justify-center overflow-hidden border p-4 md:p-8">
            {article?.coverImage?.url ? (
              <Image
                src={article.coverImage.url}
                alt={article.coverImage.alt}
                fill
                priority
                sizes="(min-width: 1024px) 1280px, 95vw"
                className="object-cover"
              />
            ) : (
              <MonographStudy className="max-h-full w-auto max-w-full" />
            )}
          </div>
        </div>
      </Section>

      <Section surface="beige" id="article-body">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <ArticleToc items={sections} />
          </aside>

          <div className="space-y-12 lg:col-span-8">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="text-h3 font-serif font-light">{section.heading}</h2>
                <p className="text-forest/85 text-body mt-4 max-w-[65ch] leading-[1.8]">
                  {section.body}
                </p>
              </section>
            ))}

            <div className="border-forest/20 flex flex-wrap items-center gap-6 border-t pt-8">
              <PrimaryButton
                label="Book a Private Consultation"
                href="/contact"
                analyticsEvent="book_consultation_click"
                ctaLocation="insight_article"
                pageName={`insights/${slug}`}
              />
              <TextLink href="/insights" label="Back to Insights" />
            </div>
          </div>
        </div>
      </Section>

      <NextChapter currentPath="/insights" />
    </PageShell>
  );
}
