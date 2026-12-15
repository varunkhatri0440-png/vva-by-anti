"use client";

import { DraftNotice } from "@/components/primitives/DraftNotice";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { HScroll } from "@/motion/components/HScroll";
import { Reveal } from "@/motion/components/Reveal";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

export interface FeaturedProjectCardData {
  slug: string;
  title: string;
  category: string;
  location?: string;
  slot?: string;
}

export interface FeaturedWorkCopy {
  eyebrow: string;
  headingLead: string;
  headingItalic: string;
  body: string;
  cta: string;
}

interface FeaturedWorkGalleryProps {
  copy: FeaturedWorkCopy;
  projects?: readonly FeaturedProjectCardData[];
}

const PLACEHOLDER_PROJECT_SLOTS: readonly FeaturedProjectCardData[] = [
  {
    slug: "sample-slot",
    title: "Residence Folios — Spatial Interior Curation",
    category: "Interior Design",
    slot: "featured-project-01",
  },
  {
    slug: "sample-slot",
    title: "Courtyard Volumes — Private Villa Architecture",
    category: "Architecture",
    slot: "featured-project-02",
  },
  {
    slug: "sample-slot",
    title: "Structural Craft — Turnkey Civil Execution",
    category: "Construction",
    slot: "featured-project-03",
  },
  {
    slug: "sample-slot",
    title: "Executive Suites — Commercial Environments",
    category: "Interior Design",
    slot: "featured-project-04",
  },
];

export function FeaturedWorkGallery({ copy, projects = [] }: FeaturedWorkGalleryProps) {
  const featuredWork = copy;
  const items = projects.length > 0 ? projects : PLACEHOLDER_PROJECT_SLOTS;
  const hasRealProjects = projects.length > 0;

  return (
    <Section
      surface="beige"
      id="featured-work"
      padded={false}
      className="overflow-x-clip py-14 md:py-20"
    >
      <HScroll
        totalItems={items.length}
        header={
          <div className="space-y-4">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <SectionHeading eyebrow={featuredWork.eyebrow}>
                  {featuredWork.headingLead}
                  <em className="font-light italic">{featuredWork.headingItalic}</em>
                </SectionHeading>
              </div>
              <Reveal className="lg:col-span-5">
                <p className="text-forest/85 text-body leading-relaxed">
                  {featuredWork.body}
                </p>
              </Reveal>
            </div>
            {!hasRealProjects ? (
              <DraftNotice area="Featured projects gallery">
                Curated folio structure awaiting live VVA project photography in Sanity
                CMS.
              </DraftNotice>
            ) : null}
          </div>
        }
        footer={<PrimaryButton label={featuredWork.cta} href="/projects" />}
      >
        {items.map((item, idx) => {
          const href = item.slug ? `/projects/${item.slug}` : "/projects";
          return (
            <article
              key={`${item.slot ?? item.slug}-${idx}`}
              data-project-card
              className="w-[82vw] shrink-0 snap-start sm:w-[62vw] lg:w-[44vw] xl:w-[40vw]"
            >
              <TransitionLink
                href={href}
                variant={idx === 0 ? "frame" : "default"}
                flipId={idx === 0 ? "sample-slot" : undefined}
                data-flip-card={idx === 0 ? "sample-slot" : undefined}
                data-cursor="view"
                className="group focus-visible:outline-forest block focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <div className="overflow-hidden">
                  <div
                    data-hover-image
                    className="transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.03]"
                  >
                    <PlaceholderImage
                      aspect="3:2"
                      slot={item.slot ?? `featured-project-${idx + 1}`}
                    />
                  </div>
                </div>
                <div className="border-forest/20 mt-4 flex items-baseline justify-between gap-4 border-t pt-3">
                  <div>
                    <p className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                      {item.category}
                    </p>
                    <h3 className="text-h3 mt-1 font-serif font-light">{item.title}</h3>
                  </div>
                  {item.location ? (
                    <span className="text-forest/80 shrink-0 text-xs tracking-[0.14em] uppercase">
                      {item.location}
                    </span>
                  ) : null}
                </div>
              </TransitionLink>
            </article>
          );
        })}
      </HScroll>
    </Section>
  );
}
