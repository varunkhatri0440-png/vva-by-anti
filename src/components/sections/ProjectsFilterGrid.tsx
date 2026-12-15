"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import type { CmsProject, ProjectCategory } from "@/lib/cms/types";
import { ProjectHoverGrid } from "@/motion/components/ProjectHoverGrid";
import { ensureFlip, registerGsap } from "@/motion/registerGsap";
import { EASE, MOTION_CONFIG } from "@/motion/tokens";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

type FilterValue = "all" | ProjectCategory;

const FILTER_OPTIONS: ReadonlyArray<{ value: FilterValue; label: string }> = [
  { value: "all", label: "All Commissions" },
  { value: "interior-design", label: "Interior Design" },
  { value: "architecture", label: "Architecture" },
  { value: "construction", label: "Construction" },
  { value: "turnkey", label: "Turnkey" },
];

interface PlaceholderProjectSlot {
  id: string;
  slug: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  slot: string;
  isFlipSample?: boolean;
}

const PLACEHOLDER_PROJECT_SLOTS: readonly PlaceholderProjectSlot[] = [
  {
    id: "slot-01",
    slug: "sample-slot",
    category: "interior-design",
    categoryLabel: "Interior Design",
    title: "Commission Case Study Slot 01",
    slot: "project-card-slot-01",
    isFlipSample: true,
  },
  {
    id: "slot-02",
    slug: "sample-slot",
    category: "architecture",
    categoryLabel: "Architecture",
    title: "Commission Case Study Slot 02",
    slot: "project-card-slot-02",
  },
  {
    id: "slot-03",
    slug: "sample-slot",
    category: "construction",
    categoryLabel: "Construction",
    title: "Commission Case Study Slot 03",
    slot: "project-card-slot-03",
  },
  {
    id: "slot-04",
    slug: "sample-slot",
    category: "turnkey",
    categoryLabel: "Turnkey",
    title: "Commission Case Study Slot 04",
    slot: "project-card-slot-04",
  },
];

interface ProjectsFilterGridProps {
  projects: readonly CmsProject[];
}

export function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const hasRealProjects = projects.length > 0;

  async function handleFilterChange(nextFilter: FilterValue) {
    if (nextFilter === activeFilter) return;

    const grid = gridRef.current;
    const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;

    if (!grid || reduced) {
      setActiveFilter(nextFilter);
      return;
    }

    registerGsap();
    const Flip = await ensureFlip();
    const cards = Array.from(grid.querySelectorAll<HTMLElement>("[data-flip-item]"));
    const state = Flip.getState(cards, { props: "opacity" });

    setActiveFilter(nextFilter);

    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.7,
        ease: EASE.inOut,
        stagger: 0.04,
        scale: true,
        absolute: false,
        onEnter: (elements) =>
          elements.map((el) =>
            el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 }),
          ),
      });
    });
  }

  const visibleRealProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const visiblePlaceholderSlots =
    activeFilter === "all"
      ? PLACEHOLDER_PROJECT_SLOTS
      : PLACEHOLDER_PROJECT_SLOTS.filter((s) => s.category === activeFilter);

  return (
    <div>
      {!hasRealProjects ? (
        <DraftNotice area="Portfolio catalogue" className="mb-8">
          Sample case-study template slots shown until verified VVA projects with
          rights-confirmed photography are published in Sanity CMS.
        </DraftNotice>
      ) : null}

      <div
        role="tablist"
        aria-label="Filter projects by discipline"
        className="border-forest/20 mb-10 flex flex-wrap gap-3 border-b pb-5"
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = activeFilter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                void handleFilterChange(option.value);
              }}
              className={`focus-visible:outline-forest border px-5 py-2.5 text-xs tracking-[0.16em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isSelected
                  ? "border-forest bg-forest text-white"
                  : "border-forest/25 text-forest hover:border-forest bg-transparent"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div ref={gridRef}>
        <ProjectHoverGrid>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {hasRealProjects
              ? visibleRealProjects.map((project, idx) => {
                  const thumb = project.heroImage ?? project.gallery[0] ?? null;
                  return (
                    <article
                      key={project.id}
                      data-flip-item={project.slug}
                      data-project-card
                    >
                      <TransitionLink
                        href={`/projects/${project.slug}`}
                        variant="frame"
                        flipId={project.slug}
                        data-flip-card={project.slug}
                        data-cursor="view"
                        className="group focus-visible:outline-forest block focus-visible:outline-2 focus-visible:outline-offset-4"
                      >
                        <div className="bg-beige relative aspect-[4/3] overflow-hidden">
                          <div
                            data-hover-image
                            className="relative h-full w-full will-change-transform"
                          >
                            {thumb?.url ? (
                              <Image
                                src={thumb.url}
                                alt={thumb.alt}
                                fill
                                sizes="(min-width: 768px) 46vw, 94vw"
                                className="object-cover"
                              />
                            ) : (
                              <PlaceholderImage
                                aspect="3:2"
                                slot={`cms-project-${idx + 1}`}
                              />
                            )}
                          </div>
                        </div>
                        <div className="border-forest/20 mt-4 flex items-baseline justify-between gap-4 border-t pt-4">
                          <div>
                            <p className="text-forest/75 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                              {project.category} &middot; {project.propertyType}
                            </p>
                            <h2 className="text-h3 mt-1 font-serif font-light">
                              {project.title}
                            </h2>
                          </div>
                          <span className="text-forest/80 text-xs tracking-[0.14em] uppercase">
                            {project.city}
                          </span>
                        </div>
                      </TransitionLink>
                    </article>
                  );
                })
              : visiblePlaceholderSlots.map((slot) => (
                  <article key={slot.id} data-flip-item={slot.id} data-project-card>
                    <TransitionLink
                      href={`/projects/${slot.slug}`}
                      variant="frame"
                      flipId={slot.isFlipSample ? "sample-slot" : undefined}
                      data-flip-card={slot.isFlipSample ? "sample-slot" : undefined}
                      data-cursor="view"
                      className="group focus-visible:outline-forest block focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      <div className="overflow-hidden">
                        <div data-hover-image className="will-change-transform">
                          <PlaceholderImage aspect="4:5" slot={slot.slot} />
                        </div>
                      </div>
                      <div className="border-forest/20 mt-4 flex items-baseline justify-between gap-4 border-t pt-4">
                        <div>
                          <p className="text-forest/75 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                            {slot.categoryLabel}
                          </p>
                          <h2 className="text-h3 mt-1 font-serif font-light">
                            {slot.title}
                          </h2>
                        </div>
                        <span className="text-forest/80 text-xs tracking-[0.14em] uppercase">
                          DRAFT Slot
                        </span>
                      </div>
                    </TransitionLink>
                  </article>
                ))}
          </div>
        </ProjectHoverGrid>
      </div>
    </div>
  );
}
