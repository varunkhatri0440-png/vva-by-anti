"use client";

import { useCallback, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { MENU_PLATE_META, MenuPreviewPlate } from "@/components/global/MenuPreviewPlate";
import { LineIcon } from "@/components/primitives/LineIcon";
import { BRAND_FACTS, MENU_PAGES } from "@/lib/siteConfig";
import { startLenis, stopLenis } from "@/motion/lenisStore";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, STUDIO } from "@/motion/tokens";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  restoreFocusTo: React.RefObject<HTMLButtonElement | null>;
}

export function MenuOverlay({ open, onClose, restoreFocusTo }: MenuOverlayProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const routeIdx = MENU_PAGES.findIndex((p) => p.href === path);
  const activeIdx = hoveredIdx ?? (routeIdx >= 0 ? routeIdx : 0);

  const handleClose = useCallback(() => {
    setHoveredIdx(null);
    onClose();
  }, [onClose]);

  useGSAP(
    () => {
      const el = ref.current;
      if (!open || !el) return;
      registerGsap();
      const trigger = restoreFocusTo.current;
      const bg = Array.from(
        document.querySelectorAll<HTMLElement>("[data-inert-when-menu], main, footer"),
      ).filter((item) => !item.inert);
      bg.forEach((item) => (item.inert = true));
      stopLenis();
      document.documentElement.dataset.menuOpen = "true";
      el.showModal();

      const mm = gsap.matchMedia();
      mm.add(STUDIO.motion, () => {
        gsap.from(el, {
          clipPath: STUDIO.riseFrom,
          duration: DUR.menuClose,
          ease: EASE.inOut,
          clearProps: "clipPath",
        });

        const navLinks = Array.from(el.querySelectorAll<HTMLElement>("[data-menu-item]"));
        const auxNodes = Array.from(
          el.querySelectorAll<HTMLElement>(".menu-preview-frame, .menu-foot"),
        );
        if (navLinks.length > 0) {
          gsap.from(navLinks, {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.024,
            delay: 0.14,
            ease: EASE.out,
            clearProps: "transform,opacity",
          });
        }
        if (auxNodes.length > 0) {
          gsap.from(auxNodes, {
            y: 12,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            delay: 0.2,
            ease: EASE.out,
            clearProps: "transform,opacity",
          });
        }
      });

      const close = () => handleClose();
      window.addEventListener("popstate", close);
      return () => {
        mm.revert();
        window.removeEventListener("popstate", close);
        el.close();
        bg.forEach((item) => (item.inert = false));
        delete document.documentElement.dataset.menuOpen;
        if (!document.documentElement.dataset.transitioning) {
          startLenis();
          trigger?.focus({ preventScroll: true });
        }
      };
    },
    {
      scope: ref,
      dependencies: [open, handleClose, restoreFocusTo],
      revertOnUpdate: true,
    },
  );

  return (
    <dialog
      ref={ref}
      id="vva-menu-overlay"
      aria-label="Site navigation"
      data-lenis-prevent=""
      data-surface="forest"
      className="site-menu"
      onCancel={handleClose}
    >
      <div className="menu-atmosphere" aria-hidden="true" />
      <div className="vva-container menu-shell">
        <div className="menu-top">
          <div className="menu-brand">
            <span className="wordmark">
              <span>{BRAND_FACTS.shortName}</span>
            </span>
            <span className="menu-descriptor">{BRAND_FACTS.descriptor}</span>
          </div>
          <button
            type="button"
            className="menu-close-btn"
            onClick={handleClose}
            aria-label="Close navigation menu"
          >
            <span className="menu-esc" aria-hidden="true">
              ESC
            </span>
            <span>Close</span>
            <span className="menu-close-icon" aria-hidden="true">
              <LineIcon name="close" className="size-4" />
            </span>
          </button>
        </div>

        <div className="menu-canvas">
          <nav
            aria-label="All pages"
            data-has-hover={hoveredIdx !== null ? "true" : undefined}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {MENU_PAGES.map((link, i) => {
              const isCurrent = path === link.href;
              const isHighlighted = activeIdx === i;
              return (
                <TransitionLink
                  href={link.href}
                  key={link.href}
                  data-menu-item=""
                  data-active-item={isHighlighted ? "true" : undefined}
                  aria-current={isCurrent ? "page" : undefined}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onFocus={() => setHoveredIdx(i)}
                  onClick={handleClose}
                >
                  <small aria-hidden="true">{link.number}</small>
                  <span className="menu-link-label">{link.label}</span>
                  <span className="menu-link-tag" aria-hidden="true">
                    {MENU_PLATE_META[i]?.tag}
                  </span>
                  <LineIcon name="arrow-up-right" className="size-5" />
                </TransitionLink>
              );
            })}
          </nav>

          <MenuPreviewPlate
            activeIndex={activeIdx}
            title={MENU_PAGES[activeIdx]?.label ?? BRAND_FACTS.shortName}
          />
        </div>

        <div className="menu-foot">
          <div className="menu-foot-brand">
            <span className="menu-foot-kicker">PAN-INDIA STUDIO PRACTICE</span>
            <p className="menu-foot-line">{BRAND_FACTS.brandLine}</p>
          </div>
          <TransitionLink href="/contact" className="menu-foot-cta" onClick={handleClose}>
            <span>{BRAND_FACTS.primaryCta}</span>
            <LineIcon name="arrow-up-right" className="size-4" />
          </TransitionLink>
        </div>
      </div>
    </dialog>
  );
}
