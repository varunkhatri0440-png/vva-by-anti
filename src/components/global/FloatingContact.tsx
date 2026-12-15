"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { LineIcon } from "@/components/primitives/LineIcon";
import { trackEvent } from "@/lib/analytics";
import { BRAND_FACTS, DEFAULT_CONTACT_DETAILS } from "@/lib/siteConfig";
import { usePageReady } from "@/motion/hooks/usePageReady";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

export function FloatingContact() {
  const pathname = usePathname();
  const pageReady = usePageReady();
  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileBarRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const whatsappTarget = DEFAULT_CONTACT_DETAILS.whatsappHref ?? "/contact";
  const callTarget = DEFAULT_CONTACT_DETAILS.phoneHref ?? "/contact";

  useGSAP(
    () => {
      registerGsap();
      const desktopEl = desktopRef.current;
      if (!desktopEl) return;
      const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;

      if (reduced) {
        gsap.set(desktopEl, { opacity: 1, scale: 1 });
      } else if (pageReady) {
        gsap.fromTo(
          desktopEl,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: DUR.ui,
            delay: 0.4,
            ease: EASE.out,
          },
        );
      }
    },
    { dependencies: [pageReady], revertOnUpdate: true },
  );

  useEffect(() => {
    registerGsap();
    const mobileEl = mobileBarRef.current;
    if (!mobileEl) return;

    const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;
    if (reduced) {
      gsap.set(mobileEl, { yPercent: 0, opacity: 1 });
      return;
    }

    gsap.set(mobileEl, { yPercent: 100, opacity: 0 });
    let cancelled = false;
    let st: { kill: () => void } | null = null;

    void ensureScrollTrigger().then((ScrollTrigger) => {
      if (cancelled) return;
      st = ScrollTrigger.create({
        start: () => window.innerHeight * 0.85,
        end: "max",
        onEnter: () => {
          gsap.to(mobileEl, {
            yPercent: 0,
            opacity: 1,
            duration: DUR.ui,
            ease: EASE.out,
          });
        },
        onLeaveBack: () => {
          gsap.to(mobileEl, {
            yPercent: 100,
            opacity: 0,
            duration: DUR.stepOut,
            ease: EASE.inOut,
          });
        },
      });
    });

    return () => {
      cancelled = true;
      st?.kill();
    };
  }, []);

  return (
    <>
      <div
        ref={desktopRef}
        data-inert-when-menu=""
        className="fixed right-6 bottom-6 z-30 hidden items-center gap-3 opacity-0 lg:flex"
      >
        <a
          href={callTarget}
          aria-label="Call VVA Interiors & Architects"
          onClick={() =>
            trackEvent("click_call", { page: pathname, ctaLocation: "floating-desktop" })
          }
          data-cursor="link"
          className="border-gold/80 bg-forest flex h-12 w-12 items-center justify-center rounded-full border text-white transition-transform hover:scale-105"
        >
          <LineIcon name="phone" className="h-4 w-4" />
        </a>

        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="flex items-center"
        >
          <a
            href={whatsappTarget}
            target={DEFAULT_CONTACT_DETAILS.whatsappHref ? "_blank" : undefined}
            rel={DEFAULT_CONTACT_DETAILS.whatsappHref ? "noopener noreferrer" : undefined}
            aria-label="Chat on WhatsApp"
            onClick={() =>
              trackEvent("click_whatsapp", {
                page: pathname,
                ctaLocation: "floating-desktop",
              })
            }
            data-cursor="link"
            className="border-gold bg-forest flex h-14 items-center gap-3 rounded-full border px-4 text-white"
          >
            <span
              style={{
                clipPath: hovered ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)",
              }}
              className={`font-sans text-xs tracking-[0.14em] whitespace-nowrap uppercase transition-[clip-path,max-width] duration-300 ${
                hovered ? "max-w-44" : "max-w-0 overflow-hidden"
              }`}
            >
              Chat on WhatsApp
            </span>
            <LineIcon name="chat" className="h-5 w-5 shrink-0" />
          </a>
        </div>
      </div>

      <div
        ref={mobileBarRef}
        data-inert-when-menu=""
        className="bg-forest border-gold/40 fixed right-0 bottom-0 left-0 z-30 grid grid-cols-3 border-t text-white lg:hidden"
      >
        <a
          href={callTarget}
          onClick={() =>
            trackEvent("click_call", { page: pathname, ctaLocation: "sticky-mobile" })
          }
          className="flex h-14 items-center justify-center gap-2 border-r border-white/15 font-sans text-[11px] tracking-[0.14em] uppercase"
        >
          <LineIcon name="phone" className="h-4 w-4" />
          <span>Call</span>
        </a>
        <a
          href={whatsappTarget}
          target={DEFAULT_CONTACT_DETAILS.whatsappHref ? "_blank" : undefined}
          rel={DEFAULT_CONTACT_DETAILS.whatsappHref ? "noopener noreferrer" : undefined}
          onClick={() =>
            trackEvent("click_whatsapp", { page: pathname, ctaLocation: "sticky-mobile" })
          }
          className="flex h-14 items-center justify-center gap-2 border-r border-white/15 font-sans text-[11px] tracking-[0.14em] uppercase"
        >
          <LineIcon name="chat" className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <TransitionLink
          href="/contact"
          onClick={() =>
            trackEvent("book_consultation_click", {
              page: pathname,
              ctaLocation: "sticky-mobile",
            })
          }
          className="text-forest flex h-14 items-center justify-center bg-white font-sans text-[11px] font-medium tracking-[0.14em] uppercase"
        >
          {BRAND_FACTS.shortName} Book
        </TransitionLink>
      </div>
    </>
  );
}
