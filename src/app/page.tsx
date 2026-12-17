import dynamic from "next/dynamic";
import { JsonLd } from "@/components/primitives/JsonLd";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { TextLink } from "@/components/primitives/TextLink";
import { HomeHero } from "@/components/sections/HomeHero";
import type { TestimonialItem } from "@/components/sections/TestimonialsSlider";
import { ArchitectureDatumStudy } from "@/components/studies/ArchitectureDatumStudy";
import { ConstructionTectonicStudy } from "@/components/studies/ConstructionTectonicStudy";
import { InteriorGalleryStudy } from "@/components/studies/InteriorGalleryStudy";
import {
  getConfirmedTestimonials,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/cms/repository";
import { HOME_COPY } from "@/lib/data/home";
import { buildOrganizationSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { BRAND_FACTS } from "@/lib/siteConfig";
import { Reveal } from "@/motion/components/Reveal";

const ServicesTriptych = dynamic(() =>
  import("@/components/sections/ServicesTriptych").then((mod) => mod.ServicesTriptych),
);

const WordScrubText = dynamic(() =>
  import("@/motion/components/WordScrubText").then((mod) => mod.WordScrubText),
);

const FeaturedWorkGallery = dynamic(() =>
  import("@/components/sections/FeaturedWorkGallery").then(
    (mod) => mod.FeaturedWorkGallery,
  ),
);

const WhyVvaPinned = dynamic(() =>
  import("@/components/sections/WhyVvaPinned").then((mod) => mod.WhyVvaPinned),
);

const ApproachBlueprint = dynamic(() =>
  import("@/components/sections/ApproachBlueprint").then((mod) => mod.ApproachBlueprint),
);

const TestimonialsSlider = dynamic(() =>
  import("@/components/sections/TestimonialsSlider").then(
    (mod) => mod.TestimonialsSlider,
  ),
);

export const metadata = buildPageMetadata({
  title: "VVA Interiors & Architects - Design Beyond Spaces",
  description: BRAND_FACTS.brandLine,
  path: "/",
});

export default async function HomePage() {
  const { hero, intro, featuredWork, whyVva, approach, finalCta } = HOME_COPY;
  const [cmsProjects, cmsTestimonials, siteSettings] = await Promise.all([
    getPublishedProjects(),
    getConfirmedTestimonials(),
    getSiteSettings(),
  ]);

  const featuredProjects = cmsProjects.slice(0, 6).map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    location: p.city,
  }));

  const testimonials: readonly TestimonialItem[] = cmsTestimonials.map((t) => ({
    id: t.id,
    quote: t.quote,
    authorLabel: t.authorLabel,
    projectType: t.projectType,
    city: t.city,
  }));

  const hasTestimonials = testimonials.length > 0;

  return (
    <PageShell page="home">
      <JsonLd data={buildOrganizationSchema(siteSettings)} />

      <HomeHero hero={hero} />

      <Section surface="beige" id="philosophy">
        <div className="grid gap-8 lg:grid-cols-2">
          <SectionHeading eyebrow={intro.eyebrow}>
            {intro.headingLead}
            <em>{intro.headingItalic}</em>
          </SectionHeading>
          <div>
            <WordScrubText
              text={intro.body}
              className="text-h3 font-serif leading-snug"
            />
            <p className="mt-7 text-xs tracking-widest uppercase">
              {BRAND_FACTS.tagline}
            </p>
          </div>
        </div>
      </Section>

      <Section surface="white" id="services">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Three Divisions">
            Our <em>Services</em>
          </SectionHeading>
          <Reveal>
            <TextLink href="/process" label="Our Process" />
          </Reveal>
        </div>

        <a
          href={featuredProjects.length ? "#featured-work" : "#why-vva"}
          className="skip-tour mt-5 inline-block text-sm underline underline-offset-4"
        >
          Skip services ↓
        </a>
        <ServicesTriptych
          illustrations={{
            "interior-design": <InteriorGalleryStudy />,
            architecture: <ArchitectureDatumStudy tone="light" />,
            construction: <ConstructionTectonicStudy />,
          }}
        />
      </Section>

      {featuredProjects.length > 0 && (
        <FeaturedWorkGallery copy={featuredWork} projects={featuredProjects} />
      )}

      <WhyVvaPinned whyVva={whyVva} />

      <ApproachBlueprint approach={approach} />

      {hasTestimonials ? <TestimonialsSlider testimonials={testimonials} /> : null}

      <Section surface="beige" id="consultation-cta">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={finalCta.eyebrow}>
              {finalCta.headingLead}
              <em className="font-light italic">{finalCta.headingItalic}</em>
            </SectionHeading>
            <Reveal className="mt-6">
              <p className="text-body text-forest/85 max-w-xl leading-relaxed">
                {finalCta.body}
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-5 lg:flex lg:justify-end">
            <PrimaryButton
              label={finalCta.cta}
              href="/contact"
              analyticsEvent="book_consultation_click"
              ctaLocation="final_cta_banner"
              pageName="home"
            />
          </Reveal>
        </div>
      </Section>
    </PageShell>
  );
}
