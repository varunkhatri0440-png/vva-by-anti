"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { LineIcon } from "@/components/primitives/LineIcon";
import { MENU_PAGES } from "@/lib/siteConfig";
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
      });
      const close = () => onClose();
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
    { scope: ref, dependencies: [open, onClose, restoreFocusTo], revertOnUpdate: true },
  );
  return (
    <dialog
      ref={ref}
      id="vva-menu-overlay"
      aria-label="Site navigation"
      data-lenis-prevent=""
      data-surface="forest"
      className="site-menu"
      onCancel={onClose}
    >
      <div className="vva-container">
        <div className="menu-top">
          <span className="wordmark">
            <span>VVA</span>
          </span>
          <button type="button" onClick={onClose}>
            Close <LineIcon name="close" className="size-6" />
          </button>
        </div>
        <nav aria-label="All pages">
          {MENU_PAGES.map((link) => (
            <TransitionLink
              href={link.href}
              key={link.href}
              aria-current={path === link.href ? "page" : undefined}
              onClick={onClose}
            >
              <small aria-hidden="true">{link.number}</small>
              {link.label}
              <LineIcon name="arrow-up-right" className="size-6" />
            </TransitionLink>
          ))}
        </nav>
      </div>
    </dialog>
  );
}
