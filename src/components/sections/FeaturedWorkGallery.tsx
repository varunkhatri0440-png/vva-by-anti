"use client";

import { TransitionLink } from "@/motion/transitions/TransitionLink";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { HOME_COPY } from "@/lib/data/home";
import { HScroll } from "@/motion/components/HScroll";
import { Reveal } from "@/motion/components/Reveal";

export interface FeaturedProjectCardData {
  slug: string;
  title: string;
  category: string;
  location?: string;
  slot?: string;
}

interface FeaturedWorkGalleryProps {
  projects?: readonly FeaturedProjectCardData[];
}

const PLACEHOLDER_PROJECT_SLOTS: readonly FeaturedProjectCardData[] = [
  {
    slug: "",
    title: "Commission Slot 01 — Residential Interiors",
    category: "Interior Design",
    slot: "featured-project-01",
  },
  {
    slug: "",
    title: "Commission Slot 02 — Architectural Planning",
    category: "Architecture",
    slot: "featured-project-02",
  },
  {
    slug: "",
    title: "Commission Slot 03 — Turnkey Villa Construction",
    category: "Construction",
    slot: "featured-project-03",
  },
  {
    slug: "",
    title: "Commission Slot 04 — Commercial Space",
    category: "Interior Design",
    slot: "featured-project-04",
  },
];

export function FeaturedWorkGallery({ projects = [] }: FeaturedWorkGalleryProps) {
  const { featuredWork } = HOME_COPY;
  const items = projects.length > 0 ? projects : PLACEHOLDER_PROJECT_SLOTS;
  const hasRealProjects = projects.length > 0;

  return (
    <Section surface="beige" id="featured-work" className="overflow-x-clip">
      <div className="mb-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading eyebrow={featuredWork.eyebrow}>
            {featuredWork.headingLead}
            <em className="font-light italic">{featuredWork.headingItalic}</em>
          </SectionHeading>
        </div>
        <Reveal className="lg:col-span-5">
          <p className="text-forest/85 text-body leading-relaxed">{featuredWork.body}</p>
        </Reveal>
      </div>

      {!hasRealProjects ? (
        <DraftNotice area="Featured projects gallery" className="mb-8">
          Structural portfolio gallery slots shown until verified VVA project photography
          and details are uploaded in CMS.
        </DraftNotice>
      ) : null}

      <HScroll>
        {items.map((item, idx) => {
          const href =
            hasRealProjects && item.slug ? `/projects/${item.slug}` : "/projects";
          return (
            <article
              key={`${item.slot ?? item.slug}-${idx}`}
              data-project-card
              className="w-[82vw] shrink-0 snap-start sm:w-[62vw] lg:w-[40vw] xl:w-[34vw]"
            >
              <TransitionLink
                href={href}
                data-cursor="view"
                data-transition={hasRealProjects && item.slug ? "project" : undefined}
                className="group focus-visible:outline-forest block focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <div className="overflow-hidden">
                  <div data-hover-image className="will-change-transform">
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

      <Reveal className="mt-12">
        <PrimaryButton label={featuredWork.cta} href="/projects" />
      </Reveal>
    </Section>
  );
}
