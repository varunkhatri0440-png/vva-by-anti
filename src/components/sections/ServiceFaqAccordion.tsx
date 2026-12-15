"use client";

import { useState } from "react";
import type { ServiceFaqItem } from "@/lib/data/services";

interface ServiceFaqAccordionProps {
  items: readonly ServiceFaqItem[];
}

export function ServiceFaqAccordion({ items }: ServiceFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-forest/20 divide-y border-t border-b">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        return (
          <div key={item.question} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="focus-visible:outline-forest flex w-full items-center justify-between gap-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <span className="font-serif text-xl font-normal">{item.question}</span>
              <span
                aria-hidden="true"
                className="text-forest/75 shrink-0 font-sans text-xs tracking-[0.2em] uppercase"
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div
              id={panelId}
              hidden={!isOpen}
              className="text-forest/85 text-body mt-3 max-w-[68ch] leading-relaxed"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
