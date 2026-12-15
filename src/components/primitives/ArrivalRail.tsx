import { LineIcon } from "@/components/primitives/LineIcon";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

export interface ArrivalRailItem {
  number: string;
  label: string;
  href: string;
}

interface ArrivalRailProps {
  scrollHref: string;
  scrollLabel?: string;
  items: readonly ArrivalRailItem[];
  ariaLabel?: string;
}

export function ArrivalRail({
  scrollHref,
  scrollLabel = "Scroll to explore",
  items,
  ariaLabel = "Page sections",
}: ArrivalRailProps) {
  return (
    <nav className="arrival-index" aria-label={ariaLabel}>
      <a href={scrollHref} className="down-link" data-transition-ignore="true">
        <span aria-hidden="true">&#8595;</span> {scrollLabel}
      </a>
      {items.map((item) =>
        item.href.startsWith("#") ? (
          <a
            key={`${item.number}-${item.href}`}
            href={item.href}
            className="division-link"
            data-transition-ignore="true"
          >
            <span aria-hidden="true">{item.number}</span>
            {item.label}
            <LineIcon name="arrow-up-right" />
          </a>
        ) : (
          <TransitionLink
            key={`${item.number}-${item.href}`}
            href={item.href}
            className="division-link"
          >
            <span aria-hidden="true">{item.number}</span>
            {item.label}
            <LineIcon name="arrow-up-right" />
          </TransitionLink>
        ),
      )}
    </nav>
  );
}
