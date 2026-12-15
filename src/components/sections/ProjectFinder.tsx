"use client";
import { useState } from "react";
import { SERVICE_DIVISIONS } from "@/lib/siteConfig";
import { LineIcon } from "@/components/primitives/LineIcon";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

const categories = [
  {
    label: "Homes",
    match: /residential|apartment|bungalow|villa|kitchen|bedroom|luxury-home/,
  },
  { label: "Commercial", match: /commercial|retail|office/ },
  { label: "Renovation", match: /renovation/ },
  { label: "Turnkey", match: /turnkey/ },
];
export function ProjectFinder() {
  const [type, setType] = useState("Homes");
  const current = categories.find((category) => category.label === type);
  return (
    <div className="finder">
      <h2 className="text-h2">
        Services by <em>Project Type</em>
      </h2>
      <div className="finder-options" role="group" aria-label="Project type">
        {categories.map(({ label }) => (
          <button
            key={label}
            type="button"
            aria-pressed={label === type}
            onClick={() => setType(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="finder-list" aria-live="polite">
        {SERVICE_DIVISIONS.flatMap((d) =>
          d.subpages.map((link) => (
            <TransitionLink
              key={link.href}
              href={link.href}
              data-match={current?.match.test(link.slug)}
            >
              <small>{d.label}</small>
              <span>{link.label}</span>
              <LineIcon name="arrow-up-right" className="size-6" />
            </TransitionLink>
          )),
        )}
      </div>
    </div>
  );
}
