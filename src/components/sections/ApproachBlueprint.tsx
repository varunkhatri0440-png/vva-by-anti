"use client";

import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { TextLink } from "@/components/primitives/TextLink";
import { BlueprintDraw } from "@/motion/components/BlueprintDraw";
import { HairlineRule } from "@/motion/components/HairlineRule";
import { Reveal } from "@/motion/components/Reveal";
import { RevealBatch } from "@/motion/components/RevealBatch";

export interface ApproachCopy {
  eyebrow: string;
  headingLead: string;
  headingItalic: string;
  steps: readonly { numeral: string; name: string; detail: string }[];
}

export function ApproachBlueprint({ approach }: { approach: ApproachCopy }) {
  return (
    <Section surface="white" id="approach">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <SectionHeading eyebrow={approach.eyebrow}>
            {approach.headingLead}
            <em className="font-light italic">{approach.headingItalic}</em>
          </SectionHeading>
        </div>
        <Reveal className="lg:col-span-6 lg:flex lg:justify-end">
          <TextLink href="/process" label="Explore Full 8-Step Process" />
        </Reveal>
      </div>

      <div className="mt-10">
        <BlueprintDraw
          slot="home-approach-blueprint"
          aspect="16:9"
          resolveIntoPhoto={false}
        />
      </div>

      <HairlineRule className="mt-12" />

      <RevealBatch
        selector="[data-reveal-item]"
        className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        {approach.steps.map((step) => (
          <div
            key={step.numeral}
            data-reveal-item
            className="border-forest/15 border-b pb-6"
          >
            <span className="text-forest/80 font-serif text-sm tracking-[0.2em]">
              {step.numeral}
            </span>
            <h3 className="mt-2 font-serif text-xl font-normal">{step.name}</h3>
            <p className="text-forest/75 mt-2 text-sm leading-relaxed">{step.detail}</p>
          </div>
        ))}
      </RevealBatch>
    </Section>
  );
}
