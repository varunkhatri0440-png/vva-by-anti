"use client";

import { usePathname } from "next/navigation";
import { BRAND_FACTS, SERVICE_DIVISIONS } from "@/lib/siteConfig";
import { TransitionLink } from "@/motion/transitions/TransitionLink";
import { LineIcon } from "@/components/primitives/LineIcon";
import { trackEvent } from "@/lib/analytics";

interface HeaderProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
}

const links = [
  ...SERVICE_DIVISIONS,
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
];

export function Header({ menuOpen, onOpenMenu, menuButtonRef }: HeaderProps) {
  const path = usePathname();
  const division = SERVICE_DIVISIONS.find(
    (d) => path === d.href || path.startsWith(d.href + "/"),
  );
  return (
    <header data-inert-when-menu="" className="masthead" data-surface="white">
      <div className="vva-container masthead-inner">
        <TransitionLink
          href="/"
          aria-label="VVA Interiors & Architects — Home"
          className="wordmark"
        >
          <span>VVA</span>
          <small>
            Interiors &amp;
            <br /> Architects
          </small>
        </TransitionLink>
        <nav aria-label="Primary">
          {links.map((link) => (
            <TransitionLink
              href={link.href}
              key={link.href}
              aria-current={
                path === link.href
                  ? "page"
                  : path.startsWith(link.href + "/")
                    ? "location"
                    : undefined
              }
            >
              {link.label}
            </TransitionLink>
          ))}
        </nav>
        <div className="mast-actions">
          {path !== "/contact" && (
            <TransitionLink
              className="book-link"
              href={division ? `/contact?division=${division.id}` : "/contact"}
              onClick={() =>
                trackEvent("book_consultation_click", {
                  page: path,
                  ctaLocation: "header",
                })
              }
            >
              <span>{BRAND_FACTS.shortCta}</span>
              <span>Contact</span>
              <LineIcon name="arrow-up-right" />
            </TransitionLink>
          )}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="vva-menu-overlay"
            aria-label="Open navigation menu"
            onClick={onOpenMenu}
            ref={menuButtonRef}
            className="open-menu"
          >
            <i />
            <i />
          </button>
        </div>
      </div>
      <div className="reading-line" aria-hidden="true" />
    </header>
  );
}
