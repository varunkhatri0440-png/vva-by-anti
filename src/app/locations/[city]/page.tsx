import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { NextChapter } from "@/components/global/NextChapter";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { JsonLd } from "@/components/primitives/JsonLd";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { ServiceFaqAccordion } from "@/components/sections/ServiceFaqAccordion";
import { getCityPageBySlug, getServedCities } from "@/lib/cms/repository";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { BRAND_FACTS } from "@/lib/siteConfig";
import { SplitHeading } from "@/motion/components/SplitHeading";

interface PageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  const cities = await getServedCities();
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  const record = await getCityPageBySlug(city);
  if (!record) {
    return {
      title: "Location Not Available",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: `${record.city} · Architecture, Interiors & Construction`,
    description: record.localContext,
    path: `/locations/${record.slug}`,
  });
}

export default async function CityLocationPage({ params }: PageProps) {
  const { city } = await params;
  const record = await getCityPageBySlug(city);

  // Guard strictly: omit doorway pages unless CMS marks genuinelyServed + unique copy exists
  if (!record) {
    notFound();
  }

  return (
    <PageShell page={`location-${record.slug}`} className="pt-20">
      <JsonLd
        data={buildServiceSchema({
          name: `${BRAND_FACTS.name} — ${record.city}`,
          description: record.localContext,
          path: `/locations/${record.slug}`,
        })}
      />
      {record.faqs.length > 0 ? <JsonLd data={buildFaqSchema(record.faqs)} /> : null}

      <Section surface="white" id="city-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: record.city, href: `/locations/${record.slug}` },
          ]}
        />

        <div className="mt-8 max-w-4xl space-y-6">
          <Eyebrow withRule>Regional Practice &middot; {record.city}</Eyebrow>
          <SplitHeading
            as="h1"
            id="hero-heading"
            tabIndex={-1}
            trigger="ready"
            className="text-h1 font-serif leading-[1.04] font-light outline-none"
          >
            {record.headline}
          </SplitHeading>
          <p className="text-forest/85 text-body leading-relaxed">
            {record.localContext}
          </p>
          <PrimaryButton
            label="Book a Private Consultation"
            href="/contact"
            analyticsEvent="book_consultation_click"
            ctaLocation="city_hero"
            pageName={`locations/${record.slug}`}
          />
        </div>
      </Section>

      <Section surface="beige" id="city-context">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <SectionHeading eyebrow="Climate & Craft">
              Architectural Response to{" "}
              <em className="font-light italic">{record.city}.</em>
            </SectionHeading>
            <p className="text-forest/85 text-body leading-relaxed">
              {record.climaticConsiderations}
            </p>
          </div>
          <div className="space-y-4 lg:col-span-6">
            <h2 className="font-serif text-2xl font-light">Local Project Focus</h2>
            <p className="text-forest/85 text-body leading-relaxed">
              {record.serviceFocus}
            </p>
            <p className="text-forest/85 text-body leading-relaxed">
              {record.uniqueNarrative}
            </p>
          </div>
        </div>
      </Section>

      {record.faqs.length > 0 ? (
        <Section surface="white" id="city-faq">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="Questions">
                Local <em className="font-light italic">Queries.</em>
              </SectionHeading>
            </div>
            <div className="lg:col-span-8">
              <ServiceFaqAccordion items={record.faqs} />
            </div>
          </div>
        </Section>
      ) : null}

      <NextChapter
        currentPath="/contact"
        eyebrow="Begin Here"
        title="Book a Private Consultation"
        href="/contact"
      />
    </PageShell>
  );
}
