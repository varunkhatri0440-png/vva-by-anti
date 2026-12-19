"use client";

import { useEffect, useState } from "react";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";

interface TocItem {
  id: string;
  heading: string;
}

interface ArticleTocProps {
  items: readonly TocItem[];
}

export function ArticleToc({ items }: ArticleTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;
    registerGsap();

    let cancelled = false;
    const triggers: Array<{ kill: () => void }> = [];

    void ensureScrollTrigger().then((ScrollTrigger) => {
      if (cancelled) return;
      items.forEach((item) => {
        const el = document.getElementById(item.id);
        if (!el) return;
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 35%",
          end: "bottom 35%",
          refreshPriority: -1,
          onEnter: () => setActiveId(item.id),
          onEnterBack: () => setActiveId(item.id),
          onToggle: (self) => {
            if (self.isActive) setActiveId(item.id);
          },
        });
        triggers.push(st);
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      triggers.forEach((t) => t.kill());
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav aria-label="Article table of contents" className="lg:sticky lg:top-28">
      <p className="text-forest/80 text-[length:var(--text-label)] tracking-[0.18em] uppercase">
        On This Page
      </p>
      <ul className="border-forest/20 mt-4 space-y-3 border-l pl-4">
        {items.map((item) => {
          const isCurrent = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                data-transition-ignore
                aria-current={isCurrent ? "location" : undefined}
                className={`focus-visible:outline-forest block text-sm leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isCurrent
                    ? "text-forest font-medium"
                    : "text-forest/80 hover:text-forest"
                }`}
              >
                {item.heading}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
