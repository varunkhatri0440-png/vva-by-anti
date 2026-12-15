import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { ServiceFaqAccordion } from "@/components/sections/ServiceFaqAccordion";
import { SERVICE_HUBS } from "@/lib/data/services";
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
          <>
            <DraftNotice area="Journal & Insights">
              No articles have been published yet.
            </DraftNotice>
            <div className="paired mt-12">
              <h2 className="text-h2">
                Frequently Asked <em>Questions</em>
              </h2>
              <ServiceFaqAccordion
                items={Object.values(SERVICE_HUBS).flatMap((h) => h.faqs)}
              />
            </div>
          </>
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
            : null}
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
    </PageShell>
  );
}
