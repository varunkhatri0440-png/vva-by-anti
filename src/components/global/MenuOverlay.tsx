"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { LineIcon } from "@/components/primitives/LineIcon";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import {
  BRAND_FACTS,
  CANDIDATE_CITIES,
  DEFAULT_CONTACT_DETAILS,
  MENU_PAGES,
} from "@/lib/siteConfig";
import { startLenis, stopLenis } from "@/motion/lenisStore";
import { registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG, STAGGER } from "@/motion/tokens";
import { TransitionLink } from "@/motion/transitions/TransitionLink";
import { registerMenuReset } from "@/motion/transitions/transitionStore";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  restoreFocusTo: React.RefObject<HTMLButtonElement | null>;
}

export function MenuOverlay({ open, onClose, restoreFocusTo }: MenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [hoveredSlot, setHoveredSlot] = useState<string>(MENU_PAGES[0].slot);

  useEffect(() => {
    registerMenuReset(onClose);
    return () => registerMenuReset(null);
  }, [onClose]);

  // Apply inert to background regions, stop Lenis, trap focus, and handle Escape.
  useEffect(() => {
    const backgroundTargets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-inert-when-menu], main, footer"),
    );

    if (!open) {
      backgroundTargets.forEach((el) => {
        el.inert = false;
      });
      startLenis();
      return;
    }

    stopLenis();
    backgroundTargets.forEach((el) => {
      el.inert = true;
    });

    const prevFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !overlayRef.current) return;

      const focusables = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    const restoreButton = restoreFocusTo.current;

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      backgroundTargets.forEach((el) => {
        el.inert = false;
      });
      startLenis();
      const target = restoreButton ?? prevFocused;
      target?.focus();
    };
  }, [open, onClose, restoreFocusTo]);

  useEffect(() => {
    registerGsap();
    const overlay = overlayRef.current;
    if (!overlay) return;

    const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;
    const linkEls = gsap.utils.toArray<HTMLElement>("[data-menu-link]", overlay);
    gsap.killTweensOf([overlay, ...linkEls]);

    if (reduced) {
      gsap.set(overlay, {
        clipPath: open ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
        pointerEvents: open ? "auto" : "none",
        visibility: open ? "visible" : "hidden",
      });
      gsap.set(linkEls, { yPercent: 0, opacity: 1 });
      return;
    }

    if (open) {
      const tl = gsap.timeline();
      tl.set(overlay, { pointerEvents: "auto", visibility: "visible" })
        .fromTo(
          overlay,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: DUR.route,
            ease: EASE.inOut,
          },
          0,
        )
        .fromTo(
          linkEls,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: DUR.reveal,
            stagger: STAGGER.menuLinks,
            ease: EASE.out,
          },
          0.35,
        );
      return () => {
        tl.kill();
      };
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(overlay, { pointerEvents: "none", visibility: "hidden" });
      },
    });
    tl.to(overlay, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: DUR.menuClose,
      ease: EASE.inOut,
    });
    return () => {
      tl.kill();
    };
  }, [open]);

  return (
    <div
      ref={overlayRef}
      id="vva-menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
      data-surface="forest"
      data-lenis-prevent=""
      className="bg-forest invisible fixed inset-0 z-50 overflow-y-auto text-white"
    >
      <div className="vva-container flex min-h-[100svh] flex-col justify-between py-6 md:py-10">
        <div className="border-gold/35 flex items-center justify-between border-b pb-5">
          <span className="font-sans text-xs tracking-[0.18em] text-white/80 uppercase">
            {BRAND_FACTS.name}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            data-cursor="link"
            className="hover:border-gold inline-flex h-11 items-center gap-2 border border-white/25 px-4 font-sans text-xs tracking-[0.16em] uppercase"
          >
            <LineIcon name="close" className="h-4 w-4" />
            <span>Close</span>
          </button>
        </div>

        <div className="vva-grid my-10 items-start">
          <nav
            aria-label="Full navigation"
            className="col-span-4 md:col-span-5 lg:col-span-6"
          >
            <ul className="divide-y divide-white/15">
              {MENU_PAGES.map((item) => (
                <li
                  key={item.href}
                  onMouseEnter={() => setHoveredSlot(item.slot)}
                  className="overflow-hidden py-2.5"
                >
                  <TransitionLink
                    href={item.href}
                    variant="menu"
                    onFocus={() => setHoveredSlot(item.slot)}
                    data-menu-link=""
                    data-cursor="link"
                    className="group hover:text-beige flex items-baseline gap-4 transition-colors"
                  >
                    <span className="text-gold font-sans text-xs tracking-[0.18em]">
                      {item.number}
                    </span>
                    <span className="font-serif text-[clamp(1.65rem,3vw,2.75rem)] leading-[1.1]">
                      {item.label}
                    </span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-4 mt-8 space-y-8 md:col-span-3 md:mt-0 lg:col-span-5 lg:col-start-8">
            <div className="hidden lg:block">
              <PlaceholderImage
                aspect="3:2"
                label="Replace with VVA project image"
                slot={hoveredSlot}
              />
            </div>

            <div className="border-gold/35 space-y-4 border-t pt-6 text-sm text-white/85">
              <p className="text-beige font-sans text-xs tracking-[0.18em] uppercase">
                Studio Enquiries
              </p>
              <p>Phone: {DEFAULT_CONTACT_DETAILS.phoneDisplay}</p>
              <p>Email: {DEFAULT_CONTACT_DETAILS.emailDisplay}</p>
              <p>Studio: {DEFAULT_CONTACT_DETAILS.officeAddress}</p>
              <div className="pt-2">
                <PrimaryButton
                  href="/contact"
                  label={BRAND_FACTS.primaryCta}
                  inverted
                  analyticsEvent="book_consultation_click"
                  ctaLocation="menu-overlay"
                  pageName="menu"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/75">
          <span>
            DRAFT &mdash; Candidate cities pending confirmation:{" "}
            {CANDIDATE_CITIES.join(" · ")}
          </span>
          <span>{BRAND_FACTS.tagline}</span>
        </div>
      </div>
    </div>
  );
}
